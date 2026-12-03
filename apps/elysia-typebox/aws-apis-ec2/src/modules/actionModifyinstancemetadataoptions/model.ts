import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyinstancemetadataoptionsModel = {
  GET_ModifyInstanceMetadataOptionsQuery: t.Object({
    InstanceId: t.String(),
    HttpTokens: t.Optional(t.UnionEnum(['optional', 'required'], { default: undefined })),
    HttpPutResponseHopLimit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    HttpEndpoint: t.Optional(t.UnionEnum(['disabled', 'enabled'], { default: undefined })),
    DryRun: t.Optional(t.Boolean()),
    HttpProtocolIpv6: t.Optional(t.UnionEnum(['disabled', 'enabled'], { default: undefined })),
    InstanceMetadataTags: t.Optional(t.UnionEnum(['disabled', 'enabled'], { default: undefined })),
    Action: t.Literal('ModifyInstanceMetadataOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyInstanceMetadataOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyInstanceMetadataOptionsQuery: t.Object({
    Action: t.Literal('ModifyInstanceMetadataOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyInstanceMetadataOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyinstancemetadataoptionsModel = {
  [k in keyof typeof ActionModifyinstancemetadataoptionsModel]: UnwrapSchema<
    (typeof ActionModifyinstancemetadataoptionsModel)[k]
  >
}
