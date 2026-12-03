import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ErrorSchema,
  TargetsOutputBodySchema,
  TargetMetadataOutputBodySchema,
  TargetRelabelStepsOutputBodySchema,
} from '../components'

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
              schema: resolver(TargetsOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
    validator('query', v.partial(v.object({ scrapePool: v.string(), state: v.string() }))),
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
              schema: resolver(TargetMetadataOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
      v.partial(
        v.object({
          match_target: v.string(),
          metric: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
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
              schema: resolver(TargetRelabelStepsOutputBodySchema),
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
              schema: resolver(ErrorSchema),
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
    validator('query', v.object({ scrapePool: v.string(), labels: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
