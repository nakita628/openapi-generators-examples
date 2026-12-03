import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const draftsHandler = new Hono()
  .get('/drafts', (c) => { throw new Error('Not implemented') })
  .post(
    '/drafts',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          drafts: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt())
                          .annotate({
                            description: 'The unique ID of the draft.\n',
                            readOnly: true,
                          }),
                      ),
                      type: Schema.Literals(['', 'stream', 'private']).annotate({
                        description:
                          'The type of the draft. Either unaddressed (empty string), `"stream"`,\nor `"private"` (for one-on-one and group direct messages).\n',
                      }),
                      to: Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ).annotate({
                        description:
                          'An array of the tentative target audience IDs. For channel\nmessages, this should contain exactly 1 ID, the ID of the\ntarget channel. For direct messages, this should be an array\nof target user IDs. For unaddressed drafts, this is ignored,\nand clients should send an empty array.\n',
                      }),
                      topic: Schema.String.annotate({
                        description:
                          'For channel message drafts, the tentative topic name. For direct\nor unaddressed messages, this will be ignored and should ideally\nbe the empty string. Should not contain null bytes.\n',
                      }),
                      content: Schema.String.annotate({
                        description: 'The body of the draft. Should not contain null bytes.\n',
                      }),
                      timestamp: Schema.optionalKey(
                        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .check(Schema.isInt())
                          .annotate({
                            description:
                              'A Unix timestamp (seconds only) representing when the draft was\nlast edited. When creating a draft, this key need not be present\nand it will be filled in automatically by the server.\n',
                            jsonSchemaExamples: [1595479019],
                          }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['id', 'type', 'to', 'topic', 'content', 'timestamp'].includes(key),
                        ),
                      ),
                    )
                    .annotate({ description: 'A dictionary for representing a message draft.\n' }),
                ),
              ),
            ).annotate({
              description: 'A JSON-encoded list of containing new draft objects.\n',
              jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          draft_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/drafts/:draft_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          draft_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          draft: Schema.StructWithRest(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt())
                  .annotate({ description: 'The unique ID of the draft.\n', readOnly: true }),
              ),
              type: Schema.Literals(['', 'stream', 'private']).annotate({
                description:
                  'The type of the draft. Either unaddressed (empty string), `"stream"`,\nor `"private"` (for one-on-one and group direct messages).\n',
              }),
              to: Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(
                  Schema.Array(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt()),
                  ),
                ),
              ).annotate({
                description:
                  'An array of the tentative target audience IDs. For channel\nmessages, this should contain exactly 1 ID, the ID of the\ntarget channel. For direct messages, this should be an array\nof target user IDs. For unaddressed drafts, this is ignored,\nand clients should send an empty array.\n',
              }),
              topic: Schema.String.annotate({
                description:
                  'For channel message drafts, the tentative topic name. For direct\nor unaddressed messages, this will be ignored and should ideally\nbe the empty string. Should not contain null bytes.\n',
              }),
              content: Schema.String.annotate({
                description: 'The body of the draft. Should not contain null bytes.\n',
              }),
              timestamp: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt())
                  .annotate({
                    description:
                      'A Unix timestamp (seconds only) representing when the draft was\nlast edited. When creating a draft, this key need not be present\nand it will be filled in automatically by the server.\n',
                    jsonSchemaExamples: [1595479019],
                  }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'type', 'to', 'topic', 'content', 'timestamp'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'A dictionary for representing a message draft.\n' })
            .check(
              Schema.makeFilter((input) =>
                Schema.is(
                  Schema.Unknown.annotate({
                    description:
                      'A JSON-encoded object containing a replacement draft object for this ID.\n',
                    jsonSchemaExamples: [
                      {
                        type: 'stream',
                        to: [1],
                        topic: 'questions',
                        content: 'how tough is a Lamy Safari?',
                        timestamp: 1595479019,
                      },
                    ],
                  }),
                )(input),
              ),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
