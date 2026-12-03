import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  settings: Schema.optionalKey(
                    Schema.Struct({
                      kafka: Schema.optionalKey(
                        Schema.Struct({
                          properties: Schema.optionalKey(Schema.Struct({})),
                          additionalProperties: Schema.optionalKey(Schema.Boolean),
                          type: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                        }).annotate({ description: 'Kafka broker configuration values' }),
                      ),
                      'kafka-connect': Schema.optionalKey(
                        Schema.Struct({
                          properties: Schema.optionalKey(Schema.Struct({})),
                          additionalProperties: Schema.optionalKey(Schema.Boolean),
                          type: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                        }).annotate({ description: 'Kafka Connect configuration values' }),
                      ),
                      'kafka-rest': Schema.optionalKey(
                        Schema.Struct({
                          properties: Schema.optionalKey(Schema.Struct({})),
                          additionalProperties: Schema.optionalKey(Schema.Boolean),
                          type: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                        }).annotate({ description: 'Kafka REST configuration' }),
                      ),
                      'schema-registry': Schema.optionalKey(
                        Schema.Struct({
                          properties: Schema.optionalKey(Schema.Struct({})),
                          additionalProperties: Schema.optionalKey(Schema.Boolean),
                          type: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                        }).annotate({ description: 'Schema Registry configuration' }),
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
