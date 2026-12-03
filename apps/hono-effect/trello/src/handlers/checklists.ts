import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { TrelloIDSchema } from '../components'

export const checklistsHandler = new Hono()
  .post(
    '/checklists',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idCard: TrelloIDSchema,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 16384, {
                expected: 'a string of at most 16384 characters',
              }),
            ),
          ),
          pos: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['top', 'bottom']),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                )
                .annotate({ jsonSchemaExamples: [1293.5] }),
            ]),
          ),
          idChecklistSource: Schema.optionalKey(TrelloIDSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cards: Schema.Literals(['all', 'closed', 'none', 'open', 'visible']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('none')),
          ),
          checkItems: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          checkItem_fields: Schema.optionalKey(
            Schema.Literals([
              'all',
              'name',
              'nameData',
              'pos',
              'state',
              'type',
              'due',
              'dueReminder',
              'idMember',
            ]),
          ),
          fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          pos: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['top', 'bottom']),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                )
                .annotate({ jsonSchemaExamples: [1293.5] }),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, field: Schema.Literals(['name', 'pos']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/checklists/:id/:field',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: TrelloIDSchema, field: Schema.Literals(['name', 'pos']) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.Union([
            Schema.Union([
              Schema.Literals(['top', 'bottom']),
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                )
                .annotate({ jsonSchemaExamples: [1293.5] }),
            ]),
            TrelloIDSchema,
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/board',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.Literals(['all', 'name']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/cards',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/checkItems',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.Literals(['all', 'none']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('all')),
          ),
          fields: Schema.optionalKey(
            Schema.Literals([
              'all',
              'name',
              'nameData',
              'pos',
              'state',
              'type',
              'due',
              'dueReminder',
              'idMember',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/checklists/:id/checkItems',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 16384, {
              expected: 'a string of at most 16384 characters',
            }),
          ),
          pos: Schema.Union([
            Schema.Literals(['top', 'bottom']),
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              )
              .annotate({ jsonSchemaExamples: [1293.5] }),
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('bottom'))),
          checked: Schema.String.check(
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
          due: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          dueReminder: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
              ),
            ),
          ),
          idMember: Schema.optionalKey(TrelloIDSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/checklists/:id/checkItems/:idCheckItem',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
            Schema.Literals([
              'all',
              'name',
              'nameData',
              'pos',
              'state',
              'type',
              'due',
              'dueReminder',
              'idMember',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/checklists/:id/checkItems/:idCheckItem',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
