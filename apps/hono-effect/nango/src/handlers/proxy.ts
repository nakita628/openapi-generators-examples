import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const proxyHandler = new Hono()
  .get(
    '/proxy/:anyPath',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ $ANY_QUERY_PARAMS: Schema.String })),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String }))),
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ $ANY_BODY_PARAMS: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/proxy/:anyPath',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String }))),
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ $ANY_BODY_PARAMS: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/proxy/:anyPath',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ $ANY_QUERY_PARAMS: Schema.String })),
    ),
    sValidator(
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ anyPath: Schema.String }))),
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ $ANY_BODY_PARAMS: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
