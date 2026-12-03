import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  SecurityGroupIdSchema,
  ModifyClientVpnEndpointResultSchema,
} from '../components'

export const actionModifyClientVpnEndpointHandler = new Hono()
  .get(
    '/#Action=ModifyClientVpnEndpoint',
    describeRoute({
      operationId: 'GET_ModifyClientVpnEndpoint',
      description:
        'Modifies the specified Client VPN endpoint. Modifying the DNS server resets existing client connections.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyClientVpnEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ClientVpnEndpointId: 'string',
        'ServerCertificateArn?': 'string',
        'ConnectionLogOptions?': type({
          'Enabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(type('unknown').describe('Indicates whether connection logging is enabled.')),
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
        'DnsServers?': type({
          'CustomDnsServers?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(StringSchema).and('unknown')).array(),
            ),
          ).and(
            type('unknown').describe(
              'The IPv4 address range, in CIDR notation, of the DNS servers to be used. You can specify up to two DNS servers. Ensure that the DNS servers can be reached by the clients. The specified values overwrite the existing values.',
            ),
          ),
          'Enabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe(
              'Indicates whether DNS servers should be used. Specify <code>False</code> to delete the existing DNS servers.',
            ),
          ),
        }).describe('Information about the DNS server to be used.'),
        'VpnPort?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Description?': 'string',
        'SplitTunnel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'SecurityGroupId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(SecurityGroupIdSchema).and('unknown')).array(),
        ),
        'VpcId?': 'string',
        'SelfServicePortal?': "'enabled' | 'disabled'",
        'ClientConnectOptions?': type({
          'Enabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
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
        'SessionTimeoutHours?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ClientLoginBannerOptions?': type({
          'Enabled?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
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
        Action: "'ModifyClientVpnEndpoint'",
        Version: "'2016-11-15'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyClientVpnEndpoint',
    describeRoute({
      operationId: 'POST_ModifyClientVpnEndpoint',
      description:
        'Modifies the specified Client VPN endpoint. Modifying the DNS server resets existing client connections.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyClientVpnEndpointResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyClientVpnEndpoint'", Version: "'2016-11-15'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
