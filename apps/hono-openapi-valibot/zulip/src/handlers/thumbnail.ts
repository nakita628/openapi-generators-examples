import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.intersect([
                JsonSuccessBaseSchema,
                v.pipe(
                  v.strictObject({
                    result: v.optional(v.any()),
                    msg: v.optional(v.any()),
                    ignored_parameters_unsupported: v.optional(v.any()),
                    has_thumbnail: v.pipe(
                      v.boolean(),
                      v.description('A boolean indicating whether the thumbnail exists.\n'),
                    ),
                  }),
                  v.metadata({ examples: [{ msg: '', result: 'success', has_thumbnail: true }] }),
                ),
              ]),
            ),
          },
        },
      },
    },
  }),
  validator(
    'param',
    v.object({
      realm_id_str: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filename: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
