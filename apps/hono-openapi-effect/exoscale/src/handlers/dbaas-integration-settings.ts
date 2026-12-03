import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const dbaasIntegrationSettingsHandler = new Hono().get(
  '/dbaas-integration-settings/:integration-type/:source-type/:dest-type',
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
                      properties: Schema.optionalKey(Schema.Struct({})),
                      additionalProperties: Schema.optionalKey(Schema.Boolean),
                      type: Schema.optionalKey(Schema.String),
                      title: Schema.optionalKey(Schema.String),
                    }).annotate({
                      description:
                        'The JSON schema representing the settings for the given integration type, source, and destination service types.',
                    }),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
    description: '[BETA] Get DBaaS integration settings',
    summary: '',
    operationId: 'list-dbaas-integration-settings',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'integration-type': Schema.String,
        'source-type': Schema.String,
        'dest-type': Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
