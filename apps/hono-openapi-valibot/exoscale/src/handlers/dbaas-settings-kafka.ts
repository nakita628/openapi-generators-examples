import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  settings: v.partial(
                    v.object({
                      kafka: v.pipe(
                        v.partial(
                          v.object({
                            properties: v.object({}),
                            additionalProperties: v.boolean(),
                            type: v.string(),
                            title: v.string(),
                          }),
                        ),
                        v.description('Kafka broker configuration values'),
                      ),
                      'kafka-connect': v.pipe(
                        v.partial(
                          v.object({
                            properties: v.object({}),
                            additionalProperties: v.boolean(),
                            type: v.string(),
                            title: v.string(),
                          }),
                        ),
                        v.description('Kafka Connect configuration values'),
                      ),
                      'kafka-rest': v.pipe(
                        v.partial(
                          v.object({
                            properties: v.object({}),
                            additionalProperties: v.boolean(),
                            type: v.string(),
                            title: v.string(),
                          }),
                        ),
                        v.description('Kafka REST configuration'),
                      ),
                      'schema-registry': v.pipe(
                        v.partial(
                          v.object({
                            properties: v.object({}),
                            additionalProperties: v.boolean(),
                            type: v.string(),
                            title: v.string(),
                          }),
                        ),
                        v.description('Schema Registry configuration'),
                      ),
                    }),
                  ),
                }),
              ),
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
