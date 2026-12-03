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
              toStandardSchemaV1(
                Type.Object({
                  settings: Type.Optional(
                    Type.Object({
                      kafka: Type.Optional(
                        Type.Object(
                          {
                            properties: Type.Optional(Type.Object({})),
                            additionalProperties: Type.Optional(Type.Boolean()),
                            type: Type.Optional(Type.String()),
                            title: Type.Optional(Type.String()),
                          },
                          { description: 'Kafka broker configuration values' },
                        ),
                      ),
                      'kafka-connect': Type.Optional(
                        Type.Object(
                          {
                            properties: Type.Optional(Type.Object({})),
                            additionalProperties: Type.Optional(Type.Boolean()),
                            type: Type.Optional(Type.String()),
                            title: Type.Optional(Type.String()),
                          },
                          { description: 'Kafka Connect configuration values' },
                        ),
                      ),
                      'kafka-rest': Type.Optional(
                        Type.Object(
                          {
                            properties: Type.Optional(Type.Object({})),
                            additionalProperties: Type.Optional(Type.Boolean()),
                            type: Type.Optional(Type.String()),
                            title: Type.Optional(Type.String()),
                          },
                          { description: 'Kafka REST configuration' },
                        ),
                      ),
                      'schema-registry': Type.Optional(
                        Type.Object(
                          {
                            properties: Type.Optional(Type.Object({})),
                            additionalProperties: Type.Optional(Type.Boolean()),
                            type: Type.Optional(Type.String()),
                            title: Type.Optional(Type.String()),
                          },
                          { description: 'Schema Registry configuration' },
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
    description: 'Get DBaaS Kafka settings',
    summary: 'Get DBaaS Kafka settings',
    operationId: 'get-dbaas-settings-kafka',
  }),
  (c) => { throw new Error('Not implemented') },
)
