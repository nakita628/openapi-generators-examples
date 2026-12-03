import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const dbaasSettingsKafkaHandler = new Hono().get(
  '/dbaas-settings-kafka',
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
                    kafka: z
                      .object({
                        properties: z.object({}).exactOptional(),
                        additionalProperties: z.boolean().exactOptional(),
                        type: z.string().exactOptional(),
                        title: z.string().exactOptional(),
                      })
                      .meta({ description: 'Kafka broker configuration values' })
                      .exactOptional(),
                    'kafka-connect': z
                      .object({
                        properties: z.object({}).exactOptional(),
                        additionalProperties: z.boolean().exactOptional(),
                        type: z.string().exactOptional(),
                        title: z.string().exactOptional(),
                      })
                      .meta({ description: 'Kafka Connect configuration values' })
                      .exactOptional(),
                    'kafka-rest': z
                      .object({
                        properties: z.object({}).exactOptional(),
                        additionalProperties: z.boolean().exactOptional(),
                        type: z.string().exactOptional(),
                        title: z.string().exactOptional(),
                      })
                      .meta({ description: 'Kafka REST configuration' })
                      .exactOptional(),
                    'schema-registry': z
                      .object({
                        properties: z.object({}).exactOptional(),
                        additionalProperties: z.boolean().exactOptional(),
                        type: z.string().exactOptional(),
                        title: z.string().exactOptional(),
                      })
                      .meta({ description: 'Schema Registry configuration' })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
      },
    },
    description: 'Get DBaaS Kafka settings',
    summary: 'Get DBaaS Kafka settings',
    operationId: 'get-dbaas-settings-kafka',
  }),
  (c) => { throw new Error('Not implemented') },
)
