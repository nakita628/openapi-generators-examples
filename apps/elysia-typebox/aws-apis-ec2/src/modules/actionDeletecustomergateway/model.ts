import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletecustomergatewayModel = {
  GET_DeleteCustomerGatewayQuery: t.Object({
    CustomerGatewayId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DeleteCustomerGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteCustomerGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteCustomerGatewayQuery: t.Object({
    Action: t.Literal('DeleteCustomerGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteCustomerGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletecustomergatewayModel = {
  [k in keyof typeof ActionDeletecustomergatewayModel]: UnwrapSchema<
    (typeof ActionDeletecustomergatewayModel)[k]
  >
}
