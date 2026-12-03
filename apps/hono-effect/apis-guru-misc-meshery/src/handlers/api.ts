import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import {
  AlertOperatorSchema,
  ColumnSchema,
  GrafanaConfigParamsSchema,
  PanelSchema,
  PerformanceProfileParametersSchema,
  PerformanceTestConfigSchema,
  RangeMapSchema,
  SelectedGrafanaConfigSchema,
  ValueMapSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/application/', (c) => { throw new Error('Not implemented') })
  .post('/api/application/', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/application/deploy',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'Upload Yaml/Yml File': Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/application/deploy', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/application/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/filter', (c) => { throw new Error('Not implemented') })
  .post('/api/filter', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/filter/file/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/filter/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/filter/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/oam/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/oam/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/pattern', (c) => { throw new Error('Not implemented') })
  .post('/api/pattern', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pattern/deploy',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'Upload Yaml/Yml File': Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/pattern/deploy', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pattern/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pattern/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf/profile',
    sValidator('json', Schema.toStandardSchemaV1(PerformanceTestConfigSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clients: Schema.optionalKey(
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
                    body: Schema.optionalKey(Schema.String),
                    connections: Schema.optionalKey(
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
                        .check(Schema.isInt32()),
                    ),
                    content_type: Schema.optionalKey(Schema.String),
                    cookies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    endpoint_urls: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ),
                    ),
                    headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    internal: Schema.optionalKey(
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
                    load_generator: Schema.optionalKey(Schema.String),
                    protocol: Schema.optionalKey(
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
                        .check(Schema.isInt32()),
                    ),
                    rps: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'Single or distributed load generators' }),
          ),
          duration: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Length of time the endpoint will be under load',
            }),
          ),
          id: Schema.optionalKey(Schema.String),
          labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          name: Schema.optionalKey(Schema.String),
          smp_version: Schema.optionalKey(Schema.String.annotate({ description: 'Spec version' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/perf/profile/result', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/perf/profile/result/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/provider',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ provider: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/provider/capabilities', (c) => { throw new Error('Not implemented') })
  .get('/api/provider/extension', (c) => { throw new Error('Not implemented') })
  .get('/api/providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/system/adapter/manage',
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    sValidator('form', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/system/adapter/manage',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ adapter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/adapter/operation',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          adapter: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
          customBody: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          deleteOp: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/adapters',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ adapter: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/system/kubernetes', (c) => { throw new Error('Not implemented') })
  .delete('/api/system/kubernetes', (c) => { throw new Error('Not implemented') })
  .post('/api/system/kubernetes/contexts', (c) => { throw new Error('Not implemented') })
  .get('/api/system/kubernetes/ping', (c) => { throw new Error('Not implemented') })
  .get('/api/system/meshsync/grafana', (c) => { throw new Error('Not implemented') })
  .get('/api/system/meshsync/prometheus', (c) => { throw new Error('Not implemented') })
  .get('/api/system/sync', (c) => { throw new Error('Not implemented') })
  .get('/api/system/version', (c) => { throw new Error('Not implemented') })
  .post('/api/telemetry/metrics/board_import', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/telemetry/metrics/boards',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(SelectedGrafanaConfigSchema))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                board: Schema.optionalKey(
                  Schema.Struct({
                    org_id: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
                      ),
                    ),
                    panels: Schema.optionalKey(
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
                              alert: Schema.optionalKey(
                                Schema.Struct({
                                  alertRuleTags: Schema.optionalKey(
                                    Schema.Record(Schema.String, Schema.String),
                                  ),
                                  conditions: Schema.optionalKey(
                                    Schema.Unknown.pipe(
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
                                          Schema.Struct({
                                            evaluator: Schema.optionalKey(
                                              Schema.Struct({
                                                params: Schema.optionalKey(
                                                  Schema.Unknown.pipe(
                                                    Schema.decodeTo(
                                                      Schema.Unknown,
                                                      SchemaTransformation.transform<
                                                        unknown,
                                                        unknown
                                                      >({
                                                        decode: (input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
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
                                                      ),
                                                    ),
                                                  ),
                                                ),
                                                type: Schema.optionalKey(Schema.String),
                                              }),
                                            ),
                                            operator: Schema.optionalKey(AlertOperatorSchema),
                                            query: Schema.optionalKey(
                                              Schema.Struct({
                                                params: Schema.optionalKey(
                                                  Schema.Unknown.pipe(
                                                    Schema.decodeTo(
                                                      Schema.Unknown,
                                                      SchemaTransformation.transform<
                                                        unknown,
                                                        unknown
                                                      >({
                                                        decode: (input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        encode: (output) => output,
                                                      }),
                                                    ),
                                                    Schema.decodeTo(Schema.Array(Schema.String)),
                                                  ),
                                                ),
                                              }),
                                            ),
                                            reducer: Schema.optionalKey(
                                              Schema.Struct({
                                                params: Schema.optionalKey(
                                                  Schema.Unknown.pipe(
                                                    Schema.decodeTo(
                                                      Schema.Unknown,
                                                      SchemaTransformation.transform<
                                                        unknown,
                                                        unknown
                                                      >({
                                                        decode: (input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        encode: (output) => output,
                                                      }),
                                                    ),
                                                    Schema.decodeTo(Schema.Array(Schema.String)),
                                                  ),
                                                ),
                                                type: Schema.optionalKey(Schema.String),
                                              }),
                                            ),
                                            type: Schema.optionalKey(Schema.String),
                                          }),
                                        ),
                                      ),
                                    ),
                                  ),
                                  executionErrorState: Schema.optionalKey(Schema.String),
                                  for: Schema.optionalKey(Schema.String),
                                  frequency: Schema.optionalKey(Schema.String),
                                  handler: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  message: Schema.optionalKey(Schema.String),
                                  name: Schema.optionalKey(Schema.String),
                                  noDataState: Schema.optionalKey(Schema.String),
                                  notifications: Schema.optionalKey(
                                    Schema.Unknown.pipe(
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
                                          Schema.Struct({
                                            disableResolveMessage: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                              ).pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              ),
                                            ),
                                            frequency: Schema.optionalKey(Schema.String),
                                            id: Schema.optionalKey(
                                              Schema.BigIntFromString.check(
                                                Schema.isBetweenBigInt({
                                                  minimum: -9223372036854775808n,
                                                  maximum: 9223372036854775807n,
                                                }),
                                              ),
                                            ),
                                            isDefault: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                              ).pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              ),
                                            ),
                                            name: Schema.optionalKey(Schema.String),
                                            sendReminder: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                              ).pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              ),
                                            ),
                                            settings: Schema.optionalKey(Schema.Struct({})),
                                            type: Schema.optionalKey(Schema.String),
                                            uid: Schema.optionalKey(Schema.String),
                                          }).annotate({
                                            description:
                                              'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                                          }),
                                        ),
                                      ),
                                    ),
                                  ),
                                }),
                              ),
                              aliasColors: Schema.optionalKey(Schema.Struct({})),
                              bars: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              cards: Schema.optionalKey(
                                Schema.Struct({
                                  cardPadding: Schema.optionalKey(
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
                                  ),
                                  cardRound: Schema.optionalKey(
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
                                  ),
                                }),
                              ),
                              collapsed: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              color: Schema.optionalKey(
                                Schema.Struct({
                                  cardColor: Schema.optionalKey(Schema.String),
                                  colorScale: Schema.optionalKey(Schema.String),
                                  colorScheme: Schema.optionalKey(Schema.String),
                                  exponent: Schema.optionalKey(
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
                                  ),
                                  max: Schema.optionalKey(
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
                                  ),
                                  min: Schema.optionalKey(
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
                                  ),
                                  mode: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              colorBackground: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              colorValue: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              colors: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                ),
                              ),
                              columns: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                  Schema.decodeTo(Schema.Array(ColumnSchema)),
                                ),
                              ),
                              content: Schema.optionalKey(Schema.String),
                              dashLength: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              dashboardTags: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                ),
                              ),
                              dashes: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              dataFormat: Schema.optionalKey(Schema.String),
                              datasource: Schema.optionalKey(Schema.String),
                              decimals: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              description: Schema.optionalKey(Schema.String),
                              editable: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              error: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              fieldConfig: Schema.optionalKey(
                                Schema.Struct({
                                  defaults: Schema.optionalKey(
                                    Schema.Struct({
                                      threshold: Schema.optionalKey(
                                        Schema.Struct({
                                          mode: Schema.optionalKey(Schema.String),
                                          steps: Schema.optionalKey(
                                            Schema.Unknown.pipe(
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
                                                  Schema.Struct({
                                                    color: Schema.optionalKey(Schema.String),
                                                    value: Schema.optionalKey(Schema.String),
                                                  }),
                                                ),
                                              ),
                                            ),
                                          ),
                                        }),
                                      ),
                                      unit: Schema.optionalKey(Schema.String),
                                    }),
                                  ),
                                }),
                              ),
                              fill: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              folderId: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              format: Schema.optionalKey(Schema.String),
                              gauge: Schema.optionalKey(
                                Schema.Struct({
                                  maxValue: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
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
                                        Schema.isBetween({
                                          minimum: -3.4028234663852886e38,
                                          maximum: 3.4028234663852886e38,
                                        }),
                                      ),
                                  ),
                                  minValue: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                      ),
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
                                        Schema.isBetween({
                                          minimum: -3.4028234663852886e38,
                                          maximum: 3.4028234663852886e38,
                                        }),
                                      ),
                                  ),
                                  show: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  thresholdLabels: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  thresholdMarkers: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                }).annotate({ description: 'for a stat' }),
                              ),
                              gridPos: Schema.optionalKey(
                                Schema.Struct({
                                  h: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  w: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  x: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  y: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                              headings: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              height: Schema.optionalKey(Schema.Struct({})),
                              hideTimeOverride: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              hideZeroBuckets: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              highlightCards: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              id: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              isNew: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              leftYAxisLabel: Schema.optionalKey(Schema.String),
                              legend: Schema.optionalKey(
                                Schema.Struct({
                                  alignAsTable: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  avg: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  current: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  hideEmpty: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  hideZero: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  max: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  min: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  rightSide: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  show: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  sideWidth: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: 0n,
                                        maximum: 18446744073709551615n,
                                      }),
                                    ),
                                  ),
                                  total: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  values: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                }).annotate({ description: 'for a graph panel' }),
                              ),
                              limit: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              lines: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              linewidth: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              links: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                      Schema.Struct({
                                        asDropdown: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        dashUri: Schema.optionalKey(Schema.String),
                                        dashboard: Schema.optionalKey(Schema.String),
                                        icon: Schema.optionalKey(Schema.String),
                                        includeVars: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        keepTime: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        params: Schema.optionalKey(Schema.String),
                                        tags: Schema.optionalKey(
                                          Schema.Unknown.pipe(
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
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                        ),
                                        targetBlank: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        title: Schema.optionalKey(Schema.String),
                                        tooltip: Schema.optionalKey(Schema.String),
                                        type: Schema.optionalKey(Schema.String),
                                        url: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                              mappingType: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              mappingTypes: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                      Schema.Struct({
                                        name: Schema.optionalKey(Schema.String),
                                        value: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                              maxDataPoints: Schema.optionalKey(
                                Schema.Struct({
                                  Valid: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  Value: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                              minSpan: Schema.optionalKey(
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
                                    Schema.isBetween({
                                      minimum: -3.4028234663852886e38,
                                      maximum: 3.4028234663852886e38,
                                    }),
                                  ),
                              ),
                              mode: Schema.optionalKey(Schema.String),
                              nameFilter: Schema.optionalKey(Schema.String),
                              nullPointMode: Schema.optionalKey(Schema.String),
                              onlyAlertsOnDashboard: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              options: Schema.optionalKey(
                                Schema.Struct({
                                  colorMode: Schema.optionalKey(Schema.String),
                                  content: Schema.optionalKey(Schema.String),
                                  displayMode: Schema.optionalKey(Schema.String),
                                  graphMode: Schema.optionalKey(Schema.String),
                                  justifyMode: Schema.optionalKey(Schema.String),
                                  mode: Schema.optionalKey(Schema.String),
                                  orientation: Schema.optionalKey(Schema.String),
                                  reduceOptions: Schema.optionalKey(
                                    Schema.Struct({
                                      calcs: Schema.optionalKey(
                                        Schema.Unknown.pipe(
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
                                          Schema.decodeTo(Schema.Array(Schema.String)),
                                        ),
                                      ),
                                      fields: Schema.optionalKey(Schema.String),
                                      values: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Boolean,
                                            SchemaTransformation.transform({
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              encode: (output) => (output ? 'true' : 'false'),
                                            }),
                                          ),
                                        ),
                                      ),
                                    }),
                                  ),
                                  textMode: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              pageSize: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              panels: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                  Schema.decodeTo(Schema.Array(PanelSchema)),
                                ),
                              ),
                              percentage: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              pointradius: Schema.optionalKey(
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
                                    Schema.isBetween({
                                      minimum: -3.4028234663852886e38,
                                      maximum: 3.4028234663852886e38,
                                    }),
                                  ),
                              ),
                              points: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              postfix: Schema.optionalKey(Schema.String),
                              postfixFontSize: Schema.optionalKey(Schema.String),
                              prefix: Schema.optionalKey(Schema.String),
                              prefixFontSize: Schema.optionalKey(Schema.String),
                              query: Schema.optionalKey(Schema.String),
                              rangeMaps: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                  Schema.decodeTo(Schema.Array(RangeMapSchema)),
                                ),
                              ),
                              recent: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              renderer: Schema.optionalKey(Schema.String),
                              repeat: Schema.optionalKey(Schema.String),
                              repeatPanelId: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ).annotate({
                                  description:
                                    'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
                                }),
                              ),
                              reverseYBuckets: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              rightYAxisLabel: Schema.optionalKey(Schema.String),
                              scopedVars: Schema.optionalKey(
                                Schema.Record(
                                  Schema.String,
                                  Schema.Struct({
                                    selected: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    text: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                              scroll: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              search: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              seriesOverrides: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                      Schema.Struct({
                                        alias: Schema.optionalKey(Schema.String),
                                        bars: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        color: Schema.optionalKey(Schema.String),
                                        dashes: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        fill: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        fillBelowTo: Schema.optionalKey(Schema.String),
                                        legend: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        lines: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        linewidth: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        nullPointMode: Schema.optionalKey(Schema.String),
                                        stack: Schema.optionalKey(
                                          Schema.Struct({
                                            Flag: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                              ).pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              ),
                                            ),
                                            Value: Schema.optionalKey(Schema.String),
                                          }),
                                        ),
                                        transform: Schema.optionalKey(Schema.String),
                                        yaxis: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        zindex: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                      }).annotate({ description: 'for a graph panel' }),
                                    ),
                                  ),
                                ),
                              ),
                              show: Schema.optionalKey(Schema.String),
                              showHeader: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              sort: Schema.optionalKey(
                                Schema.Struct({
                                  col: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  desc: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                }).annotate({ description: 'for a graph panel' }),
                              ),
                              sortOrder: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              spaceLength: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              span: Schema.optionalKey(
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
                                    Schema.isBetween({
                                      minimum: -3.4028234663852886e38,
                                      maximum: 3.4028234663852886e38,
                                    }),
                                  ),
                              ),
                              sparkline: Schema.optionalKey(
                                Schema.Struct({
                                  fillColor: Schema.optionalKey(Schema.String),
                                  full: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  lineColor: Schema.optionalKey(Schema.String),
                                  show: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  ymax: Schema.optionalKey(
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
                                  ),
                                  ymin: Schema.optionalKey(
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
                                  ),
                                }).annotate({ description: 'for a stat' }),
                              ),
                              stack: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              starred: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              stateFilter: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                ),
                              ),
                              steppedLine: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              styles: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                      Schema.Struct({
                                        alias: Schema.optionalKey(Schema.String),
                                        colorMode: Schema.optionalKey(Schema.String),
                                        colors: Schema.optionalKey(
                                          Schema.Unknown.pipe(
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
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                        ),
                                        dateFormat: Schema.optionalKey(Schema.String),
                                        decimals: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: 0n,
                                              maximum: 18446744073709551615n,
                                            }),
                                          ),
                                        ),
                                        link: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        linkTargetBlank: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        linkTooltip: Schema.optionalKey(Schema.String),
                                        linkUrl: Schema.optionalKey(Schema.String),
                                        mappingType: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        pattern: Schema.optionalKey(Schema.String),
                                        thresholds: Schema.optionalKey(
                                          Schema.Unknown.pipe(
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
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                        ),
                                        type: Schema.optionalKey(Schema.String),
                                        unit: Schema.optionalKey(Schema.String),
                                        valueMaps: Schema.optionalKey(
                                          Schema.Unknown.pipe(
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
                                            Schema.decodeTo(Schema.Array(ValueMapSchema)),
                                          ),
                                        ),
                                      }).annotate({ description: 'for a table' }),
                                    ),
                                  ),
                                ),
                              ),
                              tags: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                ),
                              ),
                              targets: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                      Schema.Struct({
                                        alias: Schema.optionalKey(Schema.String),
                                        aliasBy: Schema.optionalKey(Schema.String),
                                        alignOptions: Schema.optionalKey(
                                          Schema.Unknown.pipe(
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
                                                Schema.Struct({
                                                  expanded: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(
                                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                      ),
                                                    ).pipe(
                                                      Schema.decodeTo(
                                                        Schema.Boolean,
                                                        SchemaTransformation.transform({
                                                          decode: (input) =>
                                                            /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                              input,
                                                            ),
                                                          encode: (output) =>
                                                            output ? 'true' : 'false',
                                                        }),
                                                      ),
                                                    ),
                                                  ),
                                                  label: Schema.optionalKey(Schema.String),
                                                  options: Schema.optionalKey(
                                                    Schema.Unknown.pipe(
                                                      Schema.decodeTo(
                                                        Schema.Unknown,
                                                        SchemaTransformation.transform<
                                                          unknown,
                                                          unknown
                                                        >({
                                                          decode: (input) =>
                                                            input === undefined ||
                                                            Array.isArray(input)
                                                              ? input
                                                              : [input],
                                                          encode: (output) => output,
                                                        }),
                                                      ),
                                                      Schema.decodeTo(
                                                        Schema.Array(
                                                          Schema.Struct({
                                                            label: Schema.optionalKey(
                                                              Schema.String,
                                                            ),
                                                            metricKinds: Schema.optionalKey(
                                                              Schema.Unknown.pipe(
                                                                Schema.decodeTo(
                                                                  Schema.Unknown,
                                                                  SchemaTransformation.transform<
                                                                    unknown,
                                                                    unknown
                                                                  >({
                                                                    decode: (input) =>
                                                                      input === undefined ||
                                                                      Array.isArray(input)
                                                                        ? input
                                                                        : [input],
                                                                    encode: (output) => output,
                                                                  }),
                                                                ),
                                                                Schema.decodeTo(
                                                                  Schema.Array(Schema.String),
                                                                ),
                                                              ),
                                                            ),
                                                            text: Schema.optionalKey(Schema.String),
                                                            value: Schema.optionalKey(
                                                              Schema.String,
                                                            ),
                                                            valueTypes: Schema.optionalKey(
                                                              Schema.Unknown.pipe(
                                                                Schema.decodeTo(
                                                                  Schema.Unknown,
                                                                  SchemaTransformation.transform<
                                                                    unknown,
                                                                    unknown
                                                                  >({
                                                                    decode: (input) =>
                                                                      input === undefined ||
                                                                      Array.isArray(input)
                                                                        ? input
                                                                        : [input],
                                                                    encode: (output) => output,
                                                                  }),
                                                                ),
                                                                Schema.decodeTo(
                                                                  Schema.Array(Schema.String),
                                                                ),
                                                              ),
                                                            ),
                                                          }).annotate({
                                                            description:
                                                              'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                                          }),
                                                        ),
                                                      ),
                                                    ),
                                                  ),
                                                }).annotate({
                                                  description:
                                                    'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                                                }),
                                              ),
                                            ),
                                          ),
                                        ),
                                        alignmentPeriod: Schema.optionalKey(Schema.String),
                                        bucketAggs: Schema.optionalKey(
                                          Schema.Unknown.pipe(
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
                                                Schema.Struct({
                                                  field: Schema.optionalKey(Schema.String),
                                                  id: Schema.optionalKey(Schema.String),
                                                  settings: Schema.optionalKey(
                                                    Schema.Struct({
                                                      interval: Schema.optionalKey(Schema.String),
                                                      min_doc_count: Schema.optionalKey(
                                                        Schema.Struct({}),
                                                      ),
                                                      order: Schema.optionalKey(Schema.String),
                                                      orderBy: Schema.optionalKey(Schema.String),
                                                      size: Schema.optionalKey(Schema.String),
                                                    }),
                                                  ),
                                                  type: Schema.optionalKey(Schema.String),
                                                }),
                                              ),
                                            ),
                                          ),
                                        ),
                                        crossSeriesReducer: Schema.optionalKey(Schema.String),
                                        datasource: Schema.optionalKey(Schema.String),
                                        dimensions: Schema.optionalKey(
                                          Schema.Record(Schema.String, Schema.String),
                                        ),
                                        dsType: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description: 'For Elasticsearch',
                                          }),
                                        ),
                                        expr: Schema.optionalKey(
                                          Schema.String.annotate({ description: 'For Prometheus' }),
                                        ),
                                        filters: Schema.optionalKey(
                                          Schema.Unknown.pipe(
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
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                        ),
                                        format: Schema.optionalKey(Schema.String),
                                        group: Schema.optionalKey(
                                          Schema.Unknown.pipe(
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
                                                Schema.Struct({
                                                  params: Schema.optionalKey(
                                                    Schema.Unknown.pipe(
                                                      Schema.decodeTo(
                                                        Schema.Unknown,
                                                        SchemaTransformation.transform<
                                                          unknown,
                                                          unknown
                                                        >({
                                                          decode: (input) =>
                                                            input === undefined ||
                                                            Array.isArray(input)
                                                              ? input
                                                              : [input],
                                                          encode: (output) => output,
                                                        }),
                                                      ),
                                                      Schema.decodeTo(Schema.Array(Schema.String)),
                                                    ),
                                                  ),
                                                  type: Schema.optionalKey(Schema.String),
                                                }),
                                              ),
                                            ),
                                          ),
                                        ),
                                        groupBys: Schema.optionalKey(
                                          Schema.Unknown.pipe(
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
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                        ),
                                        hide: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        instant: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        interval: Schema.optionalKey(Schema.String),
                                        intervalFactor: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        legendFormat: Schema.optionalKey(Schema.String),
                                        measurement: Schema.optionalKey(
                                          Schema.String.annotate({ description: 'For InfluxDB' }),
                                        ),
                                        metricColumn: Schema.optionalKey(Schema.String),
                                        metricKind: Schema.optionalKey(Schema.String),
                                        metricName: Schema.optionalKey(Schema.String),
                                        metricType: Schema.optionalKey(Schema.String),
                                        metrics: Schema.optionalKey(
                                          Schema.Unknown.pipe(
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
                                                Schema.Struct({
                                                  field: Schema.optionalKey(Schema.String),
                                                  id: Schema.optionalKey(Schema.String),
                                                  type: Schema.optionalKey(Schema.String),
                                                }),
                                              ),
                                            ),
                                          ),
                                        ),
                                        namespace: Schema.optionalKey(
                                          Schema.String.annotate({ description: 'For CloudWatch' }),
                                        ),
                                        perSeriesAligner: Schema.optionalKey(Schema.String),
                                        period: Schema.optionalKey(Schema.String),
                                        projectName: Schema.optionalKey(
                                          Schema.String.annotate({
                                            description:
                                              'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                                          }),
                                        ),
                                        query: Schema.optionalKey(Schema.String),
                                        rawQuery: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        rawSql: Schema.optionalKey(Schema.String),
                                        refId: Schema.optionalKey(Schema.String),
                                        region: Schema.optionalKey(Schema.String),
                                        select: Schema.optionalKey(
                                          Schema.Unknown.pipe(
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
                                                Schema.Unknown.pipe(
                                                  Schema.decodeTo(
                                                    Schema.Unknown,
                                                    SchemaTransformation.transform<
                                                      unknown,
                                                      unknown
                                                    >({
                                                      decode: (input) =>
                                                        input === undefined || Array.isArray(input)
                                                          ? input
                                                          : [input],
                                                      encode: (output) => output,
                                                    }),
                                                  ),
                                                  Schema.decodeTo(
                                                    Schema.Array(
                                                      Schema.Struct({
                                                        params: Schema.optionalKey(
                                                          Schema.Unknown.pipe(
                                                            Schema.decodeTo(
                                                              Schema.Unknown,
                                                              SchemaTransformation.transform<
                                                                unknown,
                                                                unknown
                                                              >({
                                                                decode: (input) =>
                                                                  input === undefined ||
                                                                  Array.isArray(input)
                                                                    ? input
                                                                    : [input],
                                                                encode: (output) => output,
                                                              }),
                                                            ),
                                                            Schema.decodeTo(
                                                              Schema.Array(Schema.String),
                                                            ),
                                                          ),
                                                        ),
                                                        type: Schema.optionalKey(Schema.String),
                                                      }),
                                                    ),
                                                  ),
                                                ),
                                              ),
                                            ),
                                          ),
                                        ),
                                        statistics: Schema.optionalKey(
                                          Schema.Unknown.pipe(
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
                                            Schema.decodeTo(Schema.Array(Schema.String)),
                                          ),
                                        ),
                                        step: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        table: Schema.optionalKey(
                                          Schema.String.annotate({ description: 'For PostgreSQL' }),
                                        ),
                                        target: Schema.optionalKey(
                                          Schema.String.annotate({ description: 'For Graphite' }),
                                        ),
                                        timeColumn: Schema.optionalKey(Schema.String),
                                        timeField: Schema.optionalKey(Schema.String),
                                        valueType: Schema.optionalKey(Schema.String),
                                        where: Schema.optionalKey(
                                          Schema.Unknown.pipe(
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
                                                Schema.Struct({
                                                  datatype: Schema.optionalKey(Schema.String),
                                                  name: Schema.optionalKey(Schema.String),
                                                  params: Schema.optionalKey(
                                                    Schema.Unknown.pipe(
                                                      Schema.decodeTo(
                                                        Schema.Unknown,
                                                        SchemaTransformation.transform<
                                                          unknown,
                                                          unknown
                                                        >({
                                                          decode: (input) =>
                                                            input === undefined ||
                                                            Array.isArray(input)
                                                              ? input
                                                              : [input],
                                                          encode: (output) => output,
                                                        }),
                                                      ),
                                                      Schema.decodeTo(Schema.Array(Schema.String)),
                                                    ),
                                                  ),
                                                  type: Schema.optionalKey(Schema.String),
                                                }),
                                              ),
                                            ),
                                          ),
                                        ),
                                      }).annotate({ description: 'for an any panel' }),
                                    ),
                                  ),
                                ),
                              ),
                              thresholds: Schema.optionalKey(Schema.String),
                              timeFrom: Schema.optionalKey(Schema.String),
                              timeShift: Schema.optionalKey(Schema.String),
                              title: Schema.optionalKey(Schema.String),
                              tooltip: Schema.optionalKey(
                                Schema.Struct({
                                  msResolution: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  shared: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  sort: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  value_type: Schema.optionalKey(Schema.String),
                                }),
                              ),
                              tooltipDecimals: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              transform: Schema.optionalKey(Schema.String),
                              transparent: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              type: Schema.optionalKey(Schema.String),
                              valueFontSize: Schema.optionalKey(Schema.String),
                              valueMaps: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                  Schema.decodeTo(Schema.Array(ValueMapSchema)),
                                ),
                              ),
                              valueName: Schema.optionalKey(Schema.String),
                              'x-axis': Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              xAxis: Schema.optionalKey(
                                Schema.Struct({
                                  show: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                }),
                              ),
                              xBucketNumber: Schema.optionalKey(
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
                              xBucketSize: Schema.optionalKey(Schema.String),
                              xaxis: Schema.optionalKey(
                                Schema.Struct({
                                  decimals: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  format: Schema.optionalKey(Schema.String),
                                  label: Schema.optionalKey(Schema.String),
                                  logBase: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  max: Schema.optionalKey(
                                    Schema.Struct({
                                      Valid: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Boolean,
                                            SchemaTransformation.transform({
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              encode: (output) => (output ? 'true' : 'false'),
                                            }),
                                          ),
                                        ),
                                      ),
                                      Value: Schema.optionalKey(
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
                                      ),
                                    }),
                                  ),
                                  min: Schema.optionalKey(
                                    Schema.Struct({
                                      Valid: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                        ).pipe(
                                          Schema.decodeTo(
                                            Schema.Boolean,
                                            SchemaTransformation.transform({
                                              decode: (input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              encode: (output) => (output ? 'true' : 'false'),
                                            }),
                                          ),
                                        ),
                                      ),
                                      Value: Schema.optionalKey(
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
                                      ),
                                    }),
                                  ),
                                  show: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                }).annotate({ description: 'for a graph panel' }),
                              ),
                              'y-axis': Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              yAxis: Schema.optionalKey(
                                Schema.Struct({
                                  decimals: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  format: Schema.optionalKey(Schema.String),
                                  logBase: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: -9223372036854775808n,
                                        maximum: 9223372036854775807n,
                                      }),
                                    ),
                                  ),
                                  max: Schema.optionalKey(Schema.String),
                                  min: Schema.optionalKey(Schema.String),
                                  show: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  splitFactor: Schema.optionalKey(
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
                                  ),
                                }),
                              ),
                              yBucketBound: Schema.optionalKey(Schema.String),
                              yBucketNumber: Schema.optionalKey(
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
                              yBucketSize: Schema.optionalKey(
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
                              y_formats: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                ),
                              ),
                              yaxes: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                      Schema.Struct({
                                        decimals: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        format: Schema.optionalKey(Schema.String),
                                        label: Schema.optionalKey(Schema.String),
                                        logBase: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        max: Schema.optionalKey(
                                          Schema.Struct({
                                            Valid: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                              ).pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              ),
                                            ),
                                            Value: Schema.optionalKey(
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
                                            ),
                                          }),
                                        ),
                                        min: Schema.optionalKey(
                                          Schema.Struct({
                                            Valid: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                              ).pipe(
                                                Schema.decodeTo(
                                                  Schema.Boolean,
                                                  SchemaTransformation.transform({
                                                    decode: (input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    encode: (output) => (output ? 'true' : 'false'),
                                                  }),
                                                ),
                                              ),
                                            ),
                                            Value: Schema.optionalKey(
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
                                            ),
                                          }),
                                        ),
                                        show: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                      }).annotate({ description: 'for a graph panel' }),
                                    ),
                                  ),
                                ),
                              ),
                            }),
                          ),
                        ),
                      ),
                    ),
                    slug: Schema.optionalKey(Schema.String),
                    template_vars: Schema.optionalKey(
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
                              datasource: Schema.optionalKey(
                                Schema.Struct({
                                  id: Schema.optionalKey(
                                    Schema.BigIntFromString.check(
                                      Schema.isBetweenBigInt({
                                        minimum: 0n,
                                        maximum: 18446744073709551615n,
                                      }),
                                    ),
                                  ),
                                  name: Schema.optionalKey(Schema.String),
                                }).annotate({
                                  description:
                                    'GrafanaDataSource represents a Grafana datasource like Prometheus',
                                }),
                              ),
                              hide: Schema.optionalKey(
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
                              name: Schema.optionalKey(Schema.String),
                              query: Schema.optionalKey(Schema.String),
                              value: Schema.optionalKey(Schema.Struct({})),
                            }).annotate({
                              description:
                                'GrafanaTemplateVars represents template variables in a bboard',
                            }),
                          ),
                        ),
                      ),
                    ),
                    title: Schema.optionalKey(Schema.String),
                    uid: Schema.optionalKey(Schema.String),
                    uri: Schema.optionalKey(Schema.String),
                  }).annotate({ description: 'GrafanaBoard represents a Grafana board' }),
                ),
                panels: Schema.optionalKey(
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
                          alert: Schema.optionalKey(
                            Schema.Struct({
                              alertRuleTags: Schema.optionalKey(
                                Schema.Record(Schema.String, Schema.String),
                              ),
                              conditions: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                      Schema.Struct({
                                        evaluator: Schema.optionalKey(
                                          Schema.Struct({
                                            params: Schema.optionalKey(
                                              Schema.Unknown.pipe(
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
                                                  ),
                                                ),
                                              ),
                                            ),
                                            type: Schema.optionalKey(Schema.String),
                                          }),
                                        ),
                                        operator: Schema.optionalKey(AlertOperatorSchema),
                                        query: Schema.optionalKey(
                                          Schema.Struct({
                                            params: Schema.optionalKey(
                                              Schema.Unknown.pipe(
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
                                                Schema.decodeTo(Schema.Array(Schema.String)),
                                              ),
                                            ),
                                          }),
                                        ),
                                        reducer: Schema.optionalKey(
                                          Schema.Struct({
                                            params: Schema.optionalKey(
                                              Schema.Unknown.pipe(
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
                                                Schema.decodeTo(Schema.Array(Schema.String)),
                                              ),
                                            ),
                                            type: Schema.optionalKey(Schema.String),
                                          }),
                                        ),
                                        type: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                              executionErrorState: Schema.optionalKey(Schema.String),
                              for: Schema.optionalKey(Schema.String),
                              frequency: Schema.optionalKey(Schema.String),
                              handler: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              message: Schema.optionalKey(Schema.String),
                              name: Schema.optionalKey(Schema.String),
                              noDataState: Schema.optionalKey(Schema.String),
                              notifications: Schema.optionalKey(
                                Schema.Unknown.pipe(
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
                                      Schema.Struct({
                                        disableResolveMessage: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        frequency: Schema.optionalKey(Schema.String),
                                        id: Schema.optionalKey(
                                          Schema.BigIntFromString.check(
                                            Schema.isBetweenBigInt({
                                              minimum: -9223372036854775808n,
                                              maximum: 9223372036854775807n,
                                            }),
                                          ),
                                        ),
                                        isDefault: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        name: Schema.optionalKey(Schema.String),
                                        sendReminder: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        settings: Schema.optionalKey(Schema.Struct({})),
                                        type: Schema.optionalKey(Schema.String),
                                        uid: Schema.optionalKey(Schema.String),
                                      }).annotate({
                                        description:
                                          'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                                      }),
                                    ),
                                  ),
                                ),
                              ),
                            }),
                          ),
                          aliasColors: Schema.optionalKey(Schema.Struct({})),
                          bars: Schema.optionalKey(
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
                          cards: Schema.optionalKey(
                            Schema.Struct({
                              cardPadding: Schema.optionalKey(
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
                              cardRound: Schema.optionalKey(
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
                            }),
                          ),
                          collapsed: Schema.optionalKey(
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
                          color: Schema.optionalKey(
                            Schema.Struct({
                              cardColor: Schema.optionalKey(Schema.String),
                              colorScale: Schema.optionalKey(Schema.String),
                              colorScheme: Schema.optionalKey(Schema.String),
                              exponent: Schema.optionalKey(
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
                              max: Schema.optionalKey(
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
                              min: Schema.optionalKey(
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
                              mode: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          colorBackground: Schema.optionalKey(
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
                          colorValue: Schema.optionalKey(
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
                          colors: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          columns: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(ColumnSchema)),
                            ),
                          ),
                          content: Schema.optionalKey(Schema.String),
                          dashLength: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          dashboardTags: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          dashes: Schema.optionalKey(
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
                          dataFormat: Schema.optionalKey(Schema.String),
                          datasource: Schema.optionalKey(Schema.String),
                          decimals: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          description: Schema.optionalKey(Schema.String),
                          editable: Schema.optionalKey(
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
                          error: Schema.optionalKey(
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
                          fieldConfig: Schema.optionalKey(
                            Schema.Struct({
                              defaults: Schema.optionalKey(
                                Schema.Struct({
                                  threshold: Schema.optionalKey(
                                    Schema.Struct({
                                      mode: Schema.optionalKey(Schema.String),
                                      steps: Schema.optionalKey(
                                        Schema.Unknown.pipe(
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
                                              Schema.Struct({
                                                color: Schema.optionalKey(Schema.String),
                                                value: Schema.optionalKey(Schema.String),
                                              }),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                  ),
                                  unit: Schema.optionalKey(Schema.String),
                                }),
                              ),
                            }),
                          ),
                          fill: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          folderId: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          format: Schema.optionalKey(Schema.String),
                          gauge: Schema.optionalKey(
                            Schema.Struct({
                              maxValue: Schema.optionalKey(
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
                                    Schema.isBetween({
                                      minimum: -3.4028234663852886e38,
                                      maximum: 3.4028234663852886e38,
                                    }),
                                  ),
                              ),
                              minValue: Schema.optionalKey(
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
                                    Schema.isBetween({
                                      minimum: -3.4028234663852886e38,
                                      maximum: 3.4028234663852886e38,
                                    }),
                                  ),
                              ),
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              thresholdLabels: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              thresholdMarkers: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }).annotate({ description: 'for a stat' }),
                          ),
                          gridPos: Schema.optionalKey(
                            Schema.Struct({
                              h: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              w: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              x: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              y: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                            }),
                          ),
                          headings: Schema.optionalKey(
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
                          height: Schema.optionalKey(Schema.Struct({})),
                          hideTimeOverride: Schema.optionalKey(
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
                          hideZeroBuckets: Schema.optionalKey(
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
                          highlightCards: Schema.optionalKey(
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
                          id: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          isNew: Schema.optionalKey(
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
                          leftYAxisLabel: Schema.optionalKey(Schema.String),
                          legend: Schema.optionalKey(
                            Schema.Struct({
                              alignAsTable: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              avg: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              current: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              hideEmpty: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              hideZero: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              max: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              min: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              rightSide: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              sideWidth: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: 0n,
                                    maximum: 18446744073709551615n,
                                  }),
                                ),
                              ),
                              total: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              values: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }).annotate({ description: 'for a graph panel' }),
                          ),
                          limit: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          lines: Schema.optionalKey(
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
                          linewidth: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          links: Schema.optionalKey(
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
                                    asDropdown: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    dashUri: Schema.optionalKey(Schema.String),
                                    dashboard: Schema.optionalKey(Schema.String),
                                    icon: Schema.optionalKey(Schema.String),
                                    includeVars: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    keepTime: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    params: Schema.optionalKey(Schema.String),
                                    tags: Schema.optionalKey(
                                      Schema.Unknown.pipe(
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
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    targetBlank: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    title: Schema.optionalKey(Schema.String),
                                    tooltip: Schema.optionalKey(Schema.String),
                                    type: Schema.optionalKey(Schema.String),
                                    url: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                              ),
                            ),
                          ),
                          mappingType: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          mappingTypes: Schema.optionalKey(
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
                                    name: Schema.optionalKey(Schema.String),
                                    value: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                            ),
                          ),
                          maxDataPoints: Schema.optionalKey(
                            Schema.Struct({
                              Valid: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              Value: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                            }),
                          ),
                          minSpan: Schema.optionalKey(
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
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ),
                          ),
                          mode: Schema.optionalKey(Schema.String),
                          nameFilter: Schema.optionalKey(Schema.String),
                          nullPointMode: Schema.optionalKey(Schema.String),
                          onlyAlertsOnDashboard: Schema.optionalKey(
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
                          options: Schema.optionalKey(
                            Schema.Struct({
                              colorMode: Schema.optionalKey(Schema.String),
                              content: Schema.optionalKey(Schema.String),
                              displayMode: Schema.optionalKey(Schema.String),
                              graphMode: Schema.optionalKey(Schema.String),
                              justifyMode: Schema.optionalKey(Schema.String),
                              mode: Schema.optionalKey(Schema.String),
                              orientation: Schema.optionalKey(Schema.String),
                              reduceOptions: Schema.optionalKey(
                                Schema.Struct({
                                  calcs: Schema.optionalKey(
                                    Schema.Unknown.pipe(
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
                                      Schema.decodeTo(Schema.Array(Schema.String)),
                                    ),
                                  ),
                                  fields: Schema.optionalKey(Schema.String),
                                  values: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                }),
                              ),
                              textMode: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          pageSize: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          panels: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(PanelSchema)),
                            ),
                          ),
                          percentage: Schema.optionalKey(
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
                          pointradius: Schema.optionalKey(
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
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ),
                          ),
                          points: Schema.optionalKey(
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
                          postfix: Schema.optionalKey(Schema.String),
                          postfixFontSize: Schema.optionalKey(Schema.String),
                          prefix: Schema.optionalKey(Schema.String),
                          prefixFontSize: Schema.optionalKey(Schema.String),
                          query: Schema.optionalKey(Schema.String),
                          rangeMaps: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(RangeMapSchema)),
                            ),
                          ),
                          recent: Schema.optionalKey(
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
                          renderer: Schema.optionalKey(Schema.String),
                          repeat: Schema.optionalKey(Schema.String),
                          repeatPanelId: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ).annotate({
                              description:
                                'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
                            }),
                          ),
                          reverseYBuckets: Schema.optionalKey(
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
                          rightYAxisLabel: Schema.optionalKey(Schema.String),
                          scopedVars: Schema.optionalKey(
                            Schema.Record(
                              Schema.String,
                              Schema.Struct({
                                selected: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                  ).pipe(
                                    Schema.decodeTo(
                                      Schema.Boolean,
                                      SchemaTransformation.transform({
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        encode: (output) => (output ? 'true' : 'false'),
                                      }),
                                    ),
                                  ),
                                ),
                                text: Schema.optionalKey(Schema.String),
                                value: Schema.optionalKey(Schema.String),
                              }),
                            ),
                          ),
                          scroll: Schema.optionalKey(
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
                          search: Schema.optionalKey(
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
                          seriesOverrides: Schema.optionalKey(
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
                                    alias: Schema.optionalKey(Schema.String),
                                    bars: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    color: Schema.optionalKey(Schema.String),
                                    dashes: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    fill: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    fillBelowTo: Schema.optionalKey(Schema.String),
                                    legend: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    lines: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    linewidth: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    nullPointMode: Schema.optionalKey(Schema.String),
                                    stack: Schema.optionalKey(
                                      Schema.Struct({
                                        Flag: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        Value: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                    transform: Schema.optionalKey(Schema.String),
                                    yaxis: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    zindex: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                  }).annotate({ description: 'for a graph panel' }),
                                ),
                              ),
                            ),
                          ),
                          show: Schema.optionalKey(Schema.String),
                          showHeader: Schema.optionalKey(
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
                          sort: Schema.optionalKey(
                            Schema.Struct({
                              col: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              desc: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }).annotate({ description: 'for a graph panel' }),
                          ),
                          sortOrder: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          spaceLength: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: 0n,
                                maximum: 18446744073709551615n,
                              }),
                            ),
                          ),
                          span: Schema.optionalKey(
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
                                Schema.isBetween({
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                              ),
                          ),
                          sparkline: Schema.optionalKey(
                            Schema.Struct({
                              fillColor: Schema.optionalKey(Schema.String),
                              full: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              lineColor: Schema.optionalKey(Schema.String),
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              ymax: Schema.optionalKey(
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
                              ymin: Schema.optionalKey(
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
                            }).annotate({ description: 'for a stat' }),
                          ),
                          stack: Schema.optionalKey(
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
                          starred: Schema.optionalKey(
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
                          stateFilter: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          steppedLine: Schema.optionalKey(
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
                          styles: Schema.optionalKey(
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
                                    alias: Schema.optionalKey(Schema.String),
                                    colorMode: Schema.optionalKey(Schema.String),
                                    colors: Schema.optionalKey(
                                      Schema.Unknown.pipe(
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
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    dateFormat: Schema.optionalKey(Schema.String),
                                    decimals: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: 0n,
                                          maximum: 18446744073709551615n,
                                        }),
                                      ),
                                    ),
                                    link: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    linkTargetBlank: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    linkTooltip: Schema.optionalKey(Schema.String),
                                    linkUrl: Schema.optionalKey(Schema.String),
                                    mappingType: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    pattern: Schema.optionalKey(Schema.String),
                                    thresholds: Schema.optionalKey(
                                      Schema.Unknown.pipe(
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
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    type: Schema.optionalKey(Schema.String),
                                    unit: Schema.optionalKey(Schema.String),
                                    valueMaps: Schema.optionalKey(
                                      Schema.Unknown.pipe(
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
                                        Schema.decodeTo(Schema.Array(ValueMapSchema)),
                                      ),
                                    ),
                                  }).annotate({ description: 'for a table' }),
                                ),
                              ),
                            ),
                          ),
                          tags: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          targets: Schema.optionalKey(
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
                                    alias: Schema.optionalKey(Schema.String),
                                    aliasBy: Schema.optionalKey(Schema.String),
                                    alignOptions: Schema.optionalKey(
                                      Schema.Unknown.pipe(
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
                                            Schema.Struct({
                                              expanded: Schema.optionalKey(
                                                Schema.String.check(
                                                  Schema.isPattern(
                                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                  ),
                                                ).pipe(
                                                  Schema.decodeTo(
                                                    Schema.Boolean,
                                                    SchemaTransformation.transform({
                                                      decode: (input) =>
                                                        /^(?:true|1|yes|on|y|enabled)$/i.test(
                                                          input,
                                                        ),
                                                      encode: (output) =>
                                                        output ? 'true' : 'false',
                                                    }),
                                                  ),
                                                ),
                                              ),
                                              label: Schema.optionalKey(Schema.String),
                                              options: Schema.optionalKey(
                                                Schema.Unknown.pipe(
                                                  Schema.decodeTo(
                                                    Schema.Unknown,
                                                    SchemaTransformation.transform<
                                                      unknown,
                                                      unknown
                                                    >({
                                                      decode: (input) =>
                                                        input === undefined || Array.isArray(input)
                                                          ? input
                                                          : [input],
                                                      encode: (output) => output,
                                                    }),
                                                  ),
                                                  Schema.decodeTo(
                                                    Schema.Array(
                                                      Schema.Struct({
                                                        label: Schema.optionalKey(Schema.String),
                                                        metricKinds: Schema.optionalKey(
                                                          Schema.Unknown.pipe(
                                                            Schema.decodeTo(
                                                              Schema.Unknown,
                                                              SchemaTransformation.transform<
                                                                unknown,
                                                                unknown
                                                              >({
                                                                decode: (input) =>
                                                                  input === undefined ||
                                                                  Array.isArray(input)
                                                                    ? input
                                                                    : [input],
                                                                encode: (output) => output,
                                                              }),
                                                            ),
                                                            Schema.decodeTo(
                                                              Schema.Array(Schema.String),
                                                            ),
                                                          ),
                                                        ),
                                                        text: Schema.optionalKey(Schema.String),
                                                        value: Schema.optionalKey(Schema.String),
                                                        valueTypes: Schema.optionalKey(
                                                          Schema.Unknown.pipe(
                                                            Schema.decodeTo(
                                                              Schema.Unknown,
                                                              SchemaTransformation.transform<
                                                                unknown,
                                                                unknown
                                                              >({
                                                                decode: (input) =>
                                                                  input === undefined ||
                                                                  Array.isArray(input)
                                                                    ? input
                                                                    : [input],
                                                                encode: (output) => output,
                                                              }),
                                                            ),
                                                            Schema.decodeTo(
                                                              Schema.Array(Schema.String),
                                                            ),
                                                          ),
                                                        ),
                                                      }).annotate({
                                                        description:
                                                          'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                                      }),
                                                    ),
                                                  ),
                                                ),
                                              ),
                                            }).annotate({
                                              description:
                                                'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                    alignmentPeriod: Schema.optionalKey(Schema.String),
                                    bucketAggs: Schema.optionalKey(
                                      Schema.Unknown.pipe(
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
                                            Schema.Struct({
                                              field: Schema.optionalKey(Schema.String),
                                              id: Schema.optionalKey(Schema.String),
                                              settings: Schema.optionalKey(
                                                Schema.Struct({
                                                  interval: Schema.optionalKey(Schema.String),
                                                  min_doc_count: Schema.optionalKey(
                                                    Schema.Struct({}),
                                                  ),
                                                  order: Schema.optionalKey(Schema.String),
                                                  orderBy: Schema.optionalKey(Schema.String),
                                                  size: Schema.optionalKey(Schema.String),
                                                }),
                                              ),
                                              type: Schema.optionalKey(Schema.String),
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                    crossSeriesReducer: Schema.optionalKey(Schema.String),
                                    datasource: Schema.optionalKey(Schema.String),
                                    dimensions: Schema.optionalKey(
                                      Schema.Record(Schema.String, Schema.String),
                                    ),
                                    dsType: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For Elasticsearch' }),
                                    ),
                                    expr: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For Prometheus' }),
                                    ),
                                    filters: Schema.optionalKey(
                                      Schema.Unknown.pipe(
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
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    format: Schema.optionalKey(Schema.String),
                                    group: Schema.optionalKey(
                                      Schema.Unknown.pipe(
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
                                            Schema.Struct({
                                              params: Schema.optionalKey(
                                                Schema.Unknown.pipe(
                                                  Schema.decodeTo(
                                                    Schema.Unknown,
                                                    SchemaTransformation.transform<
                                                      unknown,
                                                      unknown
                                                    >({
                                                      decode: (input) =>
                                                        input === undefined || Array.isArray(input)
                                                          ? input
                                                          : [input],
                                                      encode: (output) => output,
                                                    }),
                                                  ),
                                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                                ),
                                              ),
                                              type: Schema.optionalKey(Schema.String),
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                    groupBys: Schema.optionalKey(
                                      Schema.Unknown.pipe(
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
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    hide: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    instant: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    interval: Schema.optionalKey(Schema.String),
                                    intervalFactor: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    legendFormat: Schema.optionalKey(Schema.String),
                                    measurement: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For InfluxDB' }),
                                    ),
                                    metricColumn: Schema.optionalKey(Schema.String),
                                    metricKind: Schema.optionalKey(Schema.String),
                                    metricName: Schema.optionalKey(Schema.String),
                                    metricType: Schema.optionalKey(Schema.String),
                                    metrics: Schema.optionalKey(
                                      Schema.Unknown.pipe(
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
                                            Schema.Struct({
                                              field: Schema.optionalKey(Schema.String),
                                              id: Schema.optionalKey(Schema.String),
                                              type: Schema.optionalKey(Schema.String),
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                    namespace: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For CloudWatch' }),
                                    ),
                                    perSeriesAligner: Schema.optionalKey(Schema.String),
                                    period: Schema.optionalKey(Schema.String),
                                    projectName: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                                      }),
                                    ),
                                    query: Schema.optionalKey(Schema.String),
                                    rawQuery: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                    rawSql: Schema.optionalKey(Schema.String),
                                    refId: Schema.optionalKey(Schema.String),
                                    region: Schema.optionalKey(Schema.String),
                                    select: Schema.optionalKey(
                                      Schema.Unknown.pipe(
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
                                            Schema.Unknown.pipe(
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
                                                  Schema.Struct({
                                                    params: Schema.optionalKey(
                                                      Schema.Unknown.pipe(
                                                        Schema.decodeTo(
                                                          Schema.Unknown,
                                                          SchemaTransformation.transform<
                                                            unknown,
                                                            unknown
                                                          >({
                                                            decode: (input) =>
                                                              input === undefined ||
                                                              Array.isArray(input)
                                                                ? input
                                                                : [input],
                                                            encode: (output) => output,
                                                          }),
                                                        ),
                                                        Schema.decodeTo(
                                                          Schema.Array(Schema.String),
                                                        ),
                                                      ),
                                                    ),
                                                    type: Schema.optionalKey(Schema.String),
                                                  }),
                                                ),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                    ),
                                    statistics: Schema.optionalKey(
                                      Schema.Unknown.pipe(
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
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                    step: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    table: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For PostgreSQL' }),
                                    ),
                                    target: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'For Graphite' }),
                                    ),
                                    timeColumn: Schema.optionalKey(Schema.String),
                                    timeField: Schema.optionalKey(Schema.String),
                                    valueType: Schema.optionalKey(Schema.String),
                                    where: Schema.optionalKey(
                                      Schema.Unknown.pipe(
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
                                            Schema.Struct({
                                              datatype: Schema.optionalKey(Schema.String),
                                              name: Schema.optionalKey(Schema.String),
                                              params: Schema.optionalKey(
                                                Schema.Unknown.pipe(
                                                  Schema.decodeTo(
                                                    Schema.Unknown,
                                                    SchemaTransformation.transform<
                                                      unknown,
                                                      unknown
                                                    >({
                                                      decode: (input) =>
                                                        input === undefined || Array.isArray(input)
                                                          ? input
                                                          : [input],
                                                      encode: (output) => output,
                                                    }),
                                                  ),
                                                  Schema.decodeTo(Schema.Array(Schema.String)),
                                                ),
                                              ),
                                              type: Schema.optionalKey(Schema.String),
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                  }).annotate({ description: 'for an any panel' }),
                                ),
                              ),
                            ),
                          ),
                          thresholds: Schema.optionalKey(Schema.String),
                          timeFrom: Schema.optionalKey(Schema.String),
                          timeShift: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                          tooltip: Schema.optionalKey(
                            Schema.Struct({
                              msResolution: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              shared: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              sort: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              value_type: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          tooltipDecimals: Schema.optionalKey(
                            Schema.BigIntFromString.check(
                              Schema.isBetweenBigInt({
                                minimum: -9223372036854775808n,
                                maximum: 9223372036854775807n,
                              }),
                            ),
                          ),
                          transform: Schema.optionalKey(Schema.String),
                          transparent: Schema.optionalKey(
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
                          type: Schema.optionalKey(Schema.String),
                          valueFontSize: Schema.optionalKey(Schema.String),
                          valueMaps: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(ValueMapSchema)),
                            ),
                          ),
                          valueName: Schema.optionalKey(Schema.String),
                          'x-axis': Schema.optionalKey(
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
                          xAxis: Schema.optionalKey(
                            Schema.Struct({
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }),
                          ),
                          xBucketNumber: Schema.optionalKey(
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
                          xBucketSize: Schema.optionalKey(Schema.String),
                          xaxis: Schema.optionalKey(
                            Schema.Struct({
                              decimals: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              format: Schema.optionalKey(Schema.String),
                              label: Schema.optionalKey(Schema.String),
                              logBase: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              max: Schema.optionalKey(
                                Schema.Struct({
                                  Valid: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  Value: Schema.optionalKey(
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
                                  ),
                                }),
                              ),
                              min: Schema.optionalKey(
                                Schema.Struct({
                                  Valid: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                    ).pipe(
                                      Schema.decodeTo(
                                        Schema.Boolean,
                                        SchemaTransformation.transform({
                                          decode: (input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          encode: (output) => (output ? 'true' : 'false'),
                                        }),
                                      ),
                                    ),
                                  ),
                                  Value: Schema.optionalKey(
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
                                  ),
                                }),
                              ),
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }).annotate({ description: 'for a graph panel' }),
                          ),
                          'y-axis': Schema.optionalKey(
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
                          yAxis: Schema.optionalKey(
                            Schema.Struct({
                              decimals: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              format: Schema.optionalKey(Schema.String),
                              logBase: Schema.optionalKey(
                                Schema.BigIntFromString.check(
                                  Schema.isBetweenBigInt({
                                    minimum: -9223372036854775808n,
                                    maximum: 9223372036854775807n,
                                  }),
                                ),
                              ),
                              max: Schema.optionalKey(Schema.String),
                              min: Schema.optionalKey(Schema.String),
                              show: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                              splitFactor: Schema.optionalKey(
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
                            }),
                          ),
                          yBucketBound: Schema.optionalKey(Schema.String),
                          yBucketNumber: Schema.optionalKey(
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
                          yBucketSize: Schema.optionalKey(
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
                          y_formats: Schema.optionalKey(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                          yaxes: Schema.optionalKey(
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
                                    decimals: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    format: Schema.optionalKey(Schema.String),
                                    label: Schema.optionalKey(Schema.String),
                                    logBase: Schema.optionalKey(
                                      Schema.BigIntFromString.check(
                                        Schema.isBetweenBigInt({
                                          minimum: -9223372036854775808n,
                                          maximum: 9223372036854775807n,
                                        }),
                                      ),
                                    ),
                                    max: Schema.optionalKey(
                                      Schema.Struct({
                                        Valid: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        Value: Schema.optionalKey(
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
                                        ),
                                      }),
                                    ),
                                    min: Schema.optionalKey(
                                      Schema.Struct({
                                        Valid: Schema.optionalKey(
                                          Schema.String.check(
                                            Schema.isPattern(
                                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                            ),
                                          ).pipe(
                                            Schema.decodeTo(
                                              Schema.Boolean,
                                              SchemaTransformation.transform({
                                                decode: (input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                encode: (output) => (output ? 'true' : 'false'),
                                              }),
                                            ),
                                          ),
                                        ),
                                        Value: Schema.optionalKey(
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
                                        ),
                                      }),
                                    ),
                                    show: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                      ).pipe(
                                        Schema.decodeTo(
                                          Schema.Boolean,
                                          SchemaTransformation.transform({
                                            decode: (input) =>
                                              /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                            encode: (output) => (output ? 'true' : 'false'),
                                          }),
                                        ),
                                      ),
                                    ),
                                  }).annotate({ description: 'for a graph panel' }),
                                ),
                              ),
                            ),
                          ),
                        }),
                      ),
                    ),
                  ),
                ),
                templateVars: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ),
                ),
              }).annotate({
                description:
                  'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
              }),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/telemetry/metrics/config', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/telemetry/metrics/config',
    sValidator('json', Schema.toStandardSchemaV1(Schema.String)),
    sValidator('form', Schema.toStandardSchemaV1(Schema.String)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/telemetry/metrics/config', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/telemetry/metrics/grafana/boards',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dashboardSearch: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/telemetry/metrics/grafana/boards', (c) => { throw new Error('Not implemented') })
  .get('/api/telemetry/metrics/grafana/config', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/telemetry/metrics/grafana/config',
    sValidator('json', Schema.toStandardSchemaV1(GrafanaConfigParamsSchema)),
    sValidator('form', Schema.toStandardSchemaV1(GrafanaConfigParamsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/telemetry/metrics/grafana/config', (c) => { throw new Error('Not implemented') })
  .get('/api/telemetry/metrics/grafana/ping', (c) => { throw new Error('Not implemented') })
  .get('/api/telemetry/metrics/grafana/query', (c) => { throw new Error('Not implemented') })
  .get('/api/telemetry/metrics/grafana/scan', (c) => { throw new Error('Not implemented') })
  .get('/api/telemetry/metrics/ping', (c) => { throw new Error('Not implemented') })
  .get('/api/telemetry/metrics/query', (c) => { throw new Error('Not implemented') })
  .get('/api/telemetry/metrics/static-board', (c) => { throw new Error('Not implemented') })
  .get('/api/user/login', (c) => { throw new Error('Not implemented') })
  .get('/api/user/logout', (c) => { throw new Error('Not implemented') })
  .get('/api/user/performance/profiles', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/user/performance/profiles',
    sValidator('json', Schema.toStandardSchemaV1(PerformanceProfileParametersSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          concurrent_request: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'number of concurrent requests' }),
          ),
          duration: Schema.optionalKey(
            Schema.String.annotate({ description: 'duration of tests e.g. 30s' }),
          ),
          endpoints: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'array of urls of performance results' }),
          ),
          load_generators: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ).annotate({ description: 'array of load generators' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'name of performance profile' }),
          ),
          qps: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ description: 'qps in integer' }),
          ),
          service_mesh: Schema.optionalKey(
            Schema.String.annotate({ description: 'service mesh for performance tests' }),
          ),
        }).annotate({
          description:
            'PerformanceProfileParameters structs contains parameters to save a performance profile',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/performance/profiles/results', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/performance/profiles/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/performance/profiles/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/performance/profiles/:id/results',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/performance/profiles/:id/run',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/prefs', (c) => { throw new Error('Not implemented') })
  .post('/api/user/prefs', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/prefs/perf',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/prefs/perf',
    sValidator('json', Schema.toStandardSchemaV1(PerformanceTestConfigSchema)),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clients: Schema.optionalKey(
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
                    body: Schema.optionalKey(Schema.String),
                    connections: Schema.optionalKey(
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
                        .check(Schema.isInt32()),
                    ),
                    content_type: Schema.optionalKey(Schema.String),
                    cookies: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    endpoint_urls: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(Schema.String)),
                      ),
                    ),
                    headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    internal: Schema.optionalKey(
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
                    load_generator: Schema.optionalKey(Schema.String),
                    protocol: Schema.optionalKey(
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
                        .check(Schema.isInt32()),
                    ),
                    rps: Schema.optionalKey(
                      Schema.BigIntFromString.check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            ).annotate({ description: 'Single or distributed load generators' }),
          ),
          duration: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Length of time the endpoint will be under load',
            }),
          ),
          id: Schema.optionalKey(Schema.String),
          labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          name: Schema.optionalKey(Schema.String),
          smp_version: Schema.optionalKey(Schema.String.annotate({ description: 'Spec version' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/prefs/perf',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/schedules', (c) => { throw new Error('Not implemented') })
  .post('/api/user/schedules', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/schedules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/schedules/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/token', (c) => { throw new Error('Not implemented') })
  .post('/api/user/token', (c) => { throw new Error('Not implemented') })
