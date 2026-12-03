import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('form', type({ 'Upload Yaml/Yml File?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/application/deploy', (c) => { throw new Error('Not implemented') })
  .get('/api/application/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/application/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/api/filter', (c) => { throw new Error('Not implemented') })
  .post('/api/filter', (c) => { throw new Error('Not implemented') })
  .get('/api/filter/file/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/filter/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/filter/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/api/oam/:type', sValidator('param', type({ type: 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/api/oam/:type', sValidator('param', type({ type: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/pattern', (c) => { throw new Error('Not implemented') })
  .post('/api/pattern', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/pattern/deploy',
    sValidator('form', type({ 'Upload Yaml/Yml File?': 'File' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/pattern/deploy', (c) => { throw new Error('Not implemented') })
  .get('/api/pattern/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/pattern/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/perf/profile',
    sValidator('json', PerformanceTestConfigSchema),
    sValidator(
      'form',
      type({
        'clients?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'body?': 'string',
                'connections?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'content_type?': 'string',
                'cookies?': type({ '[string]': 'string' }),
                'endpoint_urls?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                'headers?': type({ '[string]': 'string' }),
                'internal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'load_generator?': 'string',
                'protocol?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'rps?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              }),
            ).array(),
          )
          .describe('Single or distributed load generators'),
        'duration?': type('string').describe('Length of time the endpoint will be under load'),
        'id?': 'string',
        'labels?': type({ '[string]': 'string' }),
        'name?': 'string',
        'smp_version?': type('string').describe('Spec version'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/perf/profile/result', (c) => { throw new Error('Not implemented') })
  .get('/api/perf/profile/result/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/provider', sValidator('query', type({ 'provider?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/provider/capabilities', (c) => { throw new Error('Not implemented') })
  .get('/api/provider/extension', (c) => { throw new Error('Not implemented') })
  .get('/api/providers', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/system/adapter/manage',
    sValidator('json', type('string')),
    sValidator('form', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/system/adapter/manage',
    sValidator('query', type({ 'adapter?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/system/adapter/operation',
    sValidator(
      'query',
      type({
        'adapter?': 'string',
        'query?': 'string',
        'customBody?': 'string',
        'namespace?': 'string',
        'deleteOp?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/system/adapters', sValidator('query', type({ 'adapter?': 'string' })), (c) => { throw new Error('Not implemented') })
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
    sValidator('json', type(SelectedGrafanaConfigSchema).array()),
    sValidator(
      'form',
      type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type({
            'board?': type({
              'org_id?': type('string')
                .pipe((data, ctx) =>
                  /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                )
                .narrow(
                  (data, ctx) =>
                    (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                ),
              'panels?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'alert?': type({
                      'alertRuleTags?': type({ '[string]': 'string' }),
                      'conditions?': type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type({
                            'evaluator?': type({
                              'params?': type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(
                                  type('string').pipe((data, ctx) => {
                                    const value =
                                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                        ? Number(data)
                                        : Number.NaN
                                    return Number.isFinite(value) ? value : ctx.error('a number')
                                  }),
                                ).array(),
                              ),
                              'type?': 'string',
                            }),
                            'operator?': AlertOperatorSchema,
                            'query?': type({
                              'params?': type('unknown')
                                .pipe((data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                )
                                .to('string[]'),
                            }),
                            'reducer?': type({
                              'params?': type('unknown')
                                .pipe((data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                )
                                .to('string[]'),
                              'type?': 'string',
                            }),
                            'type?': 'string',
                          }),
                        ).array(),
                      ),
                      'executionErrorState?': 'string',
                      'for?': 'string',
                      'frequency?': 'string',
                      'handler?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'message?': 'string',
                      'name?': 'string',
                      'noDataState?': 'string',
                      'notifications?': type('unknown').pipe(
                        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                        type(
                          type({
                            'disableResolveMessage?': type(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                            'frequency?': 'string',
                            'id?': type('string')
                              .pipe((data, ctx) =>
                                /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                  ctx.mustBe('an int64'),
                              ),
                            'isDefault?': type(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                            'name?': 'string',
                            'sendReminder?': type(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                            'settings?': type({}),
                            'type?': 'string',
                            'uid?': 'string',
                          }).describe(
                            'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                          ),
                        ).array(),
                      ),
                    }),
                    'aliasColors?': type({}),
                    'bars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'cards?': type({
                      'cardPadding?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                      'cardRound?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    }),
                    'collapsed?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'color?': type({
                      'cardColor?': 'string',
                      'colorScale?': 'string',
                      'colorScheme?': 'string',
                      'exponent?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                      'max?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                      'min?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                      'mode?': 'string',
                    }),
                    'colorBackground?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'colorValue?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'colors?': type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]'),
                    'columns?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(ColumnSchema).array(),
                    ),
                    'content?': 'string',
                    'dashLength?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'dashboardTags?': type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]'),
                    'dashes?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'dataFormat?': 'string',
                    'datasource?': 'string',
                    'decimals?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'description?': 'string',
                    'editable?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'error?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'fieldConfig?': type({
                      'defaults?': type({
                        'threshold?': type({
                          'mode?': 'string',
                          'steps?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(type({ 'color?': 'string', 'value?': 'string' })).array(),
                          ),
                        }),
                        'unit?': 'string',
                      }),
                    }),
                    'fill?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'folderId?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'format?': 'string',
                    'gauge?': type({
                      'maxValue?': type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        })
                        .pipe(
                          type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                        ),
                      'minValue?': type('string')
                        .pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        })
                        .pipe(
                          type('number')
                            .atLeast(-3.4028234663852886e38)
                            .atMost(3.4028234663852886e38),
                        ),
                      'show?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'thresholdLabels?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'thresholdMarkers?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    }).describe('for a stat'),
                    'gridPos?': type({
                      'h?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'w?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'x?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'y?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                    'headings?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'height?': type({}),
                    'hideTimeOverride?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'hideZeroBuckets?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'highlightCards?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'id?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'isNew?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'leftYAxisLabel?': 'string',
                    'legend?': type({
                      'alignAsTable?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'avg?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                      'current?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'hideEmpty?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'hideZero?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'max?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                      'min?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                      ),
                      'rightSide?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'show?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'sideWidth?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                        ),
                      'total?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'values?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    }).describe('for a graph panel'),
                    'limit?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'lines?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'linewidth?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'links?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'asDropdown?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'dashUri?': 'string',
                          'dashboard?': 'string',
                          'icon?': 'string',
                          'includeVars?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'keepTime?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'params?': 'string',
                          'tags?': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                          'targetBlank?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'title?': 'string',
                          'tooltip?': 'string',
                          'type?': 'string',
                          'url?': 'string',
                        }),
                      ).array(),
                    ),
                    'mappingType?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'mappingTypes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'name?': 'string',
                          'value?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                        }),
                      ).array(),
                    ),
                    'maxDataPoints?': type({
                      'Valid?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'Value?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                    }),
                    'minSpan?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      ),
                    'mode?': 'string',
                    'nameFilter?': 'string',
                    'nullPointMode?': 'string',
                    'onlyAlertsOnDashboard?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'options?': type({
                      'colorMode?': 'string',
                      'content?': 'string',
                      'displayMode?': 'string',
                      'graphMode?': 'string',
                      'justifyMode?': 'string',
                      'mode?': 'string',
                      'orientation?': 'string',
                      'reduceOptions?': type({
                        'calcs?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'fields?': 'string',
                        'values?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      }),
                      'textMode?': 'string',
                    }),
                    'pageSize?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'panels?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(PanelSchema).array(),
                    ),
                    'percentage?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'pointradius?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      ),
                    'points?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'postfix?': 'string',
                    'postfixFontSize?': 'string',
                    'prefix?': 'string',
                    'prefixFontSize?': 'string',
                    'query?': 'string',
                    'rangeMaps?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(RangeMapSchema).array(),
                    ),
                    'recent?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'renderer?': 'string',
                    'repeat?': 'string',
                    'repeatPanelId?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      )
                      .describe('RepeatIteration *int64   `json:"repeatIteration,omitempty"`'),
                    'reverseYBuckets?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'rightYAxisLabel?': 'string',
                    'scopedVars?': type({
                      '[string]': type({
                        'selected?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'text?': 'string',
                        'value?': 'string',
                      }),
                    }),
                    'scroll?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'search?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'seriesOverrides?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'alias?': 'string',
                          'bars?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'color?': 'string',
                          'dashes?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'fill?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'fillBelowTo?': 'string',
                          'legend?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'lines?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'linewidth?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'nullPointMode?': 'string',
                          'stack?': type({
                            'Flag?': type(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                            'Value?': 'string',
                          }),
                          'transform?': 'string',
                          'yaxis?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'zindex?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                        }).describe('for a graph panel'),
                      ).array(),
                    ),
                    'show?': 'string',
                    'showHeader?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'sort?': type({
                      'col?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'desc?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    }).describe('for a graph panel'),
                    'sortOrder?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'spaceLength?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'span?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      ),
                    'sparkline?': type({
                      'fillColor?': 'string',
                      'full?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'lineColor?': 'string',
                      'show?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'ymax?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                      'ymin?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    }).describe('for a stat'),
                    'stack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'starred?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'stateFilter?': type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]'),
                    'steppedLine?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'styles?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'alias?': 'string',
                          'colorMode?': 'string',
                          'colors?': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                          'dateFormat?': 'string',
                          'decimals?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= 0n && data <= 18446744073709551615n) ||
                                ctx.mustBe('a uint64'),
                            ),
                          'link?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'linkTargetBlank?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'linkTooltip?': 'string',
                          'linkUrl?': 'string',
                          'mappingType?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'pattern?': 'string',
                          'thresholds?': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                          'type?': 'string',
                          'unit?': 'string',
                          'valueMaps?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(ValueMapSchema).array(),
                          ),
                        }).describe('for a table'),
                      ).array(),
                    ),
                    'tags?': type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]'),
                    'targets?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'alias?': 'string',
                          'aliasBy?': 'string',
                          'alignOptions?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                'expanded?': type(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                                'label?': 'string',
                                'options?': type('unknown').pipe(
                                  (data) =>
                                    data === undefined || Array.isArray(data) ? data : [data],
                                  type(
                                    type({
                                      'label?': 'string',
                                      'metricKinds?': type('unknown')
                                        .pipe((data) =>
                                          data === undefined || Array.isArray(data) ? data : [data],
                                        )
                                        .to('string[]'),
                                      'text?': 'string',
                                      'value?': 'string',
                                      'valueTypes?': type('unknown')
                                        .pipe((data) =>
                                          data === undefined || Array.isArray(data) ? data : [data],
                                        )
                                        .to('string[]'),
                                    }).describe(
                                      'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                    ),
                                  ).array(),
                                ),
                              }).describe(
                                'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                              ),
                            ).array(),
                          ),
                          'alignmentPeriod?': 'string',
                          'bucketAggs?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                'field?': 'string',
                                'id?': 'string',
                                'settings?': type({
                                  'interval?': 'string',
                                  'min_doc_count?': type({}),
                                  'order?': 'string',
                                  'orderBy?': 'string',
                                  'size?': 'string',
                                }),
                                'type?': 'string',
                              }),
                            ).array(),
                          ),
                          'crossSeriesReducer?': 'string',
                          'datasource?': 'string',
                          'dimensions?': type({ '[string]': 'string' }),
                          'dsType?': type('string').describe('For Elasticsearch'),
                          'expr?': type('string').describe('For Prometheus'),
                          'filters?': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                          'format?': 'string',
                          'group?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                'params?': type('unknown')
                                  .pipe((data) =>
                                    data === undefined || Array.isArray(data) ? data : [data],
                                  )
                                  .to('string[]'),
                                'type?': 'string',
                              }),
                            ).array(),
                          ),
                          'groupBys?': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                          'hide?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'instant?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'interval?': 'string',
                          'intervalFactor?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'legendFormat?': 'string',
                          'measurement?': type('string').describe('For InfluxDB'),
                          'metricColumn?': 'string',
                          'metricKind?': 'string',
                          'metricName?': 'string',
                          'metricType?': 'string',
                          'metrics?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({ 'field?': 'string', 'id?': 'string', 'type?': 'string' }),
                            ).array(),
                          ),
                          'namespace?': type('string').describe('For CloudWatch'),
                          'perSeriesAligner?': 'string',
                          'period?': 'string',
                          'projectName?': type('string').describe(
                            'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                          ),
                          'query?': 'string',
                          'rawQuery?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'rawSql?': 'string',
                          'refId?': 'string',
                          'region?': 'string',
                          'select?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(
                                  type({
                                    'params?': type('unknown')
                                      .pipe((data) =>
                                        data === undefined || Array.isArray(data) ? data : [data],
                                      )
                                      .to('string[]'),
                                    'type?': 'string',
                                  }),
                                ).array(),
                              ),
                            ).array(),
                          ),
                          'statistics?': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                          'step?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'table?': type('string').describe('For PostgreSQL'),
                          'target?': type('string').describe('For Graphite'),
                          'timeColumn?': 'string',
                          'timeField?': 'string',
                          'valueType?': 'string',
                          'where?': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(
                              type({
                                'datatype?': 'string',
                                'name?': 'string',
                                'params?': type('unknown')
                                  .pipe((data) =>
                                    data === undefined || Array.isArray(data) ? data : [data],
                                  )
                                  .to('string[]'),
                                'type?': 'string',
                              }),
                            ).array(),
                          ),
                        }).describe('for an any panel'),
                      ).array(),
                    ),
                    'thresholds?': 'string',
                    'timeFrom?': 'string',
                    'timeShift?': 'string',
                    'title?': 'string',
                    'tooltip?': type({
                      'msResolution?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'shared?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'sort?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'value_type?': 'string',
                    }),
                    'tooltipDecimals?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'transform?': 'string',
                    'transparent?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'type?': 'string',
                    'valueFontSize?': 'string',
                    'valueMaps?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(ValueMapSchema).array(),
                    ),
                    'valueName?': 'string',
                    'x-axis?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'xAxis?': type({
                      'show?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    }),
                    'xBucketNumber?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'xBucketSize?': 'string',
                    'xaxis?': type({
                      'decimals?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'format?': 'string',
                      'label?': 'string',
                      'logBase?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'max?': type({
                        'Valid?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'Value?': type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      }),
                      'min?': type({
                        'Valid?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'Value?': type('string').pipe((data, ctx) => {
                          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                            ? Number(data)
                            : Number.NaN
                          return Number.isFinite(value) ? value : ctx.error('a number')
                        }),
                      }),
                      'show?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    }).describe('for a graph panel'),
                    'y-axis?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'yAxis?': type({
                      'decimals?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'format?': 'string',
                      'logBase?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        ),
                      'max?': 'string',
                      'min?': 'string',
                      'show?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'splitFactor?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    }),
                    'yBucketBound?': 'string',
                    'yBucketNumber?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'yBucketSize?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'y_formats?': type('unknown')
                      .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                      .to('string[]'),
                    'yaxes?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'decimals?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'format?': 'string',
                          'label?': 'string',
                          'logBase?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'max?': type({
                            'Valid?': type(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                            'Value?': type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            }),
                          }),
                          'min?': type({
                            'Valid?': type(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                            'Value?': type('string').pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(
                                data,
                              )
                                ? Number(data)
                                : Number.NaN
                              return Number.isFinite(value) ? value : ctx.error('a number')
                            }),
                          }),
                          'show?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        }).describe('for a graph panel'),
                      ).array(),
                    ),
                  }),
                ).array(),
              ),
              'slug?': 'string',
              'template_vars?': type('unknown').pipe(
                (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                type(
                  type({
                    'datasource?': type({
                      'id?': type('string')
                        .pipe((data, ctx) =>
                          /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                        )
                        .narrow(
                          (data, ctx) =>
                            (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                        ),
                      'name?': 'string',
                    }).describe(
                      'GrafanaDataSource represents a Grafana datasource like Prometheus',
                    ),
                    'hide?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    }),
                    'name?': 'string',
                    'query?': 'string',
                    'value?': type({}),
                  }).describe('GrafanaTemplateVars represents template variables in a bboard'),
                ).array(),
              ),
              'title?': 'string',
              'uid?': 'string',
              'uri?': 'string',
            }).describe('GrafanaBoard represents a Grafana board'),
            'panels?': type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type({
                  'alert?': type({
                    'alertRuleTags?': type({ '[string]': 'string' }),
                    'conditions?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'evaluator?': type({
                            'params?': type('unknown').pipe(
                              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                              type(
                                type('string').pipe((data, ctx) => {
                                  const value =
                                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                                      ? Number(data)
                                      : Number.NaN
                                  return Number.isFinite(value) ? value : ctx.error('a number')
                                }),
                              ).array(),
                            ),
                            'type?': 'string',
                          }),
                          'operator?': AlertOperatorSchema,
                          'query?': type({
                            'params?': type('unknown')
                              .pipe((data) =>
                                data === undefined || Array.isArray(data) ? data : [data],
                              )
                              .to('string[]'),
                          }),
                          'reducer?': type({
                            'params?': type('unknown')
                              .pipe((data) =>
                                data === undefined || Array.isArray(data) ? data : [data],
                              )
                              .to('string[]'),
                            'type?': 'string',
                          }),
                          'type?': 'string',
                        }),
                      ).array(),
                    ),
                    'executionErrorState?': 'string',
                    'for?': 'string',
                    'frequency?': 'string',
                    'handler?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'message?': 'string',
                    'name?': 'string',
                    'noDataState?': 'string',
                    'notifications?': type('unknown').pipe(
                      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                      type(
                        type({
                          'disableResolveMessage?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'frequency?': 'string',
                          'id?': type('string')
                            .pipe((data, ctx) =>
                              /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                            )
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'isDefault?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'name?': 'string',
                          'sendReminder?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'settings?': type({}),
                          'type?': 'string',
                          'uid?': 'string',
                        }).describe(
                          'AlertNotification as described in the doc\nhttps://grafana.com/docs/grafana/latest/http_api/alerting_notification_channels/',
                        ),
                      ).array(),
                    ),
                  }),
                  'aliasColors?': type({}),
                  'bars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'cards?': type({
                    'cardPadding?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'cardRound?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  }),
                  'collapsed?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'color?': type({
                    'cardColor?': 'string',
                    'colorScale?': 'string',
                    'colorScheme?': 'string',
                    'exponent?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'max?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'min?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'mode?': 'string',
                  }),
                  'colorBackground?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'colorValue?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'colors?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'columns?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(ColumnSchema).array(),
                  ),
                  'content?': 'string',
                  'dashLength?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'dashboardTags?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'dashes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'dataFormat?': 'string',
                  'datasource?': 'string',
                  'decimals?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'description?': 'string',
                  'editable?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'error?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'fieldConfig?': type({
                    'defaults?': type({
                      'threshold?': type({
                        'mode?': 'string',
                        'steps?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(type({ 'color?': 'string', 'value?': 'string' })).array(),
                        ),
                      }),
                      'unit?': 'string',
                    }),
                  }),
                  'fill?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'folderId?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'format?': 'string',
                  'gauge?': type({
                    'maxValue?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      ),
                    'minValue?': type('string')
                      .pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      })
                      .pipe(
                        type('number')
                          .atLeast(-3.4028234663852886e38)
                          .atMost(3.4028234663852886e38),
                      ),
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'thresholdLabels?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'thresholdMarkers?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  }).describe('for a stat'),
                  'gridPos?': type({
                    'h?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'w?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'x?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'y?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                  'headings?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'height?': type({}),
                  'hideTimeOverride?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'hideZeroBuckets?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'highlightCards?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'id?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'isNew?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'leftYAxisLabel?': 'string',
                  'legend?': type({
                    'alignAsTable?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'avg?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'current?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'hideEmpty?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'hideZero?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'max?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'min?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'rightSide?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'sideWidth?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                      ),
                    'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'values?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  }).describe('for a graph panel'),
                  'limit?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'lines?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'linewidth?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'links?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'asDropdown?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'dashUri?': 'string',
                        'dashboard?': 'string',
                        'icon?': 'string',
                        'includeVars?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'keepTime?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'params?': 'string',
                        'tags?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'targetBlank?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'title?': 'string',
                        'tooltip?': 'string',
                        'type?': 'string',
                        'url?': 'string',
                      }),
                    ).array(),
                  ),
                  'mappingType?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'mappingTypes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'name?': 'string',
                        'value?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      }),
                    ).array(),
                  ),
                  'maxDataPoints?': type({
                    'Valid?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'Value?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                  }),
                  'minSpan?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .pipe(
                      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                    ),
                  'mode?': 'string',
                  'nameFilter?': 'string',
                  'nullPointMode?': 'string',
                  'onlyAlertsOnDashboard?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'options?': type({
                    'colorMode?': 'string',
                    'content?': 'string',
                    'displayMode?': 'string',
                    'graphMode?': 'string',
                    'justifyMode?': 'string',
                    'mode?': 'string',
                    'orientation?': 'string',
                    'reduceOptions?': type({
                      'calcs?': type('unknown')
                        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                        .to('string[]'),
                      'fields?': 'string',
                      'values?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    }),
                    'textMode?': 'string',
                  }),
                  'pageSize?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'panels?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(PanelSchema).array(),
                  ),
                  'percentage?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'pointradius?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .pipe(
                      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                    ),
                  'points?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'postfix?': 'string',
                  'postfixFontSize?': 'string',
                  'prefix?': 'string',
                  'prefixFontSize?': 'string',
                  'query?': 'string',
                  'rangeMaps?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(RangeMapSchema).array(),
                  ),
                  'recent?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'renderer?': 'string',
                  'repeat?': 'string',
                  'repeatPanelId?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    )
                    .describe('RepeatIteration *int64   `json:"repeatIteration,omitempty"`'),
                  'reverseYBuckets?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'rightYAxisLabel?': 'string',
                  'scopedVars?': type({
                    '[string]': type({
                      'selected?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'text?': 'string',
                      'value?': 'string',
                    }),
                  }),
                  'scroll?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'search?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'seriesOverrides?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'alias?': 'string',
                        'bars?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'color?': 'string',
                        'dashes?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'fill?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'fillBelowTo?': 'string',
                        'legend?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'lines?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'linewidth?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'nullPointMode?': 'string',
                        'stack?': type({
                          'Flag?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'Value?': 'string',
                        }),
                        'transform?': 'string',
                        'yaxis?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'zindex?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      }).describe('for a graph panel'),
                    ).array(),
                  ),
                  'show?': 'string',
                  'showHeader?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'sort?': type({
                    'col?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'desc?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  }).describe('for a graph panel'),
                  'sortOrder?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'spaceLength?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
                    ),
                  'span?': type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    })
                    .pipe(
                      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
                    ),
                  'sparkline?': type({
                    'fillColor?': 'string',
                    'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'lineColor?': 'string',
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'ymax?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                    'ymin?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  }).describe('for a stat'),
                  'stack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'starred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'stateFilter?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'steppedLine?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'styles?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'alias?': 'string',
                        'colorMode?': 'string',
                        'colors?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'dateFormat?': 'string',
                        'decimals?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= 0n && data <= 18446744073709551615n) ||
                              ctx.mustBe('a uint64'),
                          ),
                        'link?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'linkTargetBlank?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'linkTooltip?': 'string',
                        'linkUrl?': 'string',
                        'mappingType?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'pattern?': 'string',
                        'thresholds?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'type?': 'string',
                        'unit?': 'string',
                        'valueMaps?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(ValueMapSchema).array(),
                        ),
                      }).describe('for a table'),
                    ).array(),
                  ),
                  'tags?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'targets?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'alias?': 'string',
                        'aliasBy?': 'string',
                        'alignOptions?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              'expanded?': type(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                              'label?': 'string',
                              'options?': type('unknown').pipe(
                                (data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                type(
                                  type({
                                    'label?': 'string',
                                    'metricKinds?': type('unknown')
                                      .pipe((data) =>
                                        data === undefined || Array.isArray(data) ? data : [data],
                                      )
                                      .to('string[]'),
                                    'text?': 'string',
                                    'value?': 'string',
                                    'valueTypes?': type('unknown')
                                      .pipe((data) =>
                                        data === undefined || Array.isArray(data) ? data : [data],
                                      )
                                      .to('string[]'),
                                  }).describe(
                                    'StackdriverAlignOption defines a single alignment option shown in Grafana\nduring query configuration.',
                                  ),
                                ).array(),
                              ),
                            }).describe(
                              'StackdriverAlignOptions defines the list of alignment options shown in\nGrafana during query configuration.',
                            ),
                          ).array(),
                        ),
                        'alignmentPeriod?': 'string',
                        'bucketAggs?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              'field?': 'string',
                              'id?': 'string',
                              'settings?': type({
                                'interval?': 'string',
                                'min_doc_count?': type({}),
                                'order?': 'string',
                                'orderBy?': 'string',
                                'size?': 'string',
                              }),
                              'type?': 'string',
                            }),
                          ).array(),
                        ),
                        'crossSeriesReducer?': 'string',
                        'datasource?': 'string',
                        'dimensions?': type({ '[string]': 'string' }),
                        'dsType?': type('string').describe('For Elasticsearch'),
                        'expr?': type('string').describe('For Prometheus'),
                        'filters?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'format?': 'string',
                        'group?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              'params?': type('unknown')
                                .pipe((data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                )
                                .to('string[]'),
                              'type?': 'string',
                            }),
                          ).array(),
                        ),
                        'groupBys?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'hide?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'instant?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'interval?': 'string',
                        'intervalFactor?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'legendFormat?': 'string',
                        'measurement?': type('string').describe('For InfluxDB'),
                        'metricColumn?': 'string',
                        'metricKind?': 'string',
                        'metricName?': 'string',
                        'metricType?': 'string',
                        'metrics?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({ 'field?': 'string', 'id?': 'string', 'type?': 'string' }),
                          ).array(),
                        ),
                        'namespace?': type('string').describe('For CloudWatch'),
                        'perSeriesAligner?': 'string',
                        'period?': 'string',
                        'projectName?': type('string').describe(
                          'For the Stackdriver data source. Find out more information at\nhttps:/grafana.com/docs/grafana/v6.0/features/datasources/stackdriver/',
                        ),
                        'query?': 'string',
                        'rawQuery?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                        'rawSql?': 'string',
                        'refId?': 'string',
                        'region?': 'string',
                        'select?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type('unknown').pipe(
                              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                              type(
                                type({
                                  'params?': type('unknown')
                                    .pipe((data) =>
                                      data === undefined || Array.isArray(data) ? data : [data],
                                    )
                                    .to('string[]'),
                                  'type?': 'string',
                                }),
                              ).array(),
                            ),
                          ).array(),
                        ),
                        'statistics?': type('unknown')
                          .pipe((data) =>
                            data === undefined || Array.isArray(data) ? data : [data],
                          )
                          .to('string[]'),
                        'step?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'table?': type('string').describe('For PostgreSQL'),
                        'target?': type('string').describe('For Graphite'),
                        'timeColumn?': 'string',
                        'timeField?': 'string',
                        'valueType?': 'string',
                        'where?': type('unknown').pipe(
                          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                          type(
                            type({
                              'datatype?': 'string',
                              'name?': 'string',
                              'params?': type('unknown')
                                .pipe((data) =>
                                  data === undefined || Array.isArray(data) ? data : [data],
                                )
                                .to('string[]'),
                              'type?': 'string',
                            }),
                          ).array(),
                        ),
                      }).describe('for an any panel'),
                    ).array(),
                  ),
                  'thresholds?': 'string',
                  'timeFrom?': 'string',
                  'timeShift?': 'string',
                  'title?': 'string',
                  'tooltip?': type({
                    'msResolution?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'shared?': type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                    'sort?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'value_type?': 'string',
                  }),
                  'tooltipDecimals?': type('string')
                    .pipe((data, ctx) =>
                      /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                    )
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'transform?': 'string',
                  'transparent?': type(
                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                  ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                  'type?': 'string',
                  'valueFontSize?': 'string',
                  'valueMaps?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(ValueMapSchema).array(),
                  ),
                  'valueName?': 'string',
                  'x-axis?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'xAxis?': type({
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  }),
                  'xBucketNumber?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                  'xBucketSize?': 'string',
                  'xaxis?': type({
                    'decimals?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'format?': 'string',
                    'label?': 'string',
                    'logBase?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'max?': type({
                      'Valid?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'Value?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    }),
                    'min?': type({
                      'Valid?': type(
                        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      'Value?': type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                          ? Number(data)
                          : Number.NaN
                        return Number.isFinite(value) ? value : ctx.error('a number')
                      }),
                    }),
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  }).describe('for a graph panel'),
                  'y-axis?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                    (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                  ),
                  'yAxis?': type({
                    'decimals?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'format?': 'string',
                    'logBase?': type('string')
                      .pipe((data, ctx) =>
                        /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                      )
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      ),
                    'max?': 'string',
                    'min?': 'string',
                    'show?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                      (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                    'splitFactor?': type('string').pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                        ? Number(data)
                        : Number.NaN
                      return Number.isFinite(value) ? value : ctx.error('a number')
                    }),
                  }),
                  'yBucketBound?': 'string',
                  'yBucketNumber?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                  'yBucketSize?': type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                  'y_formats?': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                  'yaxes?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        'decimals?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'format?': 'string',
                        'label?': 'string',
                        'logBase?': type('string')
                          .pipe((data, ctx) =>
                            /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                          )
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'max?': type({
                          'Valid?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'Value?': type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        }),
                        'min?': type({
                          'Valid?': type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                          'Value?': type('string').pipe((data, ctx) => {
                            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                              ? Number(data)
                              : Number.NaN
                            return Number.isFinite(value) ? value : ctx.error('a number')
                          }),
                        }),
                        'show?': type(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
                      }).describe('for a graph panel'),
                    ).array(),
                  ),
                }),
              ).array(),
            ),
            'templateVars?': type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          }).describe(
            'SelectedGrafanaConfig represents the selected boards, panels, and template variables',
          ),
        ).array(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/telemetry/metrics/config', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/telemetry/metrics/config',
    sValidator('json', type('string')),
    sValidator('form', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/telemetry/metrics/config', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/telemetry/metrics/grafana/boards',
    sValidator('query', type({ 'dashboardSearch?': 'string' })),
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
      type({
        'concurrent_request?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('number of concurrent requests'),
        'duration?': type('string').describe('duration of tests e.g. 30s'),
        'endpoints?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('array of urls of performance results'),
        'load_generators?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe('array of load generators'),
        'name?': type('string').describe('name of performance profile'),
        'qps?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('qps in integer'),
        'service_mesh?': type('string').describe('service mesh for performance tests'),
      }).describe(
        'PerformanceProfileParameters structs contains parameters to save a performance profile',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/performance/profiles/results', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/user/performance/profiles/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/user/performance/profiles/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/performance/profiles/:id/results',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/user/performance/profiles/:id/run',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/user/prefs', (c) => { throw new Error('Not implemented') })
  .post('/api/user/prefs', (c) => { throw new Error('Not implemented') })
  .get('/api/user/prefs/perf', sValidator('query', type({ 'uuid?': 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/user/prefs/perf',
    sValidator('json', PerformanceTestConfigSchema),
    sValidator(
      'form',
      type({
        'clients?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                'body?': 'string',
                'connections?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'content_type?': 'string',
                'cookies?': type({ '[string]': 'string' }),
                'endpoint_urls?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
                'headers?': type({ '[string]': 'string' }),
                'internal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
                  (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
                'load_generator?': 'string',
                'protocol?': type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
                'rps?': type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  ),
              }),
            ).array(),
          )
          .describe('Single or distributed load generators'),
        'duration?': type('string').describe('Length of time the endpoint will be under load'),
        'id?': 'string',
        'labels?': type({ '[string]': 'string' }),
        'name?': 'string',
        'smp_version?': type('string').describe('Spec version'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/user/prefs/perf', sValidator('query', type({ 'uuid?': 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/api/user/schedules', (c) => { throw new Error('Not implemented') })
  .post('/api/user/schedules', (c) => { throw new Error('Not implemented') })
  .get('/api/user/schedules/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/api/user/schedules/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/api/user/token', (c) => { throw new Error('Not implemented') })
  .post('/api/user/token', (c) => { throw new Error('Not implemented') })
