import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BaseItemDtoSchema,
  BaseItemDtoQueryResultSchema,
  BaseItemKindSchema,
  ImageFormatSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ItemSortBySchema,
  MediaTypeSchema,
  ProblemDetailsSchema,
  SortOrderSchema,
} from '../components'

export const artistsHandler = new Hono()
  .get(
    '/Artists',
    describeRoute({
      tags: ['Artist'],
      summary: 'Gets all artists from a given item, folder, or the entire library.',
      operationId: 'GetArtists',
      responses: {
        '200': {
          description: 'Artists returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      deprecated: true,
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        minCommunityRating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        searchTerm: z.string().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        officialRatings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        years: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        person: z.string().exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        studios: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        studioIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        nameStartsWithOrGreater: z.string().exactOptional(),
        nameStartsWith: z.string().exactOptional(),
        nameLessThan: z.string().exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().default(true).exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Artists/:name',
    describeRoute({
      tags: ['Artist'],
      summary: 'Gets an artist by name.',
      operationId: 'GetArtistByName',
      responses: {
        '200': {
          description: 'Artist returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(BaseItemDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(BaseItemDtoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      deprecated: true,
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ name: z.string() })),
    validator('query', z.object({ userId: z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Artists/AlbumArtists',
    describeRoute({
      tags: ['Artist'],
      summary: 'Gets all album artists from a given item, folder, or the entire library.',
      operationId: 'GetAlbumArtists',
      responses: {
        '200': {
          description: 'Album artists returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      deprecated: true,
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      z.object({
        minCommunityRating: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        searchTerm: z.string().exactOptional(),
        parentId: z.uuid().exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        excludeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        includeItemTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(BaseItemKindSchema),
          )
          .exactOptional(),
        filters: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFilterSchema),
          )
          .exactOptional(),
        isFavorite: z.stringbool().exactOptional(),
        mediaTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MediaTypeSchema),
          )
          .exactOptional(),
        genres: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        genreIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        officialRatings: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        years: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
        person: z.string().exactOptional(),
        personIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        personTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        studios: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        studioIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        nameStartsWithOrGreater: z.string().exactOptional(),
        nameStartsWith: z.string().exactOptional(),
        nameLessThan: z.string().exactOptional(),
        sortBy: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemSortBySchema),
          )
          .exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SortOrderSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().default(true).exactOptional(),
        enableTotalRecordCount: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Artists/:name/Images/:imageType/:imageIndex',
    describeRoute({
      tags: ['Image'],
      summary: 'Get artist image by name.',
      operationId: 'GetArtistImage',
      responses: {
        '200': {
          description: 'Image stream returned.',
          content: { 'image/*': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator(
      'param',
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/Artists/:name/Images/:imageType/:imageIndex',
    describeRoute({
      tags: ['Image'],
      summary: 'Get artist image by name.',
      operationId: 'HeadArtistImage',
      responses: {
        '200': {
          description: 'Image stream returned.',
          content: { 'image/*': { schema: resolver(z.file()) } },
        },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
    }),
    validator(
      'param',
      z.object({
        name: z.string(),
        imageType: ImageTypeSchema.meta({ description: 'Enum ImageType.' }),
        imageIndex: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        tag: z.string().exactOptional(),
        format: ImageFormatSchema.exactOptional(),
        maxWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        percentPlayed: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        unplayedCount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillWidth: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fillHeight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        blur: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        backgroundColor: z.string().exactOptional(),
        foregroundLayer: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Artists/:itemId/InstantMix',
    describeRoute({
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given artist.',
      operationId: 'GetInstantMixFromArtists',
      responses: {
        '200': {
          description: 'Instant playlist returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
      'query',
      z.object({
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
        enableImages: z.stringbool().exactOptional(),
        enableUserData: z.stringbool().exactOptional(),
        imageTypeLimit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        enableImageTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ImageTypeSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Artists/:itemId/Similar',
    describeRoute({
      tags: ['Library'],
      summary: 'Gets similar items.',
      operationId: 'GetSimilarArtists',
      responses: {
        '200': {
          description: 'Similar items returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', z.object({ itemId: z.uuid() })),
    validator(
      'query',
      z.object({
        excludeArtistIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        userId: z.uuid().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ItemFieldsSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
