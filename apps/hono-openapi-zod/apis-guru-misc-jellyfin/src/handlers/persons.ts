import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ProblemDetailsSchema,
} from '../components'

export const personsHandler = new Hono()
  .get(
    '/Persons',
    describeRoute({
      operationId: 'GetPersons',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Persons returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets all persons.',
      tags: ['Persons'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. The maximum number of records to return.' }),
          )
          .exactOptional(),
        searchTerm: z.string().nullable().meta({ description: 'The search term.' }).exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFieldsSchema),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Specify additional fields of information to return in the output.',
              }),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ItemFilterSchema),
              )
              .nullable()
              .meta({ description: 'Optional. Specify additional filters to apply.' }),
          )
          .exactOptional(),
        isFavorite: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional filter by items that are marked as favorite, or not. userId is required.',
              }),
          )
          .exactOptional(),
        enableUserData: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional, include user data.' }),
          )
          .exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description: 'Optional, the max number of images to return, per image type.',
              }),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(ImageTypeSchema),
              )
              .nullable()
              .meta({ description: 'Optional. The image types to include in the output.' }),
          )
          .exactOptional(),
        excludePersonTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified results will be filtered to exclude those containing the specified PersonType. Allows multiple, comma-delimited.',
              }),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .nullable()
              .meta({
                description:
                  'Optional. If specified results will be filtered to include only those containing the specified PersonType. Allows multiple, comma-delimited.',
              }),
          )
          .exactOptional(),
        appearsInItemId: z
          .uuid()
          .nullable()
          .meta({
            description:
              'Optional. If specified, person results will be filtered on items related to said persons.',
          })
          .exactOptional(),
        userId: z.uuid().nullable().meta({ description: 'User id.' }).exactOptional(),
        enableImages: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .default(true)
              .meta({ description: 'Optional, include image information in output.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Persons/:name',
    describeRoute({
      operationId: 'GetPerson',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(BaseItemDtoSchema) },
          },
          description: 'Person returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Person not found.',
        },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Get person by name.',
      tags: ['Persons'],
    }),
    validator('param', z.object({ name: z.string().meta({ description: 'Person name.' }) })),
    validator(
      'query',
      z.object({
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Optional. Filter by user id, and attach user data.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Persons/:name/Images/:imageType',
    describeRoute({
      operationId: 'GetPersonImage',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      summary: 'Get person image by name.',
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        name: z.string().meta({ description: 'Person name.' }),
        imageType: ImageTypeSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
        imageIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Image index.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Persons/:name/Images/:imageType',
    describeRoute({
      operationId: 'HeadPersonImage',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      summary: 'Get person image by name.',
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        name: z.string().meta({ description: 'Person name.' }),
        imageType: ImageTypeSchema,
      }),
    ),
    validator(
      'query',
      z.object({
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
        imageIndex: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Image index.' }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Persons/:name/Images/:imageType/:imageIndex',
    describeRoute({
      operationId: 'GetPersonImageByIndex',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      summary: 'Get person image by name.',
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        name: z.string().meta({ description: 'Person name.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Persons/:name/Images/:imageType/:imageIndex',
    describeRoute({
      operationId: 'HeadPersonImageByIndex',
      responses: {
        '200': {
          content: { 'image/*': { schema: resolver(z.file()) } },
          description: 'Image stream returned.',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
          description: 'Item not found.',
        },
      },
      summary: 'Get person image by name.',
      tags: ['Image'],
    }),
    validator(
      'param',
      z.object({
        name: z.string().meta({ description: 'Person name.' }),
        imageType: ImageTypeSchema,
        imageIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Image index.' }),
      }),
    ),
    validator(
      'query',
      z.object({
        tag: z
          .string()
          .nullable()
          .meta({
            description:
              'Optional. Supply the cache tag from the item object to receive strong caching headers.',
          })
          .exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image width to return.' }),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The maximum image height to return.' }),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              )
              .nullable()
              .meta({ description: 'Optional. Percent to render for the percent played overlay.' }),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Unplayed count overlay to render.' }),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image width to return.' }),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'The fixed image height to return.' }),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({
                description:
                  'Optional. Quality setting, from 0-100. Defaults to 90 and should suffice in most cases.',
              }),
          )
          .exactOptional(),
        cropWhitespace: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .stringbool()
              .nullable()
              .meta({
                description:
                  'Optional. Specify if whitespace should be cropped out of the image. True/False. If unspecified, whitespace will be cropped from logos and clear art.',
              }),
          )
          .exactOptional(),
        addPlayedIndicator: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.stringbool().nullable().meta({ description: 'Optional. Add a played indicator.' }),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              )
              .nullable()
              .meta({ description: 'Optional. Blur image.' }),
          )
          .exactOptional(),
        backgroundColor: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a background color for transparent images.' })
          .exactOptional(),
        foregroundLayer: z
          .string()
          .nullable()
          .meta({ description: 'Optional. Apply a foreground layer on top of the image.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
