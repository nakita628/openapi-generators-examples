import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const dbaasSettingsValkeyHandler = new Hono().get(
  '/dbaas-settings-valkey',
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
                      valkey: Schema.optionalKey(
                        Schema.Struct({
                          properties: Schema.optionalKey(Schema.Struct({})),
                          additionalProperties: Schema.optionalKey(Schema.Boolean),
                          type: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                        }).annotate({ description: 'Valkey configuration values' }),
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
    description: 'Returns the default settings for Valkey.',
    summary: 'Get DBaaS Valkey settings',
    operationId: 'get-dbaas-settings-valkey',
  }),
  (c) => { throw new Error('Not implemented') },
)
