import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  ClientVpnAuthenticationRequestSchema,
  StringSchema,
  TagSpecificationSchema,
} from '../../components/schemas'

export const ActionCreateclientvpnendpointModel = {
  GET_CreateClientVpnEndpointQuery: t.Object({
    ClientCidrBlock: t.String(),
    ServerCertificateArn: t.String(),
    Authentication: t.Array(ClientVpnAuthenticationRequestSchema),
    ConnectionLogOptions: t.ObjectString(
      {
        Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        CloudwatchLogGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        CloudwatchLogStream: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
      },
      {
        description: 'Describes the client connection logging options for the Client VPN endpoint.',
      },
    ),
    DnsServers: t.Optional(t.Array(t.String())),
    TransportProtocol: t.Optional(t.UnionEnum(['tcp', 'udp'], { default: undefined })),
    VpnPort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Description: t.Optional(t.String()),
    SplitTunnel: t.Optional(t.Boolean()),
    DryRun: t.Optional(t.Boolean()),
    ClientToken: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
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
    Action: t.Literal('CreateClientVpnEndpoint'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateClientVpnEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateClientVpnEndpointQuery: t.Object({
    Action: t.Literal('CreateClientVpnEndpoint'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateClientVpnEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateclientvpnendpointModel = {
  [k in keyof typeof ActionCreateclientvpnendpointModel]: UnwrapSchema<
    (typeof ActionCreateclientvpnendpointModel)[k]
  >
}
