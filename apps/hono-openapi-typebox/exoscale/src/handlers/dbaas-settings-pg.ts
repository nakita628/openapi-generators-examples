import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  settings: Type.Optional(
                    Type.Object({
                      pg: Type.Optional(
                        Type.Object(
                          {
                            properties: Type.Optional(Type.Object({})),
                            additionalProperties: Type.Optional(Type.Boolean()),
                            type: Type.Optional(Type.String()),
                            title: Type.Optional(Type.String()),
                          },
                          { description: 'postgresql.conf configuration values' },
                        ),
                      ),
                      pglookout: Type.Optional(
                        Type.Object(
                          {
                            properties: Type.Optional(Type.Object({})),
                            additionalProperties: Type.Optional(Type.Boolean()),
                            type: Type.Optional(Type.String()),
                            title: Type.Optional(Type.String()),
                          },
                          { description: 'PGLookout settings' },
                        ),
                      ),
                      pgbouncer: Type.Optional(
                        Type.Object(
                          {
                            properties: Type.Optional(Type.Object({})),
                            additionalProperties: Type.Optional(Type.Boolean()),
                            type: Type.Optional(Type.String()),
                            title: Type.Optional(Type.String()),
                          },
                          { description: 'PGBouncer connection pooling settings' },
                        ),
                      ),
                      timescaledb: Type.Optional(
                        Type.Object(
                          {
                            properties: Type.Optional(Type.Object({})),
                            additionalProperties: Type.Optional(Type.Boolean()),
                            type: Type.Optional(Type.String()),
                            title: Type.Optional(Type.String()),
                          },
                          { description: 'TimescaleDB extension configuration values' },
                        ),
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
