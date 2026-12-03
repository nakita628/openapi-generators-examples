import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const conversationsHandler = new Hono()
  .get(
    '/conversations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          direction: Schema.Literals(['BEFORE', 'AFTER']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('BEFORE')),
          ),
          results: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/byIds',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 2048, {
                    expected: 'a string of at most 2048 characters',
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/community',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.Literals(['ALPHABETICALLY', 'RECENT_ACTIVITY', 'POPULARITY']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ALPHABETICALLY')),
          ),
          order: Schema.Literals(['ASCENDING', 'DESCENDING']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('ASCENDING')),
          ),
          includeOwn: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          startIndex: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(255))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          results: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/community',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'An optional description for the community conversation' }),
          ),
          participants: Schema.optionalKey(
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
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 2048, {
                      expected: 'a string of at most 2048 characters',
                    }),
                  ),
                ),
              ),
            ).annotate({
              description:
                'list of participants that will be part of this conversation, specified by the Circuit user ID or the unique email address. At least one participant needs to be added',
            }),
          ),
          topic: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/community/:convId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'An optional description for the community conversation' }),
          ),
          topic: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/community/:convId/join',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/community/:convId/participants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          participants: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 6500, {
                    expected: 'a string of at most 6500 characters',
                  }),
                ),
              ),
            ),
          ).annotate({
            description:
              'The IDs or the unique email addresses of the Circuit users that should to be added.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/community/:convId/participants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          participants: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 6500, {
                    expected: 'a string of at most 6500 characters',
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/conversationdetails',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 2048, {
                    expected: 'a string of at most 2048 characters',
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/direct',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          participant: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/direct',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          participant: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              'The participant that will be part of this conversation together with the creator, specified by the Circuit user ID or the unique email address',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/conversations/favorite', (c) => { throw new Error('Not implemented') })
  .post(
    '/conversations/group',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          participants: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 2048, {
                    expected: 'a string of at most 2048 characters',
                  }),
                ),
              ),
            ),
          ).annotate({
            description:
              'A list of participants that will be part of this conversation, specified by the Circuit user ID or the unique email address. At least one participant needs to be added',
          }),
          topic: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/group/:convId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topic: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/group/:convId/participants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          participants: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 6500, {
                    expected: 'a string of at most 6500 characters',
                  }),
                ),
              ),
            ),
          ).annotate({
            description:
              'The IDs or the unique email addresses of the Circuit users that should to be added.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/group/:convId/participants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          participants: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 6500, {
                    expected: 'a string of at most 6500 characters',
                  }),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/label/:labelId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          labelId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextPagePointer: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          pageSize: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/conversations/messages/flag', (c) => { throw new Error('Not implemented') })
  .get(
    '/conversations/messages/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/moderate/:convId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/resolveinvitetoken',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          term: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          includeItemIds: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          scope: Schema.Literals([
            'FILES',
            'PEOPLE',
            'MEMBERS',
            'MESSAGES',
            'SENTBY',
            'ALL',
            'CONVERSATIONS',
            'LABEL',
            'FILTER',
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('ALL'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/unmoderate/:convId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/archive',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/conversationdetails',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/favorite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/favorite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/items',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          direction: Schema.Literals(['BEFORE', 'AFTER']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('BEFORE')),
          ),
          results: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/label',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          label: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: 'The actual label ' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/label/:labelId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          labelId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachments: Schema.optionalKey(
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
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 16000, {
                      expected: 'a string of at most 16000 characters',
                    }),
                  ),
                ),
              ),
            ).annotate({
              description: 'A comma separated list of attachment IDs from the file API.',
            }),
          ),
          content: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 16384, {
                expected: 'a string of at most 16384 characters',
              }),
            ).annotate({
              description:
                'The actual content of the item, is mandatory unless an attachment is added',
            }),
          ),
          formMetaData: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32768, {
                expected: 'a string of at most 32768 characters',
              }),
            ).annotate({ description: 'The form meta data of the new text item' }),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The subject (headline) of the new text item' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/messages/flag',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/conversations/:convId/messages/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachments: Schema.optionalKey(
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
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 16000, {
                      expected: 'a string of at most 16000 characters',
                    }),
                  ),
                ),
              ),
            ).annotate({
              description: 'A comma separated list of attachment IDs from the file API.',
            }),
          ),
          content: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 16384, {
                expected: 'a string of at most 16384 characters',
              }),
            ).annotate({ description: 'The actual content of the item' }),
          ),
          formMetaData: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32768, {
                expected: 'a string of at most 32768 characters',
              }),
            ).annotate({ description: 'The form meta data of the new text item' }),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The subject (headline) of the new text item' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachments: Schema.optionalKey(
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
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 4096, {
                      expected: 'a string of at most 4096 characters',
                    }),
                  ),
                ),
              ),
            ).annotate({
              description: 'A comma separated list of attachment IDs from the file API.',
            }),
          ),
          content: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 16384, {
                expected: 'a string of at most 16384 characters',
              }),
            ).annotate({ description: 'The actual content of the item' }),
          ),
          formMetaData: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 32768, {
                expected: 'a string of at most 32768 characters',
              }),
            ).annotate({ description: 'The form meta data of the new text item' }),
          ),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The subject (headline) of the new text item' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId/flag',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemCreationTime: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The time when the item was created' }),
          ),
          parentId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: "The ID of the item's parent" }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId/flag',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/messages/:itemId/like',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/messages/:itemId/like',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/moderators',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          moderators: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 6500, {
                    expected: 'a string of at most 6500 characters',
                  }),
                ),
              ),
            ),
          ).annotate({ description: 'The list of moderator ids to add ' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/moderators',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          moderators: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 6500, {
                    expected: 'a string of at most 6500 characters',
                  }),
                ),
              ),
            ),
          ).annotate({ description: 'The list of moderator ids to remove' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/participants',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(25)),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          type: Schema.Literals(['REGULAR', 'MODERATOR', 'GUEST', 'FORMER', 'BOT']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('REGULAR')),
          ),
          searchPointer: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/conversations/:convId/pins',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conversations/:convId/pins/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/conversations/:convId/pins/:itemId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
