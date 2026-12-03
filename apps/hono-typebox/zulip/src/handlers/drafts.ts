import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const draftsHandler = new Hono()
  .get('/drafts', (c) => { throw new Error('Not implemented') })
  .post(
    '/drafts',
    tbValidator(
      'form',
      Type.Object({
        drafts: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                type: Type.Union(
                  [Type.Literal(''), Type.Literal('stream'), Type.Literal('private')],
                  {
                    description:
                      'The type of the draft. Either unaddressed (empty string), `"stream"`,\nor `"private"` (for one-on-one and group direct messages).\n',
                  },
                ),
                to: Type.Array(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  {
                    description:
                      'An array of the tentative target audience IDs. For channel\nmessages, this should contain exactly 1 ID, the ID of the\ntarget channel. For direct messages, this should be an array\nof target user IDs. For unaddressed drafts, this is ignored,\nand clients should send an empty array.\n',
                  },
                ),
                topic: Type.String({
                  description:
                    'For channel message drafts, the tentative topic name. For direct\nor unaddressed messages, this will be ignored and should ideally\nbe the empty string. Should not contain null bytes.\n',
                }),
                content: Type.String({
                  description: 'The body of the draft. Should not contain null bytes.\n',
                }),
                timestamp: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              {
                additionalProperties: false,
                description: 'A dictionary for representing a message draft.\n',
              },
            ),
            {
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
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/drafts/:draft_id',
    tbValidator(
      'param',
      Type.Object({
        draft_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/drafts/:draft_id',
    tbValidator(
      'param',
      Type.Object({
        draft_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        draft: Type.Intersect([
          Type.Object(
            {
              id: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
              type: Type.Union(
                [Type.Literal(''), Type.Literal('stream'), Type.Literal('private')],
                {
                  description:
                    'The type of the draft. Either unaddressed (empty string), `"stream"`,\nor `"private"` (for one-on-one and group direct messages).\n',
                },
              ),
              to: Type.Array(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                {
                  description:
                    'An array of the tentative target audience IDs. For channel\nmessages, this should contain exactly 1 ID, the ID of the\ntarget channel. For direct messages, this should be an array\nof target user IDs. For unaddressed drafts, this is ignored,\nand clients should send an empty array.\n',
                },
              ),
              topic: Type.String({
                description:
                  'For channel message drafts, the tentative topic name. For direct\nor unaddressed messages, this will be ignored and should ideally\nbe the empty string. Should not contain null bytes.\n',
              }),
              content: Type.String({
                description: 'The body of the draft. Should not contain null bytes.\n',
              }),
              timestamp: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            },
            {
              additionalProperties: false,
              description: 'A dictionary for representing a message draft.\n',
            },
          ),
          Type.Any({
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
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
