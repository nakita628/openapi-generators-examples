import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  StatusConfigOutputBodySchema,
  StatusRuntimeInfoOutputBodySchema,
  StatusBuildInfoOutputBodySchema,
  StatusFlagsOutputBodySchema,
  StatusTSDBOutputBodySchema,
  StatusTSDBBlocksOutputBodySchema,
  StatusWALReplayOutputBodySchema,
  StatusSelfMetricsOutputBodySchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const statusHandler = new Hono()
  .get(
    '/status/config',
    describeRoute({
      tags: ['status'],
      summary: 'Get status config',
      operationId: 'get-status-config',
      responses: {
        '200': {
          description: 'Configuration retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatusConfigOutputBodySchema)),
              examples: {
                configYAML: {
                  summary: 'Prometheus configuration',
                  value: {
                    data: {
                      yaml: 'global:\n  scrape_interval: 15s\n  scrape_timeout: 10s\n  evaluation_interval: 15s\n  external_labels:\n    environment: demo-prometheus-io\nalerting:\n  alertmanagers:\n  - scheme: http\n    static_configs:\n    - targets:\n      - demo.prometheus.io:9093\nrule_files:\n- /etc/prometheus/rules/*.yml\n',
                    },
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving configuration.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status/runtimeinfo',
    describeRoute({
      tags: ['status'],
      summary: 'Get status runtimeinfo',
      operationId: 'get-status-runtimeinfo',
      responses: {
        '200': {
          description: 'Runtime information retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatusRuntimeInfoOutputBodySchema)),
              examples: {
                runtimeInfo: {
                  summary: 'Runtime information',
                  value: {
                    data: {
                      CWD: '/',
                      GODEBUG: '',
                      GOGC: '75',
                      GOMAXPROCS: 2,
                      GOMEMLIMIT: 3703818240,
                      corruptionCount: 0,
                      goroutineCount: 88,
                      hostname: 'demo-prometheus-io',
                      lastConfigTime: '2026-01-01T13:37:00.000Z',
                      reloadConfigSuccess: true,
                      serverTime: '2026-01-02T13:37:00.000Z',
                      startTime: '2026-01-01T13:37:00.000Z',
                      storageRetention: '31d',
                    },
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving runtime information.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status/buildinfo',
    describeRoute({
      tags: ['status'],
      summary: 'Get status buildinfo',
      operationId: 'get-status-buildinfo',
      responses: {
        '200': {
          description: 'Build information retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatusBuildInfoOutputBodySchema)),
              examples: {
                buildInfo: {
                  summary: 'Build information',
                  value: {
                    data: {
                      branch: 'HEAD',
                      buildDate: '20251030-07:26:10',
                      buildUser: 'root@08c890a84441',
                      goVersion: 'go1.25.3',
                      revision: '0a41f0000705c69ab8e0f9a723fc73e39ed62b07',
                      version: '3.7.3',
                    },
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving build information.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status/flags',
    describeRoute({
      tags: ['status'],
      summary: 'Get status flags',
      operationId: 'get-status-flags',
      responses: {
        '200': {
          description: 'Command-line flags retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatusFlagsOutputBodySchema)),
              examples: {
                flags: {
                  summary: 'Command-line flags',
                  value: {
                    data: {
                      agent: 'false',
                      'alertmanager.notification-queue-capacity': '10000',
                      'config.file': '/etc/prometheus/prometheus.yml',
                      'enable-feature': 'exemplar-storage,native-histograms',
                      'query.max-concurrency': '20',
                      'query.timeout': '2m',
                      'storage.tsdb.path': '/prometheus',
                      'storage.tsdb.retention.time': '15d',
                      'web.console.libraries': '/usr/share/prometheus/console_libraries',
                      'web.console.templates': '/usr/share/prometheus/consoles',
                      'web.enable-admin-api': 'true',
                      'web.enable-lifecycle': 'true',
                      'web.listen-address': '0.0.0.0:9090',
                      'web.page-title': 'Prometheus Time Series Collection and Processing Server',
                    },
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving flags.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status/tsdb',
    describeRoute({
      tags: ['status'],
      summary: 'Get TSDB status',
      operationId: 'status-tsdb',
      responses: {
        '200': {
          description: 'TSDB status retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatusTSDBOutputBodySchema)),
              examples: {
                tsdbStats: {
                  summary: 'TSDB statistics',
                  value: {
                    data: {
                      headStats: {
                        chunkCount: 37525,
                        maxTime: 1767436620000,
                        minTime: 1767362400712,
                        numLabelPairs: 2512,
                        numSeries: 9925,
                      },
                      labelValueCountByLabelName: [
                        { name: '__name__', value: 5 },
                        { name: 'job', value: 3 },
                      ],
                      memoryInBytesByLabelName: [
                        { name: '__name__', value: 1024 },
                        { name: 'job', value: 512 },
                      ],
                      seriesCountByLabelValuePair: [
                        { name: 'job=prometheus', value: 100 },
                        { name: 'instance=localhost:9090', value: 100 },
                      ],
                      seriesCountByMetricName: [
                        { name: 'up', value: 100 },
                        { name: 'http_requests_total', value: 500 },
                      ],
                    },
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving TSDB status.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status/tsdb/blocks',
    describeRoute({
      tags: ['status'],
      summary: 'Get TSDB blocks information',
      operationId: 'status-tsdb-blocks',
      responses: {
        '200': {
          description: 'TSDB blocks information retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatusTSDBBlocksOutputBodySchema)),
              examples: {
                tsdbBlocks: {
                  summary: 'TSDB block information',
                  value: {
                    data: {
                      blocks: [
                        {
                          compaction: {
                            level: 4,
                            sources: [
                              '01KBCJ7TR8A4QAJ3AA1J651P5S',
                              '01KBCS3J0E34567YPB8Y5W0E24',
                              '01KBCZZ9KRTYGG3E7HVQFGC3S3',
                            ],
                          },
                          maxTime: 1764763200000,
                          minTime: 1764568801099,
                          stats: { numChunks: 1073962, numSamples: 129505582, numSeries: 10661 },
                          ulid: '01KC4D6GXQA4CRHYKV78NEBVAE',
                          version: 1,
                        },
                      ],
                    },
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving TSDB blocks.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status/walreplay',
    describeRoute({
      tags: ['status'],
      summary: 'Get status walreplay',
      operationId: 'get-status-walreplay',
      responses: {
        '200': {
          description: 'WAL replay status retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatusWALReplayOutputBodySchema)),
              examples: {
                walReplay: {
                  summary: 'WAL replay status',
                  value: { data: { current: 3214, max: 3214, min: 3209 }, status: 'success' },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving WAL replay status.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status/self_metrics',
    describeRoute({
      tags: ['status'],
      summary: 'Get Prometheus self-instrumentation metrics',
      description:
        "Returns Prometheus' own instrumentation metrics from its internal client registry, as structured JSON. Supports optional regex filtering via the metric_name_pattern parameter.",
      operationId: 'get-status-self-metrics',
      responses: {
        '200': {
          description: 'Self metrics retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(StatusSelfMetricsOutputBodySchema)),
              examples: {
                selfMetrics: {
                  summary: 'Prometheus self-instrumentation metrics in ProtoJSON format',
                  value: {
                    data: [
                      {
                        help: "A metric with a constant '1' value labeled by version, revision, branch, goversion from which prometheus was built, and the goos and goarch for the build.",
                        metric: [
                          {
                            gauge: { value: 1 },
                            label: [
                              { name: 'branch', value: 'HEAD' },
                              { name: 'goarch', value: 'amd64' },
                              { name: 'goos', value: 'linux' },
                              { name: 'goversion', value: 'go1.23.0' },
                              { name: 'revision', value: 'abc1234' },
                              { name: 'tags', value: 'netgo,builtinassets,stringlabels' },
                              { name: 'version', value: '3.0.0' },
                            ],
                          },
                        ],
                        name: 'prometheus_build_info',
                        type: 'GAUGE',
                      },
                      {
                        help: 'Total number of chunks in the head block.',
                        metric: [{ gauge: { value: 1024 } }],
                        name: 'prometheus_tsdb_head_chunks',
                        type: 'GAUGE',
                      },
                    ],
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving self metrics.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              examples: {
                tsdbNotReady: {
                  summary: 'TSDB not ready',
                  value: { error: 'TSDB not ready', errorType: 'internal', status: 'error' },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ metric_name_pattern: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
