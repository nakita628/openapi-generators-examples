import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        count: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The number of drafts the user currently has. Also the\nnumber of drafts returned under "drafts".\n',
                          ),
                          v.metadata({ examples: [3] }),
                        ),
                        drafts: v.pipe(
                          v.array(DraftSchema),
                          v.description(
                            "Returns all of the current user's drafts, in order of last edit time\n(with the most recently edited draft appearing first).\n",
                          ),
                        ),
                      }),
                    ),
                    v.metadata({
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
                ]),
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
                v.intersect([
                  JsonSuccessBaseSchema,
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        result: v.any(),
                        msg: v.any(),
                        ignored_parameters_unsupported: v.any(),
                        ids: v.pipe(
                          v.array(v.pipe(v.number(), v.integer())),
                          v.description(
                            'An array of the IDs for the drafts that were just created in the same\norder as they were submitted.\n',
                          ),
                        ),
                      }),
                    ),
                    v.metadata({ examples: [{ result: 'success', msg: '', ids: [1, 2, 3] }] }),
                  ),
                ]),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request.',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'JSON response for when a draft targeted towards a channel does not specify\nexactly one channel ID:\n',
                    ),
                    v.metadata({
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          msg: 'Must specify exactly 1 channel ID for channel messages',
                          result: 'error',
                        },
                      ],
                    }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'form',
      v.partial(
        v.object({
          drafts: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.strictObject({
                    id: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description('The unique ID of the draft.\n'),
                        v.metadata({ readOnly: true }),
                      ),
                    ),
                    type: v.pipe(
                      v.picklist(['', 'stream', 'private']),
                      v.description(
                        'The type of the draft. Either unaddressed (empty string), `"stream"`,\nor `"private"` (for one-on-one and group direct messages).\n',
                      ),
                    ),
                    to: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer' }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                          ),
                        ),
                      ),
                      v.description(
                        'An array of the tentative target audience IDs. For channel\nmessages, this should contain exactly 1 ID, the ID of the\ntarget channel. For direct messages, this should be an array\nof target user IDs. For unaddressed drafts, this is ignored,\nand clients should send an empty array.\n',
                      ),
                    ),
                    topic: v.pipe(
                      v.string(),
                      v.description(
                        'For channel message drafts, the tentative topic name. For direct\nor unaddressed messages, this will be ignored and should ideally\nbe the empty string. Should not contain null bytes.\n',
                      ),
                    ),
                    content: v.pipe(
                      v.string(),
                      v.description('The body of the draft. Should not contain null bytes.\n'),
                    ),
                    timestamp: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                        v.description(
                          'A Unix timestamp (seconds only) representing when the draft was\nlast edited. When creating a draft, this key need not be present\nand it will be filled in automatically by the server.\n',
                        ),
                        v.metadata({ examples: [1595479019] }),
                      ),
                    ),
                  }),
                  v.description('A dictionary for representing a message draft.\n'),
                ),
              ),
            ),
            v.description('A JSON-encoded list of containing new draft objects.\n'),
            v.metadata({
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
            }),
          ),
        }),
      ),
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
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A typical failed JSON response for when no draft exists with\nthe provided ID:\n',
                    ),
                    v.metadata({
                      examples: [
                        { code: 'BAD_REQUEST', result: 'error', msg: 'Draft does not exist' },
                      ],
                    }),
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
        draft_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A typical failed JSON response for when no draft exists with\nthe provided ID:\n',
                    ),
                    v.metadata({
                      examples: [
                        { code: 'BAD_REQUEST', result: 'error', msg: 'Draft does not exist' },
                      ],
                    }),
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
        draft_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'form',
      v.object({
        draft: v.intersect([
          v.pipe(
            v.strictObject({
              id: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description('The unique ID of the draft.\n'),
                  v.metadata({ readOnly: true }),
                ),
              ),
              type: v.pipe(
                v.picklist(['', 'stream', 'private']),
                v.description(
                  'The type of the draft. Either unaddressed (empty string), `"stream"`,\nor `"private"` (for one-on-one and group direct messages).\n',
                ),
              ),
              to: v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                  ),
                ),
                v.description(
                  'An array of the tentative target audience IDs. For channel\nmessages, this should contain exactly 1 ID, the ID of the\ntarget channel. For direct messages, this should be an array\nof target user IDs. For unaddressed drafts, this is ignored,\nand clients should send an empty array.\n',
                ),
              ),
              topic: v.pipe(
                v.string(),
                v.description(
                  'For channel message drafts, the tentative topic name. For direct\nor unaddressed messages, this will be ignored and should ideally\nbe the empty string. Should not contain null bytes.\n',
                ),
              ),
              content: v.pipe(
                v.string(),
                v.description('The body of the draft. Should not contain null bytes.\n'),
              ),
              timestamp: v.optional(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.description(
                    'A Unix timestamp (seconds only) representing when the draft was\nlast edited. When creating a draft, this key need not be present\nand it will be filled in automatically by the server.\n',
                  ),
                  v.metadata({ examples: [1595479019] }),
                ),
              ),
            }),
            v.description('A dictionary for representing a message draft.\n'),
          ),
          v.pipe(
            v.any(),
            v.description(
              'A JSON-encoded object containing a replacement draft object for this ID.\n',
            ),
            v.metadata({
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
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
