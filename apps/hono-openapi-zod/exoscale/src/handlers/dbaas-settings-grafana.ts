import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const dbaasSettingsGrafanaHandler = new Hono().get(
  '/dbaas-settings-grafana',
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
                    grafana: z
                      .object({
                        properties: z.object({}).exactOptional(),
                        additionalProperties: z.boolean().exactOptional(),
                        type: z.string().exactOptional(),
                        title: z.string().exactOptional(),
                      })
                      .meta({ description: 'Grafana configuration values' })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
    },
    description: 'Get DBaaS Grafana settings',
    summary: 'Get DBaaS Grafana settings',
    operationId: 'get-dbaas-settings-grafana',
  }),
  (c) => { throw new Error('Not implemented') },
)
