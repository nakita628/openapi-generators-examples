import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const draftsHandler = new Hono()
  .get('/drafts', (c) => { throw new Error('Not implemented') })
  .post(
    '/drafts',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
