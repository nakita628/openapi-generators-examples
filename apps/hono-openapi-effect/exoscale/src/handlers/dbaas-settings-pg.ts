import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const dbaasSettingsPgHandler = new Hono().get(
  '/dbaas-settings-pg',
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
                      pg: Schema.optionalKey(
                        Schema.Struct({
                          properties: Schema.optionalKey(Schema.Struct({})),
                          additionalProperties: Schema.optionalKey(Schema.Boolean),
                          type: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                        }).annotate({ description: 'postgresql.conf configuration values' }),
                      ),
                      pglookout: Schema.optionalKey(
                        Schema.Struct({
                          properties: Schema.optionalKey(Schema.Struct({})),
                          additionalProperties: Schema.optionalKey(Schema.Boolean),
                          type: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                        }).annotate({ description: 'PGLookout settings' }),
                      ),
                      pgbouncer: Schema.optionalKey(
                        Schema.Struct({
                          properties: Schema.optionalKey(Schema.Struct({})),
                          additionalProperties: Schema.optionalKey(Schema.Boolean),
                          type: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                        }).annotate({ description: 'PGBouncer connection pooling settings' }),
                      ),
                      timescaledb: Schema.optionalKey(
                        Schema.Struct({
                          properties: Schema.optionalKey(Schema.Struct({})),
                          additionalProperties: Schema.optionalKey(Schema.Boolean),
                          type: Schema.optionalKey(Schema.String),
                          title: Schema.optionalKey(Schema.String),
                        }).annotate({ description: 'TimescaleDB extension configuration values' }),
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
    description: 'Get DBaaS PostgreSQL settings',
    summary: 'Get DBaaS PostgreSQL settings',
    operationId: 'get-dbaas-settings-pg',
  }),
  (c) => { throw new Error('Not implemented') },
)
