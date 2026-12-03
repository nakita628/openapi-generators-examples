import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ErrorSchema,
  ScrapePoolsOutputBodySchema,
  ScrapePoolConfigOutputBodySchema,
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
              schema: resolver(toStandardSchemaV1(ScrapePoolsOutputBodySchema)),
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
              schema: resolver(toStandardSchemaV1(ScrapePoolConfigOutputBodySchema)),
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
    validator('query', toStandardSchemaV1(Type.Object({ scrapePool: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
