import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  settings: Schema.optionalKey(
                    Schema.Struct({
                      grafana: Schema.optionalKey(
                        Schema.Struct({
                          properties: Schema.optionalKey(Schema.Struct({})),
                          additionalProperties: Schema.optionalKey(Schema.Boolean),
                          type: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                        }).annotate({ description: 'Grafana configuration values' }),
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
    description: 'Get DBaaS Grafana settings',
    summary: 'Get DBaaS Grafana settings',
    operationId: 'get-dbaas-settings-grafana',
  }),
  (c) => { throw new Error('Not implemented') },
)
