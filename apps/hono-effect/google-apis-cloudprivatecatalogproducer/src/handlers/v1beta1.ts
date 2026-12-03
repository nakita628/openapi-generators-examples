import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  GoogleCloudPrivatecatalogproducerV1beta1CatalogSchema,
  GoogleCloudPrivatecatalogproducerV1beta1CopyProductRequestSchema,
  GoogleCloudPrivatecatalogproducerV1beta1CreateAssociationRequestSchema,
  GoogleCloudPrivatecatalogproducerV1beta1ProductSchema,
  GoogleCloudPrivatecatalogproducerV1beta1UndeleteCatalogRequestSchema,
  GoogleCloudPrivatecatalogproducerV1beta1UploadIconRequestSchema,
  GoogleCloudPrivatecatalogproducerV1beta1VersionSchema,
  GoogleIamV1SetIamPolicyRequestSchema,
  GoogleIamV1TestIamPermissionsRequestSchema,
  GoogleLongrunningCancelOperationRequestSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/catalogs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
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
          parent: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/catalogs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GoogleCloudPrivatecatalogproducerV1beta1CatalogSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/operations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta1/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          force: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1beta1/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          updateMask: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GoogleCloudPrivatecatalogproducerV1beta1VersionSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GoogleLongrunningCancelOperationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:copy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GoogleCloudPrivatecatalogproducerV1beta1CopyProductRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:undelete',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        GoogleCloudPrivatecatalogproducerV1beta1UndeleteCatalogRequestSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/associations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:parent/associations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        GoogleCloudPrivatecatalogproducerV1beta1CreateAssociationRequestSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/products',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:parent/products',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GoogleCloudPrivatecatalogproducerV1beta1ProductSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:parent/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GoogleCloudPrivatecatalogproducerV1beta1VersionSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:product/icons:upload',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ product: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GoogleCloudPrivatecatalogproducerV1beta1UploadIconRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          'options.requestedPolicyVersion': Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:resource:setIamPolicy',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GoogleIamV1SetIamPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
