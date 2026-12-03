import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { JsonSuccessBaseSchema } from '../components'

export const thumbnailHandler = new Hono().get(
  '/thumbnail/status/:realm_id_str/:filename',
  describeRoute({
    operationId: 'check-thumbnail-status',
    summary: 'Check thumbnail status',
    tags: ['messages'],
    description:
      'Check whether a thumbnail exists for a specific file uploaded by a user.\nThis endpoint is intended to be polled by clients to determine when\nthumbnail generation is complete.\n\n**Changes**: New in Zulip 12.0 (feature level 479).\n',
    responses: {
      '200': {
        description: 'Success.',
        content: {
          'application/json': {
            schema: resolver(
              type(JsonSuccessBaseSchema).and(
                type({
                  'result?': 'unknown',
                  'msg?': 'unknown',
                  'ignored_parameters_unsupported?': 'unknown',
                  has_thumbnail: type('boolean').describe(
                    'A boolean indicating whether the thumbnail exists.\n',
                  ),
                  '+': 'reject',
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'param',
    type({
      realm_id_str: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      filename: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
