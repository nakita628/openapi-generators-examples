import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'

export const ActionModifyclientvpnendpointModel = {
  GET_ModifyClientVpnEndpointQuery: t.Object({
    ClientVpnEndpointId: t.String(),
    ServerCertificateArn: t.Optional(t.String()),
    ConnectionLogOptions: t.Optional(
      t.ObjectString(
        {
          Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          CloudwatchLogGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          CloudwatchLogStream: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'Describes the client connection logging options for the Client VPN endpoint.',
        },
      ),
    ),
    DnsServers: t.Optional(
      t.ObjectString(
        {
          CustomDnsServers: t.Optional(t.Intersect([ValueStringListSchema, t.Unknown()])),
          Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        { description: 'Information about the DNS server to be used.' },
      ),
    ),
    VpnPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Description: t.Optional(t.String()),
    SplitTunnel: t.Optional(t.Boolean()),
    DryRun: t.Optional(t.Boolean()),
    SecurityGroupId: t.Optional(t.Array(t.String())),
    VpcId: t.Optional(t.String()),
    SelfServicePortal: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    ClientConnectOptions: t.Optional(
      t.ObjectString(
        {
          Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          LambdaFunctionArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'The options for managing connection authorization for new client connections.',
        },
      ),
    ),
    SessionTimeoutHours: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ClientLoginBannerOptions: t.Optional(
      t.ObjectString(
        {
          Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          BannerText: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'Options for enabling a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.',
        },
      ),
    ),
    Action: t.Literal('ModifyClientVpnEndpoint'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyClientVpnEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyClientVpnEndpointQuery: t.Object({
    Action: t.Literal('ModifyClientVpnEndpoint'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyClientVpnEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyclientvpnendpointModel = {
  [k in keyof typeof ActionModifyclientvpnendpointModel]: UnwrapSchema<
    (typeof ActionModifyclientvpnendpointModel)[k]
  >
}
