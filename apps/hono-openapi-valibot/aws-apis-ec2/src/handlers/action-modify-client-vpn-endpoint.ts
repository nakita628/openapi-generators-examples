import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ClientVpnEndpointId: v.string(),
        ServerCertificateArn: v.optional(v.string()),
        ConnectionLogOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description('Indicates whether connection logging is enabled.'),
                  ),
                ]),
                CloudwatchLogGroup: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the CloudWatch Logs log group. Required if connection logging is enabled.',
                    ),
                  ),
                ]),
                CloudwatchLogStream: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the CloudWatch Logs log stream to which the connection data is published.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Describes the client connection logging options for the Client VPN endpoint.',
            ),
          ),
        ),
        DnsServers: v.optional(
          v.pipe(
            v.partial(
              v.object({
                CustomDnsServers: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(v.intersect([StringSchema, v.any()])),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The IPv4 address range, in CIDR notation, of the DNS servers to be used. You can specify up to two DNS servers. Ensure that the DNS servers can be reached by the clients. The specified values overwrite the existing values.',
                    ),
                  ),
                ]),
                Enabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether DNS servers should be used. Specify <code>False</code> to delete the existing DNS servers.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about the DNS server to be used.'),
          ),
        ),
        VpnPort: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Description: v.optional(v.string()),
        SplitTunnel: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        SecurityGroupId: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([SecurityGroupIdSchema, v.any()])),
          ),
        ),
        VpcId: v.optional(v.string()),
        SelfServicePortal: v.optional(v.picklist(['enabled', 'disabled'])),
        ClientConnectOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates whether client connect options are enabled. The default is <code>false</code> (not enabled).',
                    ),
                  ),
                ]),
                LambdaFunctionArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of the Lambda function used for connection authorization.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The options for managing connection authorization for new client connections.',
            ),
          ),
        ),
        SessionTimeoutHours: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ClientLoginBannerOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Enable or disable a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.</p> <p>Valid values: <code>true | false</code> </p> <p>Default value: <code>false</code> </p>',
                    ),
                  ),
                ]),
                BannerText: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Customizable text that will be displayed in a banner on Amazon Web Services provided clients when a VPN session is established. UTF-8 encoded characters only. Maximum of 1400 characters.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Options for enabling a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.',
            ),
          ),
        ),
        Action: v.literal('ModifyClientVpnEndpoint'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({ Action: v.literal('ModifyClientVpnEndpoint'), Version: v.literal('2016-11-15') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
