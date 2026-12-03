import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const proxyHandler = new Hono()
  .get(
    '/proxy/:anyPath',
    describeRoute({
      summary: 'Proxy GET request',
      description: 'Make a GET request with the Proxy.',
      responses: { '200': { description: 'The response exactly as returned by the external API' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ $ANY_QUERY_PARAMS: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connection-id': Schema.String,
          'provider-config-key': Schema.String,
          retries: Schema.optionalKey(Schema.String),
          'retry-on': Schema.optionalKey(Schema.String),
          'base-url-override': Schema.optionalKey(Schema.String),
          decompress: Schema.optionalKey(Schema.String),
          'nango-proxy-$any_header': Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connection-id': Schema.String,
          'provider-config-key': Schema.String,
          retries: Schema.optionalKey(Schema.String),
          'base-url-override': Schema.optionalKey(Schema.String),
          decompress: Schema.optionalKey(Schema.String),
          'nango-proxy-$any_header': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ $ANY_BODY_PARAMS: Schema.optionalKey(Schema.String) }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connection-id': Schema.String,
          'provider-config-key': Schema.String,
          retries: Schema.optionalKey(Schema.String),
          'base-url-override': Schema.optionalKey(Schema.String),
          decompress: Schema.optionalKey(Schema.String),
          'nango-proxy-$any_header': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ $ANY_BODY_PARAMS: Schema.optionalKey(Schema.String) }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ $ANY_QUERY_PARAMS: Schema.String })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connection-id': Schema.String,
          'provider-config-key': Schema.String,
          retries: Schema.optionalKey(Schema.String),
          'base-url-override': Schema.optionalKey(Schema.String),
          decompress: Schema.optionalKey(Schema.String),
          'nango-proxy-$any_header': Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connection-id': Schema.String,
          'provider-config-key': Schema.String,
          retries: Schema.optionalKey(Schema.String),
          'base-url-override': Schema.optionalKey(Schema.String),
          decompress: Schema.optionalKey(Schema.String),
          'nango-proxy-$any_header': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ $ANY_BODY_PARAMS: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
