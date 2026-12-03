import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const dbaasSettingsOpensearchHandler = new Hono().get(
  '/dbaas-settings-opensearch',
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
                      opensearch: Schema.optionalKey(
                        Schema.Struct({
                          properties: Schema.optionalKey(Schema.Struct({})),
                          additionalProperties: Schema.optionalKey(Schema.Boolean),
                          type: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                        }).annotate({ description: 'OpenSearch configuration values' }),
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
    description: 'Get DBaaS OpenSearch settings',
    summary: 'Get DBaaS OpenSearch settings',
    operationId: 'get-dbaas-settings-opensearch',
  }),
  (c) => { throw new Error('Not implemented') },
)
