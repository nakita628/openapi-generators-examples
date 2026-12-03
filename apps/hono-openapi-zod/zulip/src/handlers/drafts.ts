import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  DraftSchema,
  JsonSuccessBaseSchema,
  CodedErrorSchema,
  SimpleSuccessResponse,
} from '../components'

export const draftsHandler = new Hono()
  .get(
    '/drafts',
    describeRoute({
      operationId: 'get-drafts',
      tags: ['drafts'],
      summary: 'Get drafts',
      description: 'Fetch all drafts for the current user.\n',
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
                      count: z
                        .int()
                        .meta({
                          description:
                            'The number of drafts the user currently has. Also the\nnumber of drafts returned under "drafts".\n',
                          examples: [3],
                        })
                        .exactOptional(),
                      drafts: z
                        .array(DraftSchema)
                        .meta({
                          description:
                            "Returns all of the current user's drafts, in order of last edit time\n(with the most recently edited draft appearing first).\n",
                        })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        {
                          result: 'success',
                          msg: '',
                          count: 3,
                          drafts: [
                            {
                              id: 1,
                              type: 'stream',
                              to: [3],
                              topic: 'sync drafts',
                              content: "Let's add backend support for syncing drafts.",
                              timestamp: 1595479019,
                            },
                            {
                              id: 2,
                              type: 'private',
                              to: [4],
                              topic: '',
                              content: 'What if we made it possible to sync drafts in Zulip?',
                              timestamp: 1595479019,
                            },
                            {
                              id: 3,
                              type: 'private',
                              to: [4, 10],
                              topic: '',
                              content: 'What if we made it possible to sync drafts in Zulip?',
                              timestamp: 1595479019,
                            },
                          ],
                        },
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/drafts',
    describeRoute({
      operationId: 'create-drafts',
      tags: ['drafts'],
      summary: 'Create drafts',
      description:
        'Create one or more drafts on the server. These drafts will be automatically\nsynchronized to other clients via `drafts` events.\n',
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
                      ids: z
                        .array(z.int())
                        .meta({
                          description:
                            'An array of the IDs for the drafts that were just created in the same\norder as they were submitted.\n',
                        })
                        .exactOptional(),
                    })
                    .meta({ examples: [{ result: 'success', msg: '', ids: [1, 2, 3] }] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'JSON response for when a draft targeted towards a channel does not specify\nexactly one channel ID:\n',
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          msg: 'Must specify exactly 1 channel ID for channel messages',
                          result: 'error',
                        },
                      ],
                    }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      operationId: 'delete-draft',
      tags: ['drafts'],
      summary: 'Delete a draft',
      description:
        'Delete a single draft from the server. The deletion will be automatically\nsynchronized to other clients via a `drafts` event.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'A typical failed JSON response for when no draft exists with\nthe provided ID:\n',
                      examples: [
                        { code: 'BAD_REQUEST', result: 'error', msg: 'Draft does not exist' },
                      ],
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
    describeRoute({
      operationId: 'edit-draft',
      tags: ['drafts'],
      summary: 'Edit a draft',
      description:
        'Edit a draft on the server. The edit will be automatically\nsynchronized to other clients via `drafts` events.\n',
      responses: {
        '200': SimpleSuccessResponse,
        '404': {
          description: 'Not Found.',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  CodedErrorSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'A typical failed JSON response for when no draft exists with\nthe provided ID:\n',
                      examples: [
                        { code: 'BAD_REQUEST', result: 'error', msg: 'Draft does not exist' },
                      ],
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
      z.object({
        draft_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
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
