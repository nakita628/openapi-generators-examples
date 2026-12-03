import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const dbaasSettingsThanosHandler = new Hono().get(
  '/dbaas-settings-thanos',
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
                    thanos: z
                      .object({
                        properties: z.object({}).exactOptional(),
                        additionalProperties: z.boolean().exactOptional(),
                        type: z.string().exactOptional(),
                        title: z.string().exactOptional(),
                      })
                      .meta({ description: 'Thanos configuration values' })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
    },
    description: 'Get DBaaS Thanos settings',
    summary: 'Get DBaaS Thanos settings',
    operationId: 'get-dbaas-settings-thanos',
  }),
  (c) => { throw new Error('Not implemented') },
)
