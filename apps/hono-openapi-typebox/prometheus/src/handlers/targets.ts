import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  TargetsOutputBodySchema,
  TargetMetadataOutputBodySchema,
  TargetRelabelStepsOutputBodySchema,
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

export const targetsHandler = new Hono()
  .get(
    '/targets',
    describeRoute({
      tags: ['targets'],
      summary: 'Get targets',
      operationId: 'get-targets',
      responses: {
        '200': {
          description: 'Target discovery information retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TargetsOutputBodySchema)),
              examples: {
                targetsList: {
                  summary: 'Active and dropped targets',
                  value: {
                    data: {
                      activeTargets: [
                        {
                          discoveredLabels: {
                            __address__: 'demo.prometheus.io:9093',
                            __meta_filepath: '/etc/prometheus/file_sd/alertmanager.yml',
                            __metrics_path__: '/metrics',
                            __scheme__: 'http',
                            env: 'demo',
                            job: 'alertmanager',
                          },
                          globalUrl: 'http://demo.prometheus.io:9093/metrics',
                          health: 'up',
                          labels: {
                            env: 'demo',
                            instance: 'demo.prometheus.io:9093',
                            job: 'alertmanager',
                          },
                          lastError: '',
                          lastScrape: '2026-01-02T13:36:40.200Z',
                          lastScrapeDuration: 0.006576866,
                          scrapeInterval: '15s',
                          scrapePool: 'alertmanager',
                          scrapeTimeout: '10s',
                          scrapeUrl: 'http://demo.prometheus.io:9093/metrics',
                        },
                      ],
                      droppedTargetCounts: {
                        alertmanager: 0,
                        blackbox: 0,
                        caddy: 0,
                        cadvisor: 0,
                        grafana: 0,
                        node: 0,
                        prometheus: 0,
                        random: 0,
                      },
                      droppedTargets: [],
                    },
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving targets.',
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
          scrapePool: Type.Optional(Type.String()),
          state: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/targets/metadata',
    describeRoute({
      tags: ['targets'],
      summary: 'Get targets metadata',
      operationId: 'get-targets-metadata',
      responses: {
        '200': {
          description: 'Target metadata retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TargetMetadataOutputBodySchema)),
              examples: {
                targetMetadata: {
                  summary: 'Metadata for targets',
                  value: {
                    data: [
                      {
                        help: 'The current health status of the target',
                        metric: 'up',
                        target: { instance: 'localhost:9090', job: 'prometheus' },
                        type: 'gauge',
                        unit: '',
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
          description: 'Error retrieving target metadata.',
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
          match_target: Type.Optional(Type.String()),
          metric: Type.Optional(Type.String()),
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
    '/targets/relabel_steps',
    describeRoute({
      tags: ['targets'],
      summary: 'Get targets relabel steps',
      operationId: 'get-targets-relabel-steps',
      responses: {
        '200': {
          description: 'Relabel steps retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TargetRelabelStepsOutputBodySchema)),
              examples: {
                relabelSteps: {
                  summary: 'Relabel steps for a target',
                  value: {
                    data: {
                      steps: [
                        {
                          keep: true,
                          output: {
                            __address__: 'localhost:9090',
                            instance: 'localhost:9090',
                            job: 'prometheus',
                          },
                          rule: {
                            action: 'replace',
                            regex: '(.*)',
                            replacement: '$1',
                            source_labels: ['__address__'],
                            target_label: 'instance',
                          },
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
          description: 'Error retrieving relabel steps.',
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
      toStandardSchemaV1(Type.Object({ scrapePool: Type.String(), labels: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
