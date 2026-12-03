import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreatecustomergatewayModel = {
  GET_CreateCustomerGatewayQuery: t.Object({
    BgpAsn: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    PublicIp: t.Optional(t.String()),
    CertificateArn: t.Optional(t.String()),
    Type: t.Literal('ipsec.1'),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DeviceName: t.Optional(t.String()),
    IpAddress: t.Optional(t.String()),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateCustomerGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateCustomerGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateCustomerGatewayQuery: t.Object({
    Action: t.Literal('CreateCustomerGateway'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateCustomerGatewayHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatecustomergatewayModel = {
  [k in keyof typeof ActionCreatecustomergatewayModel]: UnwrapSchema<
    (typeof ActionCreatecustomergatewayModel)[k]
  >
}
