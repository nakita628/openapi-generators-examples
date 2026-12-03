import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  GoogleCloudServicebrokerV1beta1BindingSchema,
  GoogleCloudServicebrokerV1beta1BrokerSchema,
  GoogleCloudServicebrokerV1beta1ServiceInstanceSchema,
  GoogleIamV1SetIamPolicyRequestSchema,
  GoogleIamV1TestIamPermissionsRequestSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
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
          planId: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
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
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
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
          acceptsIncomplete: Schema.optionalKey(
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
          planId: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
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
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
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
          acceptsIncomplete: Schema.optionalKey(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GoogleCloudServicebrokerV1beta1ServiceInstanceSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:name/last_operation',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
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
          operation: Schema.optionalKey(Schema.String),
          planId: Schema.optionalKey(Schema.String),
          serviceId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/bindings',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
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
    '/v1beta1/:parent/brokers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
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
    '/v1beta1/:parent/brokers',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GoogleCloudServicebrokerV1beta1BrokerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/instances',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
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
  .put(
    '/v1beta1/:parent/service_bindings/:binding_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ parent: Schema.String, binding_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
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
          acceptsIncomplete: Schema.optionalKey(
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
    sValidator('json', Schema.toStandardSchemaV1(GoogleCloudServicebrokerV1beta1BindingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/v2/catalog',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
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
  .put(
    '/v1beta1/:parent/v2/service_instances/:instance_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ parent: Schema.String, instance_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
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
          acceptsIncomplete: Schema.optionalKey(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(GoogleCloudServicebrokerV1beta1ServiceInstanceSchema),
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
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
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
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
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
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('json')),
          ),
          access_token: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          quotaUser: Schema.optionalKey(Schema.String),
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
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(GoogleIamV1TestIamPermissionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
