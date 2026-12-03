import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  IdReadOnlySchema,
  LabelSchema,
  LocationSchema,
  ResponseEnvelopeSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  _200OkDeleteResponse,
  _200OkPutResponse,
  OkPostResponse,
} from '../components'

export const locationsHandler = new Hono()
  .get(
    '/locations',
    describeRoute({
      operationId: 'getLocations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ResponseEnvelopeSchema
                    const M1 = Schema.Struct({
                      results: Schema.optionalKey(Schema.Array(LocationSchema)),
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
          description: 'A JSON object containing a list of locations',
        },
      },
      summary: 'Get all locations',
      tags: ['locations'],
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
          before: Schema.optionalKey(Schema.String),
          before_id: Schema.optionalKey(Schema.String),
          from: Schema.optionalKey(Schema.String),
          from_id: Schema.optionalKey(Schema.String),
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
          id: Schema.optionalKey(IdReadOnlySchema),
          time_created: Schema.optionalKey(TimeCreatedSchema),
          time_updated: Schema.optionalKey(TimeUpdatedSchema),
          label: Schema.optionalKey(LabelSchema),
          metadata: Schema.optionalKey(Schema.String),
          text: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/locations',
    describeRoute({
      operationId: 'addLocation',
      responses: { '201': OkPostResponse },
      summary: 'Create location',
      tags: ['locations'],
    }),
    validator('json', Schema.toStandardSchemaV1(LocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/locations/:id',
    describeRoute({
      operationId: 'getLocationById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LocationSchema)) },
          },
          description: 'A JSON object containing the location',
        },
      },
      summary: 'Get location',
      tags: ['locations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/locations/:id',
    describeRoute({
      operationId: 'updateLocation',
      responses: { '200': _200OkPutResponse },
      summary: 'Update existing location',
      tags: ['locations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(LocationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/locations/:id',
    describeRoute({
      operationId: 'deleteLocation',
      responses: { '200': _200OkDeleteResponse },
      summary: 'Delete location',
      tags: ['locations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
