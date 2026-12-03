import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  SecurityGroupIdSchema,
  CreateClientVpnEndpointResultSchema,
  ClientVpnAuthenticationRequestSchema,
  TagSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateClientVpnEndpointHandler = new Hono()
  .get(
    '/#Action=CreateClientVpnEndpoint',
    describeRoute({
      operationId: 'GET_CreateClientVpnEndpoint',
      description:
        'Creates a Client VPN endpoint. A Client VPN endpoint is the resource you create and configure to enable and manage client VPN sessions. It is the destination endpoint at which all client VPN sessions are terminated.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateClientVpnEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ClientCidrBlock: 'string',
        ServerCertificateArn: 'string',
        Authentication: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ClientVpnAuthenticationRequestSchema).array(),
        ),
        ConnectionLogOptions: type({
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
        'DnsServers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'TransportProtocol?': "'tcp' | 'udp'",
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
        'ClientToken?': 'string',
        'TagSpecification?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'ResourceType?': type(ResourceTypeSchema).and(
                  type('unknown').describe('The type of resource to tag on creation.'),
                ),
                'Tags?': type(
                  type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(type(TagSchema).and('unknown')).array(),
                  ),
                ).and(type('unknown').describe('The tags to apply to the resource.')),
              }).describe(
                "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
              ),
            ).and('unknown'),
          ).array(),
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
        Action: "'CreateClientVpnEndpoint'",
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
    '/#Action=CreateClientVpnEndpoint',
    describeRoute({
      operationId: 'POST_CreateClientVpnEndpoint',
      description:
        'Creates a Client VPN endpoint. A Client VPN endpoint is the resource you create and configure to enable and manage client VPN sessions. It is the destination endpoint at which all client VPN sessions are terminated.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateClientVpnEndpointResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'CreateClientVpnEndpoint'", Version: "'2016-11-15'" })),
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
