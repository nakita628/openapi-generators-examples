import { t, type UnwrapSchema } from 'elysia'

export const ActionStartvpcendpointserviceprivatednsverificationModel = {
  GET_StartVpcEndpointServicePrivateDnsVerificationQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ServiceId: t.String(),
    Action: t.Literal('StartVpcEndpointServicePrivateDnsVerification'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_StartVpcEndpointServicePrivateDnsVerificationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_StartVpcEndpointServicePrivateDnsVerificationQuery: t.Object({
    Action: t.Literal('StartVpcEndpointServicePrivateDnsVerification'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_StartVpcEndpointServicePrivateDnsVerificationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionStartvpcendpointserviceprivatednsverificationModel = {
  [k in keyof typeof ActionStartvpcendpointserviceprivatednsverificationModel]: UnwrapSchema<
    (typeof ActionStartvpcendpointserviceprivatednsverificationModel)[k]
  >
}
