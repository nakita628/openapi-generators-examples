import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('form', v.partial(v.object({ 'Upload Yaml/Yml File': v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/application/deploy', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/application/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/application/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/filter', (c) => { throw new Error('Not implemented') })
  .post('/api/filter', (c) => { throw new Error('Not implemented') })
  .get('/api/filter/file/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/filter/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/filter/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/oam/:type', sValidator('param', v.object({ type: v.string() })), (c) => { throw new Error('Not implemented') })
  .post('/api/oam/:type', sValidator('param', v.object({ type: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/api/pattern', (c) => { throw new Error('Not implemented') })
  .post('/api/pattern', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pattern/deploy',
    sValidator('form', v.partial(v.object({ 'Upload Yaml/Yml File': v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/pattern/deploy', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/pattern/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pattern/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/perf/profile',
    sValidator('json', PerformanceTestConfigSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          clients: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    body: v.string(),
                    connections: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    content_type: v.string(),
                    cookies: v.record(v.string(), v.string()),
                    endpoint_urls: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    headers: v.record(v.string(), v.string()),
                    internal: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    load_generator: v.string(),
                    protocol: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    rps: v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                  }),
                ),
              ),
            ),
            v.description('Single or distributed load generators'),
          ),
          duration: v.pipe(
            v.string(),
            v.description('Length of time the endpoint will be under load'),
          ),
          id: v.string(),
          labels: v.record(v.string(), v.string()),
          name: v.string(),
          smp_version: v.pipe(v.string(), v.description('Spec version')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/perf/profile/result', (c) => { throw new Error('Not implemented') })
  .get('/api/perf/profile/result/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/provider',
    sValidator('query', v.partial(v.object({ provider: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/provider/capabilities', (c) => { throw new Error('Not implemented') })
  .get('/api/provider/extension', (c) => { throw new Error('Not implemented') })
  .get('/api/providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/system/adapter/manage',
    sValidator('json', v.string()),
    sValidator('form', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/system/adapter/manage',
    sValidator('query', v.partial(v.object({ adapter: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/adapter/operation',
    sValidator(
      'query',
      v.partial(
        v.object({
          adapter: v.string(),
          query: v.string(),
          customBody: v.string(),
          namespace: v.string(),
          deleteOp: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/system/adapters',
    sValidator('query', v.partial(v.object({ adapter: v.string() }))),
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
    sValidator('json', v.array(SelectedGrafanaConfigSchema)),
    sValidator(
      'form',
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.partial(
              v.object({
                board: v.pipe(
                  v.partial(
                    v.object({
                      org_id: v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(0n),
                        v.maxValue(18446744073709551615n),
                      ),
                      panels: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.partial(
                            v.object({
                              alert: v.partial(
                                v.object({
                                  alertRuleTags: v.record(v.string(), v.string()),
                                  conditions: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.partial(
                                        v.object({
                                          evaluator: v.partial(
                                            v.object({
                                              params: v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                ),
                                                v.array(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                                    ),
                                                    v.metadata({ type: 'number' }),
                                                    v.transform((input) => Number(input)),
                                                    v.number(),
                                                    v.finite(),
                                                  ),
                                                ),
                                              ),
                                              type: v.string(),
                                            }),
                                          ),
                                          operator: AlertOperatorSchema,
                                          query: v.partial(
                                            v.object({
                                              params: v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                ),
                                                v.array(v.string()),
                                              ),
                                            }),
                                          ),
                                          reducer: v.partial(
                                            v.object({
                                              params: v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                ),
                                                v.array(v.string()),
                                              ),
                                              type: v.string(),
                                            }),
                                          ),
                                          type: v.string(),
                                        }),
                                      ),
                                    ),
                                  ),
                                  executionErrorState: v.string(),
                                  for: v.string(),
                                  frequency: v.string(),
                                  handler: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  message: v.string(),
                                  name: v.string(),
                                  noDataState: v.string(),
                                  notifications: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.pipe(
                                        v.partial(
                                          v.object({
                                            disableResolveMessage: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            frequency: v.string(),
                                            id: v.pipe(
                                              v.string(),
                                              v.regex(/^-?\d+$/),
                                              v.transform((input) => BigInt(input)),
                                              v.minValue(-9223372036854775808n),
                                              v.maxValue(9223372036854775807n),
                                            ),
                                            isDefault: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            name: v.string(),
                                            sendReminder: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            settings: v.object({}),
                                            type: v.string(),
                                            uid: v.string(),
                                          }),
                                        ),
                                        v.description(
                                          'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                                        ),
                                      ),
                                    ),
                                  ),
                                }),
                              ),
                              aliasColors: v.object({}),
                              bars: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              cards: v.partial(
                                v.object({
                                  cardPadding: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  cardRound: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                }),
                              ),
                              collapsed: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              color: v.partial(
                                v.object({
                                  cardColor: v.string(),
                                  colorScale: v.string(),
                                  colorScheme: v.string(),
                                  exponent: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  max: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  min: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                  mode: v.string(),
                                }),
                              ),
                              colorBackground: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              colorValue: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              colors: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.string()),
                              ),
                              columns: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(ColumnSchema),
                              ),
                              content: v.string(),
                              dashLength: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(0n),
                                v.maxValue(18446744073709551615n),
                              ),
                              dashboardTags: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.string()),
                              ),
                              dashes: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              dataFormat: v.string(),
                              datasource: v.string(),
                              decimals: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              description: v.string(),
                              editable: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              error: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              fieldConfig: v.partial(
                                v.object({
                                  defaults: v.partial(
                                    v.object({
                                      threshold: v.partial(
                                        v.object({
                                          mode: v.string(),
                                          steps: v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(
                                              v.partial(
                                                v.object({ color: v.string(), value: v.string() }),
                                              ),
                                            ),
                                          ),
                                        }),
                                      ),
                                      unit: v.string(),
                                    }),
                                  ),
                                }),
                              ),
                              fill: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              folderId: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              format: v.string(),
                              gauge: v.pipe(
                                v.partial(
                                  v.object({
                                    maxValue: v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                      v.metadata({
                                        type: 'number',
                                        minimum: -3.4028234663852886e38,
                                        maximum: 3.4028234663852886e38,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.finite(),
                                      v.minValue(-3.4028234663852886e38),
                                      v.maxValue(3.4028234663852886e38),
                                    ),
                                    minValue: v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                      v.metadata({
                                        type: 'number',
                                        minimum: -3.4028234663852886e38,
                                        maximum: 3.4028234663852886e38,
                                      }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.finite(),
                                      v.minValue(-3.4028234663852886e38),
                                      v.maxValue(3.4028234663852886e38),
                                    ),
                                    show: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    thresholdLabels: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    thresholdMarkers: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('for a stat'),
                              ),
                              gridPos: v.partial(
                                v.object({
                                  h: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  w: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  x: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  y: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                }),
                              ),
                              headings: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              height: v.object({}),
                              hideTimeOverride: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              hideZeroBuckets: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              highlightCards: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              id: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(0n),
                                v.maxValue(18446744073709551615n),
                              ),
                              isNew: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              leftYAxisLabel: v.string(),
                              legend: v.pipe(
                                v.partial(
                                  v.object({
                                    alignAsTable: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    avg: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    current: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    hideEmpty: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    hideZero: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    max: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    min: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    rightSide: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    show: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    sideWidth: v.pipe(
                                      v.string(),
                                      v.regex(/^-?\d+$/),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(0n),
                                      v.maxValue(18446744073709551615n),
                                    ),
                                    total: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    values: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('for a graph panel'),
                              ),
                              limit: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              lines: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              linewidth: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(0n),
                                v.maxValue(18446744073709551615n),
                              ),
                              links: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.partial(
                                    v.object({
                                      asDropdown: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      dashUri: v.string(),
                                      dashboard: v.string(),
                                      icon: v.string(),
                                      includeVars: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      keepTime: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      params: v.string(),
                                      tags: v.pipe(
                                        v.unknown(),
                                        v.transform((input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        ),
                                        v.array(v.string()),
                                      ),
                                      targetBlank: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      title: v.string(),
                                      tooltip: v.string(),
                                      type: v.string(),
                                      url: v.string(),
                                    }),
                                  ),
                                ),
                              ),
                              mappingType: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(0n),
                                v.maxValue(18446744073709551615n),
                              ),
                              mappingTypes: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.partial(
                                    v.object({
                                      name: v.string(),
                                      value: v.pipe(
                                        v.string(),
                                        v.regex(/^-?\d+$/),
                                        v.transform((input) => BigInt(input)),
                                        v.minValue(-9223372036854775808n),
                                        v.maxValue(9223372036854775807n),
                                      ),
                                    }),
                                  ),
                                ),
                              ),
                              maxDataPoints: v.partial(
                                v.object({
                                  Valid: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  Value: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                }),
                              ),
                              minSpan: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              mode: v.string(),
                              nameFilter: v.string(),
                              nullPointMode: v.string(),
                              onlyAlertsOnDashboard: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              options: v.partial(
                                v.object({
                                  colorMode: v.string(),
                                  content: v.string(),
                                  displayMode: v.string(),
                                  graphMode: v.string(),
                                  justifyMode: v.string(),
                                  mode: v.string(),
                                  orientation: v.string(),
                                  reduceOptions: v.partial(
                                    v.object({
                                      calcs: v.pipe(
                                        v.unknown(),
                                        v.transform((input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        ),
                                        v.array(v.string()),
                                      ),
                                      fields: v.string(),
                                      values: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                    }),
                                  ),
                                  textMode: v.string(),
                                }),
                              ),
                              pageSize: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(0n),
                                v.maxValue(18446744073709551615n),
                              ),
                              panels: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(PanelSchema),
                              ),
                              percentage: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              pointradius: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              points: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              postfix: v.string(),
                              postfixFontSize: v.string(),
                              prefix: v.string(),
                              prefixFontSize: v.string(),
                              query: v.string(),
                              rangeMaps: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(RangeMapSchema),
                              ),
                              recent: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              renderer: v.string(),
                              repeat: v.string(),
                              repeatPanelId: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^-?\d+$/),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(0n),
                                  v.maxValue(18446744073709551615n),
                                ),
                                v.description(
                                  'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
                                ),
                              ),
                              reverseYBuckets: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              rightYAxisLabel: v.string(),
                              scopedVars: v.record(
                                v.string(),
                                v.partial(
                                  v.object({
                                    selected: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    text: v.string(),
                                    value: v.string(),
                                  }),
                                ),
                              ),
                              scroll: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              search: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              seriesOverrides: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        alias: v.string(),
                                        bars: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        color: v.string(),
                                        dashes: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        fill: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        fillBelowTo: v.string(),
                                        legend: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        lines: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        linewidth: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        nullPointMode: v.string(),
                                        stack: v.partial(
                                          v.object({
                                            Flag: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            Value: v.string(),
                                          }),
                                        ),
                                        transform: v.string(),
                                        yaxis: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        zindex: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                      }),
                                    ),
                                    v.description('for a graph panel'),
                                  ),
                                ),
                              ),
                              show: v.string(),
                              showHeader: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              sort: v.pipe(
                                v.partial(
                                  v.object({
                                    col: v.pipe(
                                      v.string(),
                                      v.regex(/^-?\d+$/),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    desc: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('for a graph panel'),
                              ),
                              sortOrder: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              spaceLength: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(0n),
                                v.maxValue(18446744073709551615n),
                              ),
                              span: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              sparkline: v.pipe(
                                v.partial(
                                  v.object({
                                    fillColor: v.string(),
                                    full: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    lineColor: v.string(),
                                    show: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                    ymax: v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                      v.metadata({ type: 'number' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.finite(),
                                    ),
                                    ymin: v.pipe(
                                      v.string(),
                                      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                      v.metadata({ type: 'number' }),
                                      v.transform((input) => Number(input)),
                                      v.number(),
                                      v.finite(),
                                    ),
                                  }),
                                ),
                                v.description('for a stat'),
                              ),
                              stack: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              starred: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              stateFilter: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.string()),
                              ),
                              steppedLine: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              styles: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        alias: v.string(),
                                        colorMode: v.string(),
                                        colors: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.string()),
                                        ),
                                        dateFormat: v.string(),
                                        decimals: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(0n),
                                          v.maxValue(18446744073709551615n),
                                        ),
                                        link: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        linkTargetBlank: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        linkTooltip: v.string(),
                                        linkUrl: v.string(),
                                        mappingType: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        pattern: v.string(),
                                        thresholds: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.string()),
                                        ),
                                        type: v.string(),
                                        unit: v.string(),
                                        valueMaps: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(ValueMapSchema),
                                        ),
                                      }),
                                    ),
                                    v.description('for a table'),
                                  ),
                                ),
                              ),
                              tags: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.string()),
                              ),
                              targets: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        alias: v.string(),
                                        aliasBy: v.string(),
                                        alignOptions: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.pipe(
                                              v.partial(
                                                v.object({
                                                  expanded: v.pipe(
                                                    v.string(),
                                                    v.regex(
                                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                    ),
                                                    v.transform((input) =>
                                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                    ),
                                                  ),
                                                  label: v.string(),
                                                  options: v.pipe(
                                                    v.unknown(),
                                                    v.transform((input) =>
                                                      input === undefined || Array.isArray(input)
                                                        ? input
                                                        : [input],
                                                    ),
                                                    v.array(
                                                      v.pipe(
                                                        v.partial(
                                                          v.object({
                                                            label: v.string(),
                                                            metricKinds: v.pipe(
                                                              v.unknown(),
                                                              v.transform((input) =>
                                                                input === undefined ||
                                                                Array.isArray(input)
                                                                  ? input
                                                                  : [input],
                                                              ),
                                                              v.array(v.string()),
                                                            ),
                                                            text: v.string(),
                                                            value: v.string(),
                                                            valueTypes: v.pipe(
                                                              v.unknown(),
                                                              v.transform((input) =>
                                                                input === undefined ||
                                                                Array.isArray(input)
                                                                  ? input
                                                                  : [input],
                                                              ),
                                                              v.array(v.string()),
                                                            ),
                                                          }),
                                                        ),
                                                        v.description(
                                                          'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                                        ),
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                              ),
                                              v.description(
                                                'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                                              ),
                                            ),
                                          ),
                                        ),
                                        alignmentPeriod: v.string(),
                                        bucketAggs: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.partial(
                                              v.object({
                                                field: v.string(),
                                                id: v.string(),
                                                settings: v.partial(
                                                  v.object({
                                                    interval: v.string(),
                                                    min_doc_count: v.object({}),
                                                    order: v.string(),
                                                    orderBy: v.string(),
                                                    size: v.string(),
                                                  }),
                                                ),
                                                type: v.string(),
                                              }),
                                            ),
                                          ),
                                        ),
                                        crossSeriesReducer: v.string(),
                                        datasource: v.string(),
                                        dimensions: v.record(v.string(), v.string()),
                                        dsType: v.pipe(
                                          v.string(),
                                          v.description('For Elasticsearch'),
                                        ),
                                        expr: v.pipe(v.string(), v.description('For Prometheus')),
                                        filters: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.string()),
                                        ),
                                        format: v.string(),
                                        group: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.partial(
                                              v.object({
                                                params: v.pipe(
                                                  v.unknown(),
                                                  v.transform((input) =>
                                                    input === undefined || Array.isArray(input)
                                                      ? input
                                                      : [input],
                                                  ),
                                                  v.array(v.string()),
                                                ),
                                                type: v.string(),
                                              }),
                                            ),
                                          ),
                                        ),
                                        groupBys: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.string()),
                                        ),
                                        hide: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        instant: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        interval: v.string(),
                                        intervalFactor: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        legendFormat: v.string(),
                                        measurement: v.pipe(
                                          v.string(),
                                          v.description('For InfluxDB'),
                                        ),
                                        metricColumn: v.string(),
                                        metricKind: v.string(),
                                        metricName: v.string(),
                                        metricType: v.string(),
                                        metrics: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.partial(
                                              v.object({
                                                field: v.string(),
                                                id: v.string(),
                                                type: v.string(),
                                              }),
                                            ),
                                          ),
                                        ),
                                        namespace: v.pipe(
                                          v.string(),
                                          v.description('For CloudWatch'),
                                        ),
                                        perSeriesAligner: v.string(),
                                        period: v.string(),
                                        projectName: v.pipe(
                                          v.string(),
                                          v.description(
                                            'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                                          ),
                                        ),
                                        query: v.string(),
                                        rawQuery: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        rawSql: v.string(),
                                        refId: v.string(),
                                        region: v.string(),
                                        select: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.pipe(
                                              v.unknown(),
                                              v.transform((input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              ),
                                              v.array(
                                                v.partial(
                                                  v.object({
                                                    params: v.pipe(
                                                      v.unknown(),
                                                      v.transform((input) =>
                                                        input === undefined || Array.isArray(input)
                                                          ? input
                                                          : [input],
                                                      ),
                                                      v.array(v.string()),
                                                    ),
                                                    type: v.string(),
                                                  }),
                                                ),
                                              ),
                                            ),
                                          ),
                                        ),
                                        statistics: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.string()),
                                        ),
                                        step: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        table: v.pipe(v.string(), v.description('For PostgreSQL')),
                                        target: v.pipe(v.string(), v.description('For Graphite')),
                                        timeColumn: v.string(),
                                        timeField: v.string(),
                                        valueType: v.string(),
                                        where: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.partial(
                                              v.object({
                                                datatype: v.string(),
                                                name: v.string(),
                                                params: v.pipe(
                                                  v.unknown(),
                                                  v.transform((input) =>
                                                    input === undefined || Array.isArray(input)
                                                      ? input
                                                      : [input],
                                                  ),
                                                  v.array(v.string()),
                                                ),
                                                type: v.string(),
                                              }),
                                            ),
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('for an any panel'),
                                  ),
                                ),
                              ),
                              thresholds: v.string(),
                              timeFrom: v.string(),
                              timeShift: v.string(),
                              title: v.string(),
                              tooltip: v.partial(
                                v.object({
                                  msResolution: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  shared: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  sort: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  value_type: v.string(),
                                }),
                              ),
                              tooltipDecimals: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              transform: v.string(),
                              transparent: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              type: v.string(),
                              valueFontSize: v.string(),
                              valueMaps: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(ValueMapSchema),
                              ),
                              valueName: v.string(),
                              'x-axis': v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              xAxis: v.partial(
                                v.object({
                                  show: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                }),
                              ),
                              xBucketNumber: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                              xBucketSize: v.string(),
                              xaxis: v.pipe(
                                v.partial(
                                  v.object({
                                    decimals: v.pipe(
                                      v.string(),
                                      v.regex(/^-?\d+$/),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    format: v.string(),
                                    label: v.string(),
                                    logBase: v.pipe(
                                      v.string(),
                                      v.regex(/^-?\d+$/),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    max: v.partial(
                                      v.object({
                                        Valid: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        Value: v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                          v.metadata({ type: 'number' }),
                                          v.transform((input) => Number(input)),
                                          v.number(),
                                          v.finite(),
                                        ),
                                      }),
                                    ),
                                    min: v.partial(
                                      v.object({
                                        Valid: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        Value: v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                          v.metadata({ type: 'number' }),
                                          v.transform((input) => Number(input)),
                                          v.number(),
                                          v.finite(),
                                        ),
                                      }),
                                    ),
                                    show: v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                      ),
                                      v.transform((input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('for a graph panel'),
                              ),
                              'y-axis': v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              yAxis: v.partial(
                                v.object({
                                  decimals: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  format: v.string(),
                                  logBase: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  max: v.string(),
                                  min: v.string(),
                                  show: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  splitFactor: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                }),
                              ),
                              yBucketBound: v.string(),
                              yBucketNumber: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                              yBucketSize: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                              y_formats: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.string()),
                              ),
                              yaxes: v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        decimals: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        format: v.string(),
                                        label: v.string(),
                                        logBase: v.pipe(
                                          v.string(),
                                          v.regex(/^-?\d+$/),
                                          v.transform((input) => BigInt(input)),
                                          v.minValue(-9223372036854775808n),
                                          v.maxValue(9223372036854775807n),
                                        ),
                                        max: v.partial(
                                          v.object({
                                            Valid: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            Value: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                              ),
                                              v.metadata({ type: 'number' }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.finite(),
                                            ),
                                          }),
                                        ),
                                        min: v.partial(
                                          v.object({
                                            Valid: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            Value: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                              ),
                                              v.metadata({ type: 'number' }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.finite(),
                                            ),
                                          }),
                                        ),
                                        show: v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('for a graph panel'),
                                  ),
                                ),
                              ),
                            }),
                          ),
                        ),
                      ),
                      slug: v.string(),
                      template_vars: v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(
                          v.pipe(
                            v.partial(
                              v.object({
                                datasource: v.pipe(
                                  v.partial(
                                    v.object({
                                      id: v.pipe(
                                        v.string(),
                                        v.regex(/^-?\d+$/),
                                        v.transform((input) => BigInt(input)),
                                        v.minValue(0n),
                                        v.maxValue(18446744073709551615n),
                                      ),
                                      name: v.string(),
                                    }),
                                  ),
                                  v.description(
                                    'GrafanaDataSource represents a Grafana datasource like Prometheus',
                                  ),
                                ),
                                hide: v.pipe(
                                  v.string(),
                                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                                  v.metadata({ type: 'integer' }),
                                  v.transform((input) => Number(input)),
                                  v.number(),
                                  v.safeInteger(),
                                ),
                                name: v.string(),
                                query: v.string(),
                                value: v.object({}),
                              }),
                            ),
                            v.description(
                              'GrafanaTemplateVars represents template variables in a bboard',
                            ),
                          ),
                        ),
                      ),
                      title: v.string(),
                      uid: v.string(),
                      uri: v.string(),
                    }),
                  ),
                  v.description('GrafanaBoard represents a Grafana board'),
                ),
                panels: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.partial(
                      v.object({
                        alert: v.partial(
                          v.object({
                            alertRuleTags: v.record(v.string(), v.string()),
                            conditions: v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.partial(
                                  v.object({
                                    evaluator: v.partial(
                                      v.object({
                                        params: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/,
                                              ),
                                              v.metadata({ type: 'number' }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.finite(),
                                            ),
                                          ),
                                        ),
                                        type: v.string(),
                                      }),
                                    ),
                                    operator: AlertOperatorSchema,
                                    query: v.partial(
                                      v.object({
                                        params: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.string()),
                                        ),
                                      }),
                                    ),
                                    reducer: v.partial(
                                      v.object({
                                        params: v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(v.string()),
                                        ),
                                        type: v.string(),
                                      }),
                                    ),
                                    type: v.string(),
                                  }),
                                ),
                              ),
                            ),
                            executionErrorState: v.string(),
                            for: v.string(),
                            frequency: v.string(),
                            handler: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            message: v.string(),
                            name: v.string(),
                            noDataState: v.string(),
                            notifications: v.pipe(
                              v.unknown(),
                              v.transform((input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              ),
                              v.array(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      disableResolveMessage: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      frequency: v.string(),
                                      id: v.pipe(
                                        v.string(),
                                        v.regex(/^-?\d+$/),
                                        v.transform((input) => BigInt(input)),
                                        v.minValue(-9223372036854775808n),
                                        v.maxValue(9223372036854775807n),
                                      ),
                                      isDefault: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      name: v.string(),
                                      sendReminder: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      settings: v.object({}),
                                      type: v.string(),
                                      uid: v.string(),
                                    }),
                                  ),
                                  v.description(
                                    'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                                  ),
                                ),
                              ),
                            ),
                          }),
                        ),
                        aliasColors: v.object({}),
                        bars: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        cards: v.partial(
                          v.object({
                            cardPadding: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                            cardRound: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          }),
                        ),
                        collapsed: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        color: v.partial(
                          v.object({
                            cardColor: v.string(),
                            colorScale: v.string(),
                            colorScheme: v.string(),
                            exponent: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                            max: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                            min: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                            mode: v.string(),
                          }),
                        ),
                        colorBackground: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        colorValue: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        colors: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        columns: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(ColumnSchema),
                        ),
                        content: v.string(),
                        dashLength: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(0n),
                          v.maxValue(18446744073709551615n),
                        ),
                        dashboardTags: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        dashes: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        dataFormat: v.string(),
                        datasource: v.string(),
                        decimals: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        description: v.string(),
                        editable: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        error: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        fieldConfig: v.partial(
                          v.object({
                            defaults: v.partial(
                              v.object({
                                threshold: v.partial(
                                  v.object({
                                    mode: v.string(),
                                    steps: v.pipe(
                                      v.unknown(),
                                      v.transform((input) =>
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
                                      ),
                                      v.array(
                                        v.partial(
                                          v.object({ color: v.string(), value: v.string() }),
                                        ),
                                      ),
                                    ),
                                  }),
                                ),
                                unit: v.string(),
                              }),
                            ),
                          }),
                        ),
                        fill: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        folderId: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        format: v.string(),
                        gauge: v.pipe(
                          v.partial(
                            v.object({
                              maxValue: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              minValue: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({
                                  type: 'number',
                                  minimum: -3.4028234663852886e38,
                                  maximum: 3.4028234663852886e38,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              show: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              thresholdLabels: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              thresholdMarkers: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            }),
                          ),
                          v.description('for a stat'),
                        ),
                        gridPos: v.partial(
                          v.object({
                            h: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            w: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            x: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            y: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                          }),
                        ),
                        headings: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        height: v.object({}),
                        hideTimeOverride: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        hideZeroBuckets: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        highlightCards: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        id: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(0n),
                          v.maxValue(18446744073709551615n),
                        ),
                        isNew: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        leftYAxisLabel: v.string(),
                        legend: v.pipe(
                          v.partial(
                            v.object({
                              alignAsTable: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              avg: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              current: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              hideEmpty: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              hideZero: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              max: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              min: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              rightSide: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              show: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              sideWidth: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(0n),
                                v.maxValue(18446744073709551615n),
                              ),
                              total: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              values: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            }),
                          ),
                          v.description('for a graph panel'),
                        ),
                        limit: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        lines: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        linewidth: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(0n),
                          v.maxValue(18446744073709551615n),
                        ),
                        links: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.partial(
                              v.object({
                                asDropdown: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                dashUri: v.string(),
                                dashboard: v.string(),
                                icon: v.string(),
                                includeVars: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                keepTime: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                params: v.string(),
                                tags: v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(v.string()),
                                ),
                                targetBlank: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                                title: v.string(),
                                tooltip: v.string(),
                                type: v.string(),
                                url: v.string(),
                              }),
                            ),
                          ),
                        ),
                        mappingType: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(0n),
                          v.maxValue(18446744073709551615n),
                        ),
                        mappingTypes: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.partial(
                              v.object({
                                name: v.string(),
                                value: v.pipe(
                                  v.string(),
                                  v.regex(/^-?\d+$/),
                                  v.transform((input) => BigInt(input)),
                                  v.minValue(-9223372036854775808n),
                                  v.maxValue(9223372036854775807n),
                                ),
                              }),
                            ),
                          ),
                        ),
                        maxDataPoints: v.partial(
                          v.object({
                            Valid: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            Value: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                          }),
                        ),
                        minSpan: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        mode: v.string(),
                        nameFilter: v.string(),
                        nullPointMode: v.string(),
                        onlyAlertsOnDashboard: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        options: v.partial(
                          v.object({
                            colorMode: v.string(),
                            content: v.string(),
                            displayMode: v.string(),
                            graphMode: v.string(),
                            justifyMode: v.string(),
                            mode: v.string(),
                            orientation: v.string(),
                            reduceOptions: v.partial(
                              v.object({
                                calcs: v.pipe(
                                  v.unknown(),
                                  v.transform((input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  ),
                                  v.array(v.string()),
                                ),
                                fields: v.string(),
                                values: v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                  v.transform((input) =>
                                    /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                  ),
                                ),
                              }),
                            ),
                            textMode: v.string(),
                          }),
                        ),
                        pageSize: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(0n),
                          v.maxValue(18446744073709551615n),
                        ),
                        panels: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(PanelSchema),
                        ),
                        percentage: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        pointradius: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        points: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        postfix: v.string(),
                        postfixFontSize: v.string(),
                        prefix: v.string(),
                        prefixFontSize: v.string(),
                        query: v.string(),
                        rangeMaps: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(RangeMapSchema),
                        ),
                        recent: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        renderer: v.string(),
                        repeat: v.string(),
                        repeatPanelId: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?\d+$/),
                            v.transform((input) => BigInt(input)),
                            v.minValue(0n),
                            v.maxValue(18446744073709551615n),
                          ),
                          v.description(
                            'RepeatIteration *int64   `json:"repeatIteration,omitempty"`',
                          ),
                        ),
                        reverseYBuckets: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        rightYAxisLabel: v.string(),
                        scopedVars: v.record(
                          v.string(),
                          v.partial(
                            v.object({
                              selected: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              text: v.string(),
                              value: v.string(),
                            }),
                          ),
                        ),
                        scroll: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        search: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        seriesOverrides: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  alias: v.string(),
                                  bars: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  color: v.string(),
                                  dashes: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  fill: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  fillBelowTo: v.string(),
                                  legend: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  lines: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  linewidth: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  nullPointMode: v.string(),
                                  stack: v.partial(
                                    v.object({
                                      Flag: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      Value: v.string(),
                                    }),
                                  ),
                                  transform: v.string(),
                                  yaxis: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  zindex: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                }),
                              ),
                              v.description('for a graph panel'),
                            ),
                          ),
                        ),
                        show: v.string(),
                        showHeader: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        sort: v.pipe(
                          v.partial(
                            v.object({
                              col: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              desc: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            }),
                          ),
                          v.description('for a graph panel'),
                        ),
                        sortOrder: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        spaceLength: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(0n),
                          v.maxValue(18446744073709551615n),
                        ),
                        span: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({
                            type: 'number',
                            minimum: -3.4028234663852886e38,
                            maximum: 3.4028234663852886e38,
                          }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        sparkline: v.pipe(
                          v.partial(
                            v.object({
                              fillColor: v.string(),
                              full: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              lineColor: v.string(),
                              show: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              ymax: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                              ymin: v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                v.metadata({ type: 'number' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.finite(),
                              ),
                            }),
                          ),
                          v.description('for a stat'),
                        ),
                        stack: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        starred: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        stateFilter: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        steppedLine: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        styles: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  alias: v.string(),
                                  colorMode: v.string(),
                                  colors: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(v.string()),
                                  ),
                                  dateFormat: v.string(),
                                  decimals: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(0n),
                                    v.maxValue(18446744073709551615n),
                                  ),
                                  link: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  linkTargetBlank: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  linkTooltip: v.string(),
                                  linkUrl: v.string(),
                                  mappingType: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  pattern: v.string(),
                                  thresholds: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(v.string()),
                                  ),
                                  type: v.string(),
                                  unit: v.string(),
                                  valueMaps: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(ValueMapSchema),
                                  ),
                                }),
                              ),
                              v.description('for a table'),
                            ),
                          ),
                        ),
                        tags: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        targets: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  alias: v.string(),
                                  aliasBy: v.string(),
                                  alignOptions: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.pipe(
                                        v.partial(
                                          v.object({
                                            expanded: v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                              ),
                                              v.transform((input) =>
                                                /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                              ),
                                            ),
                                            label: v.string(),
                                            options: v.pipe(
                                              v.unknown(),
                                              v.transform((input) =>
                                                input === undefined || Array.isArray(input)
                                                  ? input
                                                  : [input],
                                              ),
                                              v.array(
                                                v.pipe(
                                                  v.partial(
                                                    v.object({
                                                      label: v.string(),
                                                      metricKinds: v.pipe(
                                                        v.unknown(),
                                                        v.transform((input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        ),
                                                        v.array(v.string()),
                                                      ),
                                                      text: v.string(),
                                                      value: v.string(),
                                                      valueTypes: v.pipe(
                                                        v.unknown(),
                                                        v.transform((input) =>
                                                          input === undefined ||
                                                          Array.isArray(input)
                                                            ? input
                                                            : [input],
                                                        ),
                                                        v.array(v.string()),
                                                      ),
                                                    }),
                                                  ),
                                                  v.description(
                                                    'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                                  ),
                                                ),
                                              ),
                                            ),
                                          }),
                                        ),
                                        v.description(
                                          'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                                        ),
                                      ),
                                    ),
                                  ),
                                  alignmentPeriod: v.string(),
                                  bucketAggs: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.partial(
                                        v.object({
                                          field: v.string(),
                                          id: v.string(),
                                          settings: v.partial(
                                            v.object({
                                              interval: v.string(),
                                              min_doc_count: v.object({}),
                                              order: v.string(),
                                              orderBy: v.string(),
                                              size: v.string(),
                                            }),
                                          ),
                                          type: v.string(),
                                        }),
                                      ),
                                    ),
                                  ),
                                  crossSeriesReducer: v.string(),
                                  datasource: v.string(),
                                  dimensions: v.record(v.string(), v.string()),
                                  dsType: v.pipe(v.string(), v.description('For Elasticsearch')),
                                  expr: v.pipe(v.string(), v.description('For Prometheus')),
                                  filters: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(v.string()),
                                  ),
                                  format: v.string(),
                                  group: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.partial(
                                        v.object({
                                          params: v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(v.string()),
                                          ),
                                          type: v.string(),
                                        }),
                                      ),
                                    ),
                                  ),
                                  groupBys: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(v.string()),
                                  ),
                                  hide: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  instant: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  interval: v.string(),
                                  intervalFactor: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  legendFormat: v.string(),
                                  measurement: v.pipe(v.string(), v.description('For InfluxDB')),
                                  metricColumn: v.string(),
                                  metricKind: v.string(),
                                  metricName: v.string(),
                                  metricType: v.string(),
                                  metrics: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.partial(
                                        v.object({
                                          field: v.string(),
                                          id: v.string(),
                                          type: v.string(),
                                        }),
                                      ),
                                    ),
                                  ),
                                  namespace: v.pipe(v.string(), v.description('For CloudWatch')),
                                  perSeriesAligner: v.string(),
                                  period: v.string(),
                                  projectName: v.pipe(
                                    v.string(),
                                    v.description(
                                      'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                                    ),
                                  ),
                                  query: v.string(),
                                  rawQuery: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  rawSql: v.string(),
                                  refId: v.string(),
                                  region: v.string(),
                                  select: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.pipe(
                                        v.unknown(),
                                        v.transform((input) =>
                                          input === undefined || Array.isArray(input)
                                            ? input
                                            : [input],
                                        ),
                                        v.array(
                                          v.partial(
                                            v.object({
                                              params: v.pipe(
                                                v.unknown(),
                                                v.transform((input) =>
                                                  input === undefined || Array.isArray(input)
                                                    ? input
                                                    : [input],
                                                ),
                                                v.array(v.string()),
                                              ),
                                              type: v.string(),
                                            }),
                                          ),
                                        ),
                                      ),
                                    ),
                                  ),
                                  statistics: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(v.string()),
                                  ),
                                  step: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  table: v.pipe(v.string(), v.description('For PostgreSQL')),
                                  target: v.pipe(v.string(), v.description('For Graphite')),
                                  timeColumn: v.string(),
                                  timeField: v.string(),
                                  valueType: v.string(),
                                  where: v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(
                                      v.partial(
                                        v.object({
                                          datatype: v.string(),
                                          name: v.string(),
                                          params: v.pipe(
                                            v.unknown(),
                                            v.transform((input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            ),
                                            v.array(v.string()),
                                          ),
                                          type: v.string(),
                                        }),
                                      ),
                                    ),
                                  ),
                                }),
                              ),
                              v.description('for an any panel'),
                            ),
                          ),
                        ),
                        thresholds: v.string(),
                        timeFrom: v.string(),
                        timeShift: v.string(),
                        title: v.string(),
                        tooltip: v.partial(
                          v.object({
                            msResolution: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            shared: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            sort: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            value_type: v.string(),
                          }),
                        ),
                        tooltipDecimals: v.pipe(
                          v.string(),
                          v.regex(/^-?\d+$/),
                          v.transform((input) => BigInt(input)),
                          v.minValue(-9223372036854775808n),
                          v.maxValue(9223372036854775807n),
                        ),
                        transform: v.string(),
                        transparent: v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        type: v.string(),
                        valueFontSize: v.string(),
                        valueMaps: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(ValueMapSchema),
                        ),
                        valueName: v.string(),
                        'x-axis': v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        xAxis: v.partial(
                          v.object({
                            show: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                          }),
                        ),
                        xBucketNumber: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        xBucketSize: v.string(),
                        xaxis: v.pipe(
                          v.partial(
                            v.object({
                              decimals: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              format: v.string(),
                              label: v.string(),
                              logBase: v.pipe(
                                v.string(),
                                v.regex(/^-?\d+$/),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              max: v.partial(
                                v.object({
                                  Valid: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  Value: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                }),
                              ),
                              min: v.partial(
                                v.object({
                                  Valid: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                  Value: v.pipe(
                                    v.string(),
                                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                    v.metadata({ type: 'number' }),
                                    v.transform((input) => Number(input)),
                                    v.number(),
                                    v.finite(),
                                  ),
                                }),
                              ),
                              show: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            }),
                          ),
                          v.description('for a graph panel'),
                        ),
                        'y-axis': v.pipe(
                          v.string(),
                          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                        ),
                        yAxis: v.partial(
                          v.object({
                            decimals: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            format: v.string(),
                            logBase: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            max: v.string(),
                            min: v.string(),
                            show: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            splitFactor: v.pipe(
                              v.string(),
                              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                              v.metadata({ type: 'number' }),
                              v.transform((input) => Number(input)),
                              v.number(),
                              v.finite(),
                            ),
                          }),
                        ),
                        yBucketBound: v.string(),
                        yBucketNumber: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        yBucketSize: v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        y_formats: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.string()),
                        ),
                        yaxes: v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(
                            v.pipe(
                              v.partial(
                                v.object({
                                  decimals: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  format: v.string(),
                                  label: v.string(),
                                  logBase: v.pipe(
                                    v.string(),
                                    v.regex(/^-?\d+$/),
                                    v.transform((input) => BigInt(input)),
                                    v.minValue(-9223372036854775808n),
                                    v.maxValue(9223372036854775807n),
                                  ),
                                  max: v.partial(
                                    v.object({
                                      Valid: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      Value: v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                        v.metadata({ type: 'number' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.finite(),
                                      ),
                                    }),
                                  ),
                                  min: v.partial(
                                    v.object({
                                      Valid: v.pipe(
                                        v.string(),
                                        v.regex(
                                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                        ),
                                        v.transform((input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                        ),
                                      ),
                                      Value: v.pipe(
                                        v.string(),
                                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                                        v.metadata({ type: 'number' }),
                                        v.transform((input) => Number(input)),
                                        v.number(),
                                        v.finite(),
                                      ),
                                    }),
                                  ),
                                  show: v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                    ),
                                    v.transform((input) =>
                                      /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    ),
                                  ),
                                }),
                              ),
                              v.description('for a graph panel'),
                            ),
                          ),
                        ),
                      }),
                    ),
                  ),
                ),
                templateVars: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              }),
            ),
            v.description(
              'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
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
    sValidator('json', v.string()),
    sValidator('form', v.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/telemetry/metrics/config', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/telemetry/metrics/grafana/boards',
    sValidator('query', v.partial(v.object({ dashboardSearch: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/telemetry/metrics/grafana/boards', (c) => { throw new Error('Not implemented') })
  .get('/api/telemetry/metrics/grafana/config', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/telemetry/metrics/grafana/config',
    sValidator('json', GrafanaConfigParamsSchema),
    sValidator('form', GrafanaConfigParamsSchema),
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
    sValidator('json', PerformanceProfileParametersSchema),
    sValidator(
      'form',
      v.pipe(
        v.partial(
          v.object({
            concurrent_request: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('number of concurrent requests'),
            ),
            duration: v.pipe(v.string(), v.description('duration of tests e.g. 30s')),
            endpoints: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('array of urls of performance results'),
            ),
            load_generators: v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('array of load generators'),
            ),
            name: v.pipe(v.string(), v.description('name of performance profile')),
            qps: v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('qps in integer'),
            ),
            service_mesh: v.pipe(v.string(), v.description('service mesh for performance tests')),
          }),
        ),
        v.description(
          'PerformanceProfileParameters structs contains parameters to save a performance profile',
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/performance/profiles/results', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/performance/profiles/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/performance/profiles/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/performance/profiles/:id/results',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/performance/profiles/:id/run',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/prefs', (c) => { throw new Error('Not implemented') })
  .post('/api/user/prefs', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/prefs/perf',
    sValidator(
      'query',
      v.partial(
        v.object({
          uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/user/prefs/perf',
    sValidator('json', PerformanceTestConfigSchema),
    sValidator(
      'form',
      v.partial(
        v.object({
          clients: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.partial(
                  v.object({
                    body: v.string(),
                    connections: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    content_type: v.string(),
                    cookies: v.record(v.string(), v.string()),
                    endpoint_urls: v.pipe(
                      v.unknown(),
                      v.transform((input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      ),
                      v.array(v.string()),
                    ),
                    headers: v.record(v.string(), v.string()),
                    internal: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    load_generator: v.string(),
                    protocol: v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                    rps: v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                  }),
                ),
              ),
            ),
            v.description('Single or distributed load generators'),
          ),
          duration: v.pipe(
            v.string(),
            v.description('Length of time the endpoint will be under load'),
          ),
          id: v.string(),
          labels: v.record(v.string(), v.string()),
          name: v.string(),
          smp_version: v.pipe(v.string(), v.description('Spec version')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/prefs/perf',
    sValidator(
      'query',
      v.partial(
        v.object({
          uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/schedules/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/token', (c) => { throw new Error('Not implemented') })
  .post('/api/user/token', (c) => { throw new Error('Not implemented') })
