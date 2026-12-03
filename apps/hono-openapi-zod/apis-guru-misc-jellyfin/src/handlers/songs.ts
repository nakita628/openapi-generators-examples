import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BaseItemDtoQueryResultSchema, ImageTypeSchema, ItemFieldsSchema } from '../components'

export const songsHandler = new Hono().get(
  '/Songs/:id/InstantMix',
  describeRoute({
    operationId: 'GetInstantMixFromSong',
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
        description: 'Instant playlist returned.',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
    },
    security: [{ CustomAuthentication: [] }],
    summary: 'Creates an instant playlist based on a given song.',
    tags: ['InstantMix'],
  }),
  validator('param', z.object({ id: z.uuid().meta({ description: 'The item id.' }) })),
  validator(
    'query',
    z.object({
      userId: z
        .uuid()
        .nullable()
        .meta({ description: 'Optional. Filter by user id, and attach user data.' })
        .exactOptional(),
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
      enableImages: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .stringbool()
            .nullable()
            .meta({ description: 'Optional. Include image information in output.' }),
        )
        .exactOptional(),
      enableUserData: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.stringbool().nullable().meta({ description: 'Optional. Include user data.' }),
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
            .meta({ description: 'Optional. The max number of images to return, per image type.' }),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
