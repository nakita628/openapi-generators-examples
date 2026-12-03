import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema,
  GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema,
  GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:resource/catalogs:search',
    describeRoute({
      description:
        'Search Catalog resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
      operationId: 'cloudprivatecatalog.organizations.catalogs.search',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema,
                ),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:resource/products:search',
    describeRoute({
      description:
        'Search Product resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
      operationId: 'cloudprivatecatalog.organizations.products.search',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema,
                ),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:resource/versions:search',
    describeRoute({
      description:
        'Search Version resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
      operationId: 'cloudprivatecatalog.organizations.versions.search',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema,
                ),
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['organizations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          pageToken: Schema.optionalKey(Schema.String),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
