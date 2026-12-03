import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BindDeviceToGatewayRequestSchema,
  DeviceSchema,
  DeviceRegistrySchema,
  GetIamPolicyRequestSchema,
  ModifyCloudToDeviceConfigRequestSchema,
  SendCommandToDeviceRequestSchema,
  SetIamPolicyRequestSchema,
  TestIamPermissionsRequestSchema,
  UnbindDeviceFromGatewayRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        fieldMask: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        updateMask: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', DeviceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:name/configVersions',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        numVersions: Type.Optional(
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
  .get(
    '/v1/:name/states',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        numStates: Type.Optional(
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
    '/v1/:name:modifyCloudToDeviceConfig',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', ModifyCloudToDeviceConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:name:sendCommandToDevice',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', SendCommandToDeviceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/devices',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
        deviceIds: Type.Optional(Type.Array(Type.String())),
        deviceNumIds: Type.Optional(Type.Array(Type.String())),
        fieldMask: Type.Optional(Type.String()),
        'gatewayListOptions.associationsDeviceId': Type.Optional(Type.String()),
        'gatewayListOptions.associationsGatewayId': Type.Optional(Type.String()),
        'gatewayListOptions.gatewayType': Type.Optional(
          Type.Union([
            Type.Literal('GATEWAY_TYPE_UNSPECIFIED'),
            Type.Literal('GATEWAY'),
            Type.Literal('NON_GATEWAY'),
          ]),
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
    '/v1/:parent/devices',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', DeviceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:parent/registries',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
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
    '/v1/:parent/registries',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', DeviceRegistrySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:parent:bindDeviceToGateway',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', BindDeviceToGatewayRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:parent:unbindDeviceFromGateway',
    tbValidator('param', Type.Object({ parent: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', UnbindDeviceFromGatewayRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:resource:getIamPolicy',
    tbValidator('param', Type.Object({ resource: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', GetIamPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:resource:setIamPolicy',
    tbValidator('param', Type.Object({ resource: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', SetIamPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:resource:testIamPermissions',
    tbValidator('param', Type.Object({ resource: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
        access_token: Type.Optional(Type.String()),
        alt: Type.Optional(
          Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
        ),
        callback: Type.Optional(Type.String()),
        fields: Type.Optional(Type.String()),
        key: Type.Optional(Type.String()),
        oauth_token: Type.Optional(Type.String()),
        prettyPrint: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        quotaUser: Type.Optional(Type.String()),
        upload_protocol: Type.Optional(Type.String()),
        uploadType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator('json', TestIamPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
