import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  ClientVpnAuthenticationRequestSchema,
  SecurityGroupIdSchema,
  StringSchema,
  TagSpecificationSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateClientVpnEndpointRouter = t.router({
  getActionCreateClientVpnEndpoint: t.procedure
    .input(
      type({
        ClientCidrBlock: 'string',
        ServerCertificateArn: 'string',
        Authentication: type(ClientVpnAuthenticationRequestSchema).array(),
        ConnectionLogOptions: type({
          'Enabled?': type(BooleanSchema).and(
            type('unknown').describe('Indicates whether connection logging is enabled.'),
          ),
          'CloudwatchLogGroup?': type(StringSchema).and(
            type('unknown').describe(
              'The name of the CloudWatch Logs log group. Required if connection logging is enabled.',
            ),
          ),
          'CloudwatchLogStream?': type(StringSchema).and(
            type('unknown').describe(
              'The name of the CloudWatch Logs log stream to which the connection data is published.',
            ),
          ),
        }).describe('Describes the client connection logging options for the Client VPN endpoint.'),
        'DnsServers?': type(type(StringSchema).and('unknown')).array(),
        'TransportProtocol?': "'tcp' | 'udp'",
        'VpnPort?': 'number.integer',
        'Description?': 'string',
        'SplitTunnel?': 'boolean',
        'DryRun?': 'boolean',
        'ClientToken?': 'string',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'SecurityGroupId?': type(type(SecurityGroupIdSchema).and('unknown')).array(),
        'VpcId?': 'string',
        'SelfServicePortal?': "'enabled' | 'disabled'",
        'ClientConnectOptions?': type({
          'Enabled?': type(BooleanSchema).and(
            type('unknown').describe(
              'Indicates whether client connect options are enabled. The default is <code>false</code> (not enabled).',
            ),
          ),
          'LambdaFunctionArn?': type(StringSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the Lambda function used for connection authorization.',
            ),
          ),
        }).describe(
          'The options for managing connection authorization for new client connections.',
        ),
        'SessionTimeoutHours?': 'number.integer',
        'ClientLoginBannerOptions?': type({
          'Enabled?': type(BooleanSchema).and(
            type('unknown').describe(
              '<p>Enable or disable a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.</p> <p>Valid values: <code>true | false</code> </p> <p>Default value: <code>false</code> </p>',
            ),
          ),
          'BannerText?': type(StringSchema).and(
            type('unknown').describe(
              'Customizable text that will be displayed in a banner on Amazon Web Services provided clients when a VPN session is established. UTF-8 encoded characters only. Maximum of 1400 characters.',
            ),
          ),
        }).describe(
          'Options for enabling a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.',
        ),
        Action: "'CreateClientVpnEndpoint'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateClientVpnEndpoint: t.procedure
    .input(type({ Action: "'CreateClientVpnEndpoint'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
