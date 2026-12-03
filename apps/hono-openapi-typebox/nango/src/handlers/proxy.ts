import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const proxyHandler = new Hono()
  .get(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy GET request',
      description: 'Make a GET request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ anyPath: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ $ANY_QUERY_PARAMS: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connection-id': Type.String(),
          'provider-config-key': Type.String(),
          retries: Type.Optional(Type.String()),
          'retry-on': Type.Optional(Type.String()),
          'base-url-override': Type.Optional(Type.String()),
          decompress: Type.Optional(Type.String()),
          'nango-proxy-$any_header': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy PUT request',
      description: 'Make a PUT request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ anyPath: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connection-id': Type.String(),
          'provider-config-key': Type.String(),
          retries: Type.Optional(Type.String()),
          'base-url-override': Type.Optional(Type.String()),
          decompress: Type.Optional(Type.String()),
          'nango-proxy-$any_header': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ $ANY_BODY_PARAMS: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy POST request',
      description: 'Make a POST request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ anyPath: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connection-id': Type.String(),
          'provider-config-key': Type.String(),
          retries: Type.Optional(Type.String()),
          'base-url-override': Type.Optional(Type.String()),
          decompress: Type.Optional(Type.String()),
          'nango-proxy-$any_header': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ $ANY_BODY_PARAMS: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy DELETE request',
      description: 'Make a DELETE request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ anyPath: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ $ANY_QUERY_PARAMS: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connection-id': Type.String(),
          'provider-config-key': Type.String(),
          retries: Type.Optional(Type.String()),
          'base-url-override': Type.Optional(Type.String()),
          decompress: Type.Optional(Type.String()),
          'nango-proxy-$any_header': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy PATCH request',
      description: 'Make a PATCH request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ anyPath: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connection-id': Type.String(),
          'provider-config-key': Type.String(),
          retries: Type.Optional(Type.String()),
          'base-url-override': Type.Optional(Type.String()),
          decompress: Type.Optional(Type.String()),
          'nango-proxy-$any_header': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ $ANY_BODY_PARAMS: Type.Optional(Type.String()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
