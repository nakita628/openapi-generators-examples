import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const dbaasSettingsClickhouseHandler = new Hono().get(
  '/dbaas-settings-clickhouse',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                settings: z
                  .object({
                    clickhouse: z
                      .object({
                        properties: z.object({}).exactOptional(),
                        additionalProperties: z.boolean().exactOptional(),
                        type: z.string().exactOptional(),
                        title: z.string().exactOptional(),
                      })
                      .meta({ description: 'ClickHouse configuration values' })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
    },
    description: null,
    summary: '[BETA] Get DBaaS ClickHouse settings',
    operationId: 'get-dbaas-settings-clickhouse',
  }),
  (c) => { throw new Error('Not implemented') },
)
