import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        callback: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
            default: 'json',
          }),
        ),
        access_token: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        quotaUser: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        planId: Type.Optional(Type.String()),
        serviceId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta1/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        callback: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
            default: 'json',
          }),
        ),
        access_token: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        quotaUser: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        acceptsIncomplete: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        planId: Type.Optional(Type.String()),
        serviceId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1beta1/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        callback: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
            default: 'json',
          }),
        ),
        access_token: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        quotaUser: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        acceptsIncomplete: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', GoogleCloudServicebrokerV1beta1ServiceInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:name/last_operation',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        callback: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
            default: 'json',
          }),
        ),
        access_token: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        quotaUser: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        operation: Type.Optional(Type.String()),
        planId: Type.Optional(Type.String()),
        serviceId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/bindings',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        callback: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
            default: 'json',
          }),
        ),
        access_token: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        quotaUser: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/brokers',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        callback: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
            default: 'json',
          }),
        ),
        access_token: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        quotaUser: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:parent/brokers',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        callback: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
            default: 'json',
          }),
        ),
        access_token: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        quotaUser: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', GoogleCloudServicebrokerV1beta1BrokerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/instances',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        callback: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
            default: 'json',
          }),
        ),
        access_token: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        quotaUser: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1beta1/:parent/service_bindings/:binding_id',
    tbValidator('param', Type.Object({ parent: Type.String(), binding_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        callback: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
            default: 'json',
          }),
        ),
        access_token: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        quotaUser: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        acceptsIncomplete: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', GoogleCloudServicebrokerV1beta1BindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/v2/catalog',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        callback: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
            default: 'json',
          }),
        ),
        access_token: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        quotaUser: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageToken: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1beta1/:parent/v2/service_instances/:instance_id',
    tbValidator('param', Type.Object({ parent: Type.String(), instance_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        callback: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
            default: 'json',
          }),
        ),
        access_token: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        quotaUser: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        acceptsIncomplete: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', GoogleCloudServicebrokerV1beta1ServiceInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    tbValidator('param', Type.Object({ resource: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        callback: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
            default: 'json',
          }),
        ),
        access_token: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        quotaUser: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'options.requestedPolicyVersion': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:resource:setIamPolicy',
    tbValidator('param', Type.Object({ resource: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        callback: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
            default: 'json',
          }),
        ),
        access_token: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        quotaUser: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', GoogleIamV1SetIamPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    tbValidator('param', Type.Object({ resource: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fields: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        callback: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')], {
            default: 'json',
          }),
        ),
        access_token: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        quotaUser: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator('json', GoogleIamV1TestIamPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
