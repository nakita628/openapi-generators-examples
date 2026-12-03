import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ClientVpnEndpointId: z.string(),
        ServerCertificateArn: z.string().exactOptional(),
        ConnectionLogOptions: z
          .object({
            Enabled: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Indicates whether connection logging is enabled.' }),
              )
              .exactOptional(),
            CloudwatchLogGroup: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the CloudWatch Logs log group. Required if connection logging is enabled.',
                  }),
              )
              .exactOptional(),
            CloudwatchLogStream: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the CloudWatch Logs log stream to which the connection data is published.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes the client connection logging options for the Client VPN endpoint.',
          })
          .exactOptional(),
        DnsServers: z
          .object({
            CustomDnsServers: z
              .intersection(
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.intersection(StringSchema, z.any())),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'The IPv4 address range, in CIDR notation, of the DNS servers to be used. You can specify up to two DNS servers. Ensure that the DNS servers can be reached by the clients. The specified values overwrite the existing values.',
                  }),
              )
              .exactOptional(),
            Enabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether DNS servers should be used. Specify <code>False</code> to delete the existing DNS servers.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Information about the DNS server to be used.' })
          .exactOptional(),
        VpnPort: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Description: z.string().exactOptional(),
        SplitTunnel: z.stringbool().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        SecurityGroupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SecurityGroupIdSchema, z.any())),
          )
          .exactOptional(),
        VpcId: z.string().exactOptional(),
        SelfServicePortal: z.enum(['enabled', 'disabled']).exactOptional(),
        ClientConnectOptions: z
          .object({
            Enabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether client connect options are enabled. The default is <code>false</code> (not enabled).',
                  }),
              )
              .exactOptional(),
            LambdaFunctionArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the Lambda function used for connection authorization.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The options for managing connection authorization for new client connections.',
          })
          .exactOptional(),
        SessionTimeoutHours: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ClientLoginBannerOptions: z
          .object({
            Enabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      '<p>Enable or disable a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.</p> <p>Valid values: <code>true | false</code> </p> <p>Default value: <code>false</code> </p>',
                  }),
              )
              .exactOptional(),
            BannerText: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Customizable text that will be displayed in a banner on Amazon Web Services provided clients when a VPN session is established. UTF-8 encoded characters only. Maximum of 1400 characters.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options for enabling a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.',
          })
          .exactOptional(),
        Action: z.literal('ModifyClientVpnEndpoint'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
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
    validator(
      'query',
      z.object({ Action: z.literal('ModifyClientVpnEndpoint'), Version: z.literal('2016-11-15') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
