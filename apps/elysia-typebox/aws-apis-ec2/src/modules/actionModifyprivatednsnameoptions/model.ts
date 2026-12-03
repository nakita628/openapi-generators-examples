import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyprivatednsnameoptionsModel = {
  GET_ModifyPrivateDnsNameOptionsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    InstanceId: t.String(),
    PrivateDnsHostnameType: t.Optional(
      t.UnionEnum(['ip-name', 'resource-name'], { default: undefined }),
    ),
    EnableResourceNameDnsARecord: t.Optional(t.Boolean()),
    EnableResourceNameDnsAAAARecord: t.Optional(t.Boolean()),
    Action: t.Literal('ModifyPrivateDnsNameOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyPrivateDnsNameOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyPrivateDnsNameOptionsQuery: t.Object({
    Action: t.Literal('ModifyPrivateDnsNameOptions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyPrivateDnsNameOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyprivatednsnameoptionsModel = {
  [k in keyof typeof ActionModifyprivatednsnameoptionsModel]: UnwrapSchema<
    (typeof ActionModifyprivatednsnameoptionsModel)[k]
  >
}
