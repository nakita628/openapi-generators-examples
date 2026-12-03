import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyvpcendpointservicepermissionsModel = {
  GET_ModifyVpcEndpointServicePermissionsQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ServiceId: t.String(),
    AddAllowedPrincipals: t.Optional(t.Array(t.String())),
    RemoveAllowedPrincipals: t.Optional(t.Array(t.String())),
    Action: t.Literal('ModifyVpcEndpointServicePermissions'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVpcEndpointServicePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVpcEndpointServicePermissionsQuery: t.Object({
    Action: t.Literal('ModifyVpcEndpointServicePermissions'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVpcEndpointServicePermissionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyvpcendpointservicepermissionsModel = {
  [k in keyof typeof ActionModifyvpcendpointservicepermissionsModel]: UnwrapSchema<
    (typeof ActionModifyvpcendpointservicepermissionsModel)[k]
  >
}
