import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const draftsHandler = new Hono()
  .get('/drafts', (c) => { throw new Error('Not implemented') })
  .post(
    '/drafts',
    sValidator(
      'form',
      z.object({
        drafts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .strictObject({
                  id: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({ description: 'The unique ID of the draft.\n', readOnly: true })
                    .exactOptional(),
                  type: z
                    .enum(['', 'stream', 'private'])
                    .meta({
                      description:
                        'The type of the draft. Either unaddressed (empty string), `"stream"`,\nor `"private"` (for one-on-one and group direct messages).\n',
                    }),
                  to: z
                    .preprocess(
                      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                      z.array(
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int(),
                        ),
                      ),
                    )
                    .meta({
                      description:
                        'An array of the tentative target audience IDs. For channel\nmessages, this should contain exactly 1 ID, the ID of the\ntarget channel. For direct messages, this should be an array\nof target user IDs. For unaddressed drafts, this is ignored,\nand clients should send an empty array.\n',
                    }),
                  topic: z
                    .string()
                    .meta({
                      description:
                        'For channel message drafts, the tentative topic name. For direct\nor unaddressed messages, this will be ignored and should ideally\nbe the empty string. Should not contain null bytes.\n',
                    }),
                  content: z
                    .string()
                    .meta({
                      description: 'The body of the draft. Should not contain null bytes.\n',
                    }),
                  timestamp: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    )
                    .meta({
                      description:
                        'A Unix timestamp (seconds only) representing when the draft was\nlast edited. When creating a draft, this key need not be present\nand it will be filled in automatically by the server.\n',
                      examples: [1595479019],
                    })
                    .exactOptional(),
                })
                .meta({ description: 'A dictionary for representing a message draft.\n' }),
            ),
          )
          .meta({
            description: 'A JSON-encoded list of containing new draft objects.\n',
            examples: [
              [
                {
                  type: 'stream',
                  to: [1],
                  topic: 'questions',
                  content: 'What are the contribution guidelines for this project?',
                  timestamp: 1595479019,
                },
              ],
            ],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/drafts/:draft_id',
    sValidator(
      'param',
      z.object({
        draft_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/drafts/:draft_id',
    sValidator(
      'param',
      z.object({
        draft_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator(
      'form',
      z.object({
        draft: z.intersection(
          z
            .strictObject({
              id: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'The unique ID of the draft.\n', readOnly: true })
                .exactOptional(),
              type: z
                .enum(['', 'stream', 'private'])
                .meta({
                  description:
                    'The type of the draft. Either unaddressed (empty string), `"stream"`,\nor `"private"` (for one-on-one and group direct messages).\n',
                }),
              to: z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int(),
                    ),
                  ),
                )
                .meta({
                  description:
                    'An array of the tentative target audience IDs. For channel\nmessages, this should contain exactly 1 ID, the ID of the\ntarget channel. For direct messages, this should be an array\nof target user IDs. For unaddressed drafts, this is ignored,\nand clients should send an empty array.\n',
                }),
              topic: z
                .string()
                .meta({
                  description:
                    'For channel message drafts, the tentative topic name. For direct\nor unaddressed messages, this will be ignored and should ideally\nbe the empty string. Should not contain null bytes.\n',
                }),
              content: z
                .string()
                .meta({ description: 'The body of the draft. Should not contain null bytes.\n' }),
              timestamp: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({
                  description:
                    'A Unix timestamp (seconds only) representing when the draft was\nlast edited. When creating a draft, this key need not be present\nand it will be filled in automatically by the server.\n',
                  examples: [1595479019],
                })
                .exactOptional(),
            })
            .meta({ description: 'A dictionary for representing a message draft.\n' }),
          z
            .any()
            .meta({
              description:
                'A JSON-encoded object containing a replacement draft object for this ID.\n',
              examples: [
                {
                  type: 'stream',
                  to: [1],
                  topic: 'questions',
                  content: 'how tough is a Lamy Safari?',
                  timestamp: 1595479019,
                },
              ],
            }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
