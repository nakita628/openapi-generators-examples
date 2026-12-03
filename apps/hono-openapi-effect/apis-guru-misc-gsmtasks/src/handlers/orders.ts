import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  AssigneeProximityEnumSchema,
  LocationTypeEnumSchema,
  OrderSerializerV2Schema,
  PaginatedOrderSerializerV2ListSchema,
  PatchedOrderSerializerV2Schema,
  TaskCategoryEnumSchema,
  TaskStateEnumSchema,
} from '../components'

export const ordersHandler = new Hono()
  .get(
    '/orders/',
    describeRoute({
      operationId: 'orders_list',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(PaginatedOrderSerializerV2ListSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String),
          created_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__gt: Schema.optionalKey(Schema.String),
          created_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__gte: Schema.optionalKey(Schema.String),
          created_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lt: Schema.optionalKey(Schema.String),
          created_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lte: Schema.optionalKey(Schema.String),
          created_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(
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
          external_id: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(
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
          reference: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          updated_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__gt: Schema.optionalKey(Schema.String),
          updated_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__gte: Schema.optionalKey(Schema.String),
          updated_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lt: Schema.optionalKey(Schema.String),
          updated_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lte: Schema.optionalKey(Schema.String),
          updated_at__lte_or_isnull: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/orders/',
    describeRoute({
      operationId: 'orders_create',
      responses: {
        '201': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(OrderSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator('json', Schema.toStandardSchemaV1(OrderSerializerV2Schema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          auto_assign: Schema.optionalKey(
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
          client: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          created_by: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ).annotate({ readOnly: true }),
          description: Schema.optionalKey(Schema.String),
          documents: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
            ),
          ).annotate({ readOnly: true }),
          external_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          orderer: Schema.optionalKey(
            Schema.Struct({
              company: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ),
              ),
              emails: Schema.optionalKey(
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
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                  ),
                ),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ),
              ),
              notes: Schema.optionalKey(Schema.String),
              phones: Schema.optionalKey(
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
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                  ),
                ),
              ),
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          tasks: Schema.optionalKey(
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
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
              ),
            ),
          ),
          tasks_data: Schema.optionalKey(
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
                  Schema.Struct({
                    account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    actions: Schema.Record(Schema.String, Schema.Unknown).annotate({
                      readOnly: true,
                    }),
                    address: Schema.optionalKey(
                      Schema.Struct({
                        apartment_number: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length <= 100, {
                                expected: 'a string of at most 100 characters',
                              }),
                            ),
                          ),
                        ),
                        city: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        country: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        country_code: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 2, {
                              expected: 'a string of at most 2 characters',
                            }),
                          ),
                        ),
                        formatted_address: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 250, {
                              expected: 'a string of at most 250 characters',
                            }),
                          ),
                        ),
                        geocode_failed_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ readOnly: true }),
                        geocoded_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ readOnly: true }),
                        google_place_id: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 250, {
                              expected: 'a string of at most 250 characters',
                            }),
                          ),
                        ),
                        house_number: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        location: Schema.optionalKey(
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
                                Schema.Struct({
                                  coordinates: Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                          ),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Finite,
                                            SchemaTransformation.transform({
                                              decode: (input) => Number(input),
                                              encode: (output) => String(output),
                                            }),
                                          ),
                                        ),
                                      ).check(Schema.isBetweenLength(2, 2)),
                                    ),
                                  ),
                                  type: LocationTypeEnumSchema,
                                }),
                              ),
                            ),
                          ),
                        ),
                        point_of_interest: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        postal_code: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        raw_address: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 250, {
                              expected: 'a string of at most 250 characters',
                            }),
                          ),
                        ),
                        state: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        street: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 200, {
                              expected: 'a string of at most 200 characters',
                            }),
                          ),
                        ),
                      }),
                    ),
                    assignee: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    assignee_proximity: AssigneeProximityEnumSchema.annotate({ readOnly: true }),
                    auto_assign: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    barcodes: Schema.optionalKey(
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
                              Schema.makeFilter((input) => [...input].length <= 128, {
                                expected: 'a string of at most 128 characters',
                              }),
                            ),
                          ),
                        ),
                      ),
                    ),
                    cancelled_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    category: Schema.optionalKey(TaskCategoryEnumSchema),
                    complete_after: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    complete_before: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    completed_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    contact: Schema.optionalKey(
                      Schema.Struct({
                        company: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 200, {
                              expected: 'a string of at most 200 characters',
                            }),
                          ),
                        ),
                        emails: Schema.optionalKey(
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
                                  Schema.makeFilter((input) => [...input].length <= 100, {
                                    expected: 'a string of at most 100 characters',
                                  }),
                                ),
                              ),
                            ),
                          ),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 200, {
                              expected: 'a string of at most 200 characters',
                            }),
                          ),
                        ),
                        notes: Schema.optionalKey(Schema.String),
                        phones: Schema.optionalKey(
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
                                  Schema.makeFilter((input) => [...input].length <= 100, {
                                    expected: 'a string of at most 100 characters',
                                  }),
                                ),
                              ),
                            ),
                          ),
                        ),
                      }),
                    ),
                    contact_address: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ).annotate({ writeOnly: true }),
                    ),
                    contact_address_external_id: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ writeOnly: true }),
                    ),
                    counts: Schema.Record(Schema.String, Schema.Unknown).annotate({
                      readOnly: true,
                    }),
                    created_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    description: Schema.optionalKey(Schema.String),
                    documents: Schema.optionalKey(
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
                            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                          ),
                        ),
                      ),
                    ),
                    duration: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
                      ),
                    ),
                    external_id: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 100, {
                            expected: 'a string of at most 100 characters',
                          }),
                        ),
                      ),
                    ),
                    forms: Schema.Record(Schema.String, Schema.Unknown).annotate({
                      readOnly: true,
                    }),
                    id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
                    issues: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String.annotate({ readOnly: true }))),
                    ).annotate({ readOnly: true }),
                    metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
                    order: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    orderer: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ).annotate({ writeOnly: true }),
                    ),
                    orderer_name: Schema.String.annotate({ readOnly: true }),
                    position: Schema.optionalKey(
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
                              .check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(253402300799),
                              ),
                          ),
                        ),
                      ),
                    ),
                    priority: Schema.optionalKey(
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
                        .check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(-2147483648),
                          Schema.isLessThanOrEqualTo(2147483647),
                        ),
                    ),
                    reference: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    route: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    scheduled_time: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    signatures: Schema.optionalKey(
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
                            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                          ),
                        ),
                      ),
                    ),
                    size: Schema.optionalKey(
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
                                    .check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(-2147483648),
                                      Schema.isLessThanOrEqualTo(2147483647),
                                    ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                    state: TaskStateEnumSchema.annotate({ readOnly: true }),
                    trackers: Schema.Unknown.pipe(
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
                          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                        ),
                      ),
                    ).annotate({ readOnly: true }),
                    updated_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    url: Schema.String.check(
                      Schema.makeFilter((input) => URL.canParse(input)),
                    ).annotate({ readOnly: true }),
                  }),
                ),
              ),
            ).annotate({ writeOnly: true }),
          ),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/orders/:id/',
    describeRoute({
      operationId: 'orders_retrieve',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(OrderSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/orders/:id/',
    describeRoute({
      operationId: 'orders_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(OrderSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(OrderSerializerV2Schema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          auto_assign: Schema.optionalKey(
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
          client: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          created_by: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ).annotate({ readOnly: true }),
          description: Schema.optionalKey(Schema.String),
          documents: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
            ),
          ).annotate({ readOnly: true }),
          external_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          orderer: Schema.optionalKey(
            Schema.Struct({
              company: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ),
              ),
              emails: Schema.optionalKey(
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
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                  ),
                ),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ),
              ),
              notes: Schema.optionalKey(Schema.String),
              phones: Schema.optionalKey(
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
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                  ),
                ),
              ),
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          tasks: Schema.optionalKey(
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
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
              ),
            ),
          ),
          tasks_data: Schema.optionalKey(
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
                  Schema.Struct({
                    account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    actions: Schema.Record(Schema.String, Schema.Unknown).annotate({
                      readOnly: true,
                    }),
                    address: Schema.optionalKey(
                      Schema.Struct({
                        apartment_number: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length <= 100, {
                                expected: 'a string of at most 100 characters',
                              }),
                            ),
                          ),
                        ),
                        city: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        country: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        country_code: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 2, {
                              expected: 'a string of at most 2 characters',
                            }),
                          ),
                        ),
                        formatted_address: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 250, {
                              expected: 'a string of at most 250 characters',
                            }),
                          ),
                        ),
                        geocode_failed_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ readOnly: true }),
                        geocoded_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ readOnly: true }),
                        google_place_id: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 250, {
                              expected: 'a string of at most 250 characters',
                            }),
                          ),
                        ),
                        house_number: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        location: Schema.optionalKey(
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
                                Schema.Struct({
                                  coordinates: Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                          ),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Finite,
                                            SchemaTransformation.transform({
                                              decode: (input) => Number(input),
                                              encode: (output) => String(output),
                                            }),
                                          ),
                                        ),
                                      ).check(Schema.isBetweenLength(2, 2)),
                                    ),
                                  ),
                                  type: LocationTypeEnumSchema,
                                }),
                              ),
                            ),
                          ),
                        ),
                        point_of_interest: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        postal_code: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        raw_address: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 250, {
                              expected: 'a string of at most 250 characters',
                            }),
                          ),
                        ),
                        state: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        street: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 200, {
                              expected: 'a string of at most 200 characters',
                            }),
                          ),
                        ),
                      }),
                    ),
                    assignee: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    assignee_proximity: AssigneeProximityEnumSchema.annotate({ readOnly: true }),
                    auto_assign: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    barcodes: Schema.optionalKey(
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
                              Schema.makeFilter((input) => [...input].length <= 128, {
                                expected: 'a string of at most 128 characters',
                              }),
                            ),
                          ),
                        ),
                      ),
                    ),
                    cancelled_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    category: Schema.optionalKey(TaskCategoryEnumSchema),
                    complete_after: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    complete_before: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    completed_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    contact: Schema.optionalKey(
                      Schema.Struct({
                        company: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 200, {
                              expected: 'a string of at most 200 characters',
                            }),
                          ),
                        ),
                        emails: Schema.optionalKey(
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
                                  Schema.makeFilter((input) => [...input].length <= 100, {
                                    expected: 'a string of at most 100 characters',
                                  }),
                                ),
                              ),
                            ),
                          ),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 200, {
                              expected: 'a string of at most 200 characters',
                            }),
                          ),
                        ),
                        notes: Schema.optionalKey(Schema.String),
                        phones: Schema.optionalKey(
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
                                  Schema.makeFilter((input) => [...input].length <= 100, {
                                    expected: 'a string of at most 100 characters',
                                  }),
                                ),
                              ),
                            ),
                          ),
                        ),
                      }),
                    ),
                    contact_address: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ).annotate({ writeOnly: true }),
                    ),
                    contact_address_external_id: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ writeOnly: true }),
                    ),
                    counts: Schema.Record(Schema.String, Schema.Unknown).annotate({
                      readOnly: true,
                    }),
                    created_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    description: Schema.optionalKey(Schema.String),
                    documents: Schema.optionalKey(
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
                            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                          ),
                        ),
                      ),
                    ),
                    duration: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
                      ),
                    ),
                    external_id: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 100, {
                            expected: 'a string of at most 100 characters',
                          }),
                        ),
                      ),
                    ),
                    forms: Schema.Record(Schema.String, Schema.Unknown).annotate({
                      readOnly: true,
                    }),
                    id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
                    issues: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String.annotate({ readOnly: true }))),
                    ).annotate({ readOnly: true }),
                    metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
                    order: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    orderer: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ).annotate({ writeOnly: true }),
                    ),
                    orderer_name: Schema.String.annotate({ readOnly: true }),
                    position: Schema.optionalKey(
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
                              .check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(253402300799),
                              ),
                          ),
                        ),
                      ),
                    ),
                    priority: Schema.optionalKey(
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
                        .check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(-2147483648),
                          Schema.isLessThanOrEqualTo(2147483647),
                        ),
                    ),
                    reference: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    route: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    scheduled_time: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    signatures: Schema.optionalKey(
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
                            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                          ),
                        ),
                      ),
                    ),
                    size: Schema.optionalKey(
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
                                    .check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(-2147483648),
                                      Schema.isLessThanOrEqualTo(2147483647),
                                    ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                    state: TaskStateEnumSchema.annotate({ readOnly: true }),
                    trackers: Schema.Unknown.pipe(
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
                          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                        ),
                      ),
                    ).annotate({ readOnly: true }),
                    updated_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    url: Schema.String.check(
                      Schema.makeFilter((input) => URL.canParse(input)),
                    ).annotate({ readOnly: true }),
                  }),
                ),
              ),
            ).annotate({ writeOnly: true }),
          ),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/orders/:id/',
    describeRoute({
      operationId: 'orders_partial_update',
      responses: {
        '200': {
          content: {
            'application/json; version=2.4.13': {
              schema: resolver(Schema.toStandardSchemaV1(OrderSerializerV2Schema)),
            },
          },
          description: '',
        },
      },
      security: [{ tokenAuth: [] }],
      tags: ['orders'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator('json', Schema.toStandardSchemaV1(PatchedOrderSerializerV2Schema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          auto_assign: Schema.optionalKey(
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
          client: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          created_by: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
          description: Schema.optionalKey(Schema.String),
          documents: Schema.optionalKey(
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
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
              ),
            ).annotate({ readOnly: true }),
          ),
          external_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          orderer: Schema.optionalKey(
            Schema.Struct({
              company: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ),
              ),
              emails: Schema.optionalKey(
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
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                  ),
                ),
              ),
              name: Schema.optionalKey(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 200, {
                    expected: 'a string of at most 200 characters',
                  }),
                ),
              ),
              notes: Schema.optionalKey(Schema.String),
              phones: Schema.optionalKey(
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
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                  ),
                ),
              ),
            }),
          ),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          tasks: Schema.optionalKey(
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
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ),
              ),
            ),
          ),
          tasks_data: Schema.optionalKey(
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
                  Schema.Struct({
                    account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    actions: Schema.Record(Schema.String, Schema.Unknown).annotate({
                      readOnly: true,
                    }),
                    address: Schema.optionalKey(
                      Schema.Struct({
                        apartment_number: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length <= 100, {
                                expected: 'a string of at most 100 characters',
                              }),
                            ),
                          ),
                        ),
                        city: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        country: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        country_code: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 2, {
                              expected: 'a string of at most 2 characters',
                            }),
                          ),
                        ),
                        formatted_address: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 250, {
                              expected: 'a string of at most 250 characters',
                            }),
                          ),
                        ),
                        geocode_failed_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ readOnly: true }),
                        geocoded_at: Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ readOnly: true }),
                        google_place_id: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 250, {
                              expected: 'a string of at most 250 characters',
                            }),
                          ),
                        ),
                        house_number: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        location: Schema.optionalKey(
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
                                Schema.Struct({
                                  coordinates: Schema.Unknown.pipe(
                                    Schema.decodeTo(
                                      Schema.Unknown,
                                      SchemaTransformation.transform<unknown, unknown>({
                                        decode: (input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        encode: (output) => output,
                                      }),
                                    ),
                                    Schema.decodeTo(
                                      Schema.Array(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                          ),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Finite,
                                            SchemaTransformation.transform({
                                              decode: (input) => Number(input),
                                              encode: (output) => String(output),
                                            }),
                                          ),
                                        ),
                                      ).check(Schema.isBetweenLength(2, 2)),
                                    ),
                                  ),
                                  type: LocationTypeEnumSchema,
                                }),
                              ),
                            ),
                          ),
                        ),
                        point_of_interest: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        postal_code: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        raw_address: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 250, {
                              expected: 'a string of at most 250 characters',
                            }),
                          ),
                        ),
                        state: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 100, {
                              expected: 'a string of at most 100 characters',
                            }),
                          ),
                        ),
                        street: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 200, {
                              expected: 'a string of at most 200 characters',
                            }),
                          ),
                        ),
                      }),
                    ),
                    assignee: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    assignee_proximity: AssigneeProximityEnumSchema.annotate({ readOnly: true }),
                    auto_assign: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                    barcodes: Schema.optionalKey(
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
                              Schema.makeFilter((input) => [...input].length <= 128, {
                                expected: 'a string of at most 128 characters',
                              }),
                            ),
                          ),
                        ),
                      ),
                    ),
                    cancelled_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    category: Schema.optionalKey(TaskCategoryEnumSchema),
                    complete_after: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    complete_before: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    completed_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    contact: Schema.optionalKey(
                      Schema.Struct({
                        company: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 200, {
                              expected: 'a string of at most 200 characters',
                            }),
                          ),
                        ),
                        emails: Schema.optionalKey(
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
                                  Schema.makeFilter((input) => [...input].length <= 100, {
                                    expected: 'a string of at most 100 characters',
                                  }),
                                ),
                              ),
                            ),
                          ),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 200, {
                              expected: 'a string of at most 200 characters',
                            }),
                          ),
                        ),
                        notes: Schema.optionalKey(Schema.String),
                        phones: Schema.optionalKey(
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
                                  Schema.makeFilter((input) => [...input].length <= 100, {
                                    expected: 'a string of at most 100 characters',
                                  }),
                                ),
                              ),
                            ),
                          ),
                        ),
                      }),
                    ),
                    contact_address: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ).annotate({ writeOnly: true }),
                    ),
                    contact_address_external_id: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({ writeOnly: true }),
                    ),
                    counts: Schema.Record(Schema.String, Schema.Unknown).annotate({
                      readOnly: true,
                    }),
                    created_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    description: Schema.optionalKey(Schema.String),
                    documents: Schema.optionalKey(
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
                            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                          ),
                        ),
                      ),
                    ),
                    duration: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.NullOr(Schema.Struct({}))),
                      ),
                    ),
                    external_id: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 100, {
                            expected: 'a string of at most 100 characters',
                          }),
                        ),
                      ),
                    ),
                    forms: Schema.Record(Schema.String, Schema.Unknown).annotate({
                      readOnly: true,
                    }),
                    id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
                    issues: Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(Schema.String.annotate({ readOnly: true }))),
                    ).annotate({ readOnly: true }),
                    metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
                    order: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    orderer: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ).annotate({ writeOnly: true }),
                    ),
                    orderer_name: Schema.String.annotate({ readOnly: true }),
                    position: Schema.optionalKey(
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
                              .check(
                                Schema.isGreaterThanOrEqualTo(0),
                                Schema.isLessThanOrEqualTo(253402300799),
                              ),
                          ),
                        ),
                      ),
                    ),
                    priority: Schema.optionalKey(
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
                        .check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(-2147483648),
                          Schema.isLessThanOrEqualTo(2147483647),
                        ),
                    ),
                    reference: Schema.optionalKey(
                      Schema.String.check(
                        Schema.makeFilter((input) => [...input].length <= 100, {
                          expected: 'a string of at most 100 characters',
                        }),
                      ),
                    ),
                    route: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                      ),
                    ),
                    scheduled_time: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    ),
                    signatures: Schema.optionalKey(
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
                            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                          ),
                        ),
                      ),
                    ),
                    size: Schema.optionalKey(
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
                                    .check(
                                      Schema.isInt(),
                                      Schema.isGreaterThanOrEqualTo(-2147483648),
                                      Schema.isLessThanOrEqualTo(2147483647),
                                    ),
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                    state: TaskStateEnumSchema.annotate({ readOnly: true }),
                    trackers: Schema.Unknown.pipe(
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
                          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                        ),
                      ),
                    ).annotate({ readOnly: true }),
                    updated_at: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ readOnly: true }),
                    url: Schema.String.check(
                      Schema.makeFilter((input) => URL.canParse(input)),
                    ).annotate({ readOnly: true }),
                  }),
                ),
              ),
            ).annotate({ writeOnly: true }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
