import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.intersection(
                JsonSuccessBaseSchema,
                z
                  .strictObject({
                    result: z.any().exactOptional(),
                    msg: z.any().exactOptional(),
                    ignored_parameters_unsupported: z.any().exactOptional(),
                    has_thumbnail: z
                      .boolean()
                      .meta({
                        description: 'A boolean indicating whether the thumbnail exists.\n',
                      }),
                  })
                  .meta({ examples: [{ msg: '', result: 'success', has_thumbnail: true }] }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'param',
    z.object({
      realm_id_str: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      filename: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
