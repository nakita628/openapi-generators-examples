import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const dbaasSettingsMysqlHandler = new Hono().get(
  '/dbaas-settings-mysql',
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
                    mysql: z
                      .object({
                        properties: z.object({}).exactOptional(),
                        additionalProperties: z.boolean().exactOptional(),
                        type: z.string().exactOptional(),
                        title: z.string().exactOptional(),
                      })
                      .meta({ description: 'mysql.conf configuration values' })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
    },
    description: 'Get DBaaS MySQL settings',
    summary: 'Get DBaaS MySQL settings',
    operationId: 'get-dbaas-settings-mysql',
  }),
  (c) => { throw new Error('Not implemented') },
)
