import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyvpcendpointservicepayerresponsibilityModel = {
  GET_ModifyVpcEndpointServicePayerResponsibilityQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ServiceId: t.String(),
    PayerResponsibility: t.Literal('ServiceOwner'),
    Action: t.Literal('ModifyVpcEndpointServicePayerResponsibility'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyVpcEndpointServicePayerResponsibilityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyVpcEndpointServicePayerResponsibilityQuery: t.Object({
    Action: t.Literal('ModifyVpcEndpointServicePayerResponsibility'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyVpcEndpointServicePayerResponsibilityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyvpcendpointservicepayerresponsibilityModel = {
  [k in keyof typeof ActionModifyvpcendpointservicepayerresponsibilityModel]: UnwrapSchema<
    (typeof ActionModifyvpcendpointservicepayerresponsibilityModel)[k]
  >
}
