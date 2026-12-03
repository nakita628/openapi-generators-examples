import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ErrorSchema,
  ScrapePoolsOutputBodySchema,
  ScrapePoolConfigOutputBodySchema,
} from '../components'

export const scrapePoolsHandler = new Hono()
  .get(
    '/scrape_pools',
    describeRoute({
      tags: ['targets'],
      summary: 'Get scrape pools',
      operationId: 'get-scrape-pools',
      responses: {
        '200': {
          description: 'Scrape pools retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScrapePoolsOutputBodySchema)),
              examples: {
                scrapePoolsList: {
                  summary: 'List of scrape pool names',
                  value: {
                    data: {
                      scrapePools: [
                        'alertmanager',
                        'blackbox',
                        'caddy',
                        'cadvisor',
                        'grafana',
                        'node',
                        'prometheus',
                        'random',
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
          description: 'Error retrieving scrape pools.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
    '/scrape_pools/config',
    describeRoute({
      tags: ['targets'],
      summary: 'Get scrape pool configuration',
      operationId: 'get-scrape-pool-config',
      responses: {
        '200': {
          description: 'Scrape pool configuration retrieved successfully.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ScrapePoolConfigOutputBodySchema)),
              examples: {
                scrapePoolConfig: {
                  summary: 'Effective configuration for a scrape pool',
                  value: {
                    data: {
                      yaml: 'job_name: prometheus\nscrape_interval: 15s\nscrape_timeout: 10s\nmetrics_path: /metrics\nscheme: http\n',
                    },
                    status: 'success',
                  },
                },
              },
            },
          },
        },
        default: {
          description: 'Error retrieving scrape pool configuration.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ scrapePool: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
