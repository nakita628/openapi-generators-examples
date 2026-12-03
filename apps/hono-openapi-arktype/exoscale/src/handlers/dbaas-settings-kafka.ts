import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'settings?': type({
                  'kafka?': type({
                    'properties?': type({}),
                    'additionalProperties?': 'boolean',
                    'type?': 'string',
                    'title?': 'string',
                  }).describe('Kafka broker configuration values'),
                  'kafka-connect?': type({
                    'properties?': type({}),
                    'additionalProperties?': 'boolean',
                    'type?': 'string',
                    'title?': 'string',
                  }).describe('Kafka Connect configuration values'),
                  'kafka-rest?': type({
                    'properties?': type({}),
                    'additionalProperties?': 'boolean',
                    'type?': 'string',
                    'title?': 'string',
                  }).describe('Kafka REST configuration'),
                  'schema-registry?': type({
                    'properties?': type({}),
                    'additionalProperties?': 'boolean',
                    'type?': 'string',
                    'title?': 'string',
                  }).describe('Schema Registry configuration'),
                }),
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
