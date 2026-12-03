import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CodeHexSchema,
  IdReadOnlySchema,
  ItemSchema,
  ItemProtocolSchema,
  ItemTypeSchema,
  ItemUpdateSchema,
  LabelSchema,
  ResponseEnvelopeSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeMovedSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

export const itemsHandler = new Hono()
  .get(
    '/items',
    describeRoute({
      operationId: 'getItems',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ResponseEnvelopeSchema
                    const M1 = Schema.Struct({
                      results: Schema.optionalKey(Schema.Array(ItemSchema)),
                    })
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
          description: 'A JSON object containing a list of items',
        },
      },
      summary: 'Get all items',
      tags: ['items'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          after_id: Schema.optionalKey(Schema.String),
          after_code: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          before_id: Schema.optionalKey(Schema.String),
          before_code: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          from_id: Schema.optionalKey(Schema.String),
          from_code: Schema.optionalKey(Schema.String),
          id_only: Schema.String.check(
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
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          populate: Schema.optionalKey(Schema.String),
          results_only: Schema.String.check(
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
          select: Schema.optionalKey(Schema.String),
          sort: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('-id'))),
          until: Schema.optionalKey(Schema.String),
          until_id: Schema.optionalKey(Schema.String),
          timeout_s: Schema.optionalKey(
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
          until_code: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(IdReadOnlySchema),
          time_created: Schema.optionalKey(TimeCreatedSchema),
          time_updated: Schema.optionalKey(TimeUpdatedSchema),
          code_hex: Schema.optionalKey(CodeHexSchema),
          is_present: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          label: Schema.optionalKey(LabelSchema),
          location: Schema.optionalKey(IdReadOnlySchema),
          metadata: Schema.optionalKey(Schema.String),
          move_count: Schema.optionalKey(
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
                  "How many times this item moved since it's created on this server. Note that it is likely that not all moved events are available in the events (they are deleted after a configurable number of time). This field is never decreases. It gives a good indication of the usage of this item.",
                jsonSchemaExamples: [4523],
                readOnly: true,
              }),
          ),
          protocol: Schema.optionalKey(ItemProtocolSchema),
          sets: Schema.optionalKey(IdReadOnlySchema),
          technology: Schema.optionalKey(TechnologySchema),
          text: Schema.optionalKey(Schema.String),
          time_last_present: Schema.optionalKey(Schema.String),
          time_moved: Schema.optionalKey(TimeMovedSchema),
          type: Schema.optionalKey(ItemTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/items',
    describeRoute({
      operationId: 'addItem',
      responses: { '200': OkPostResponse },
      summary: 'Create item',
      tags: ['items'],
    }),
    validator('json', Schema.toStandardSchemaV1(ItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/items/:id',
    describeRoute({
      operationId: 'getItemById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ItemSchema)) },
          },
          description: 'A JSON object containing the items',
        },
      },
      summary: 'Get item',
      tags: ['items'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/items/:id',
    describeRoute({
      operationId: 'updateItem',
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing item',
      tags: ['items'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(ItemUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/items/:id',
    describeRoute({
      operationId: 'deleteItem',
      responses: { '200': _200OkDeleteResponse },
      summary: 'Delete item',
      tags: ['items'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
