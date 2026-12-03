import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  StringSchema,
  TagSchema,
  CreateVpnConnectionResultSchema,
  TunnelInsideIpVersionSchema,
  TransitGatewayAttachmentIdSchema,
  CloudWatchLogGroupArnSchema,
  IKEVersionsRequestListValueSchema,
  ResourceTypeSchema,
  Phase1EncryptionAlgorithmsRequestListValueSchema,
  Phase1IntegrityAlgorithmsRequestListValueSchema,
  Phase2EncryptionAlgorithmsRequestListValueSchema,
  Phase2IntegrityAlgorithmsRequestListValueSchema,
} from '../components'

export const actionCreateVpnConnectionHandler = new Hono()
  .get(
    '/#Action=CreateVpnConnection',
    describeRoute({
      operationId: 'GET_CreateVpnConnection',
      description:
        '<p>Creates a VPN connection between an existing virtual private gateway or transit gateway and a customer gateway. The supported connection type is <code>ipsec.1</code>.</p> <p>The response includes information that you need to give to your network administrator to configure your customer gateway.</p> <important> <p>We strongly recommend that you use HTTPS when calling this operation because the response contains sensitive cryptographic information for configuring your customer gateway device.</p> </important> <p>If you decide to shut down your VPN connection for any reason and later create a new VPN connection, you must reconfigure your customer gateway with the new information returned from this call.</p> <p>This is an idempotent operation. If you perform the operation more than once, Amazon EC2 doesn\'t return an error.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateVpnConnectionResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        CustomerGatewayId: v.string(),
        Type: v.string(),
        VpnGatewayId: v.optional(v.string()),
        TransitGatewayId: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Options: v.optional(
          v.pipe(
            v.partial(
              v.object({
                EnableAcceleration: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Indicate whether to enable acceleration for the VPN connection.</p> <p>Default: <code>false</code> </p>',
                    ),
                  ),
                ]),
                StaticRoutesOnly: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Indicate whether the VPN connection uses static routes only. If you are creating a VPN connection for a device that does not support BGP, you must specify <code>true</code>. Use <a>CreateVpnConnectionRoute</a> to create a static route.</p> <p>Default: <code>false</code> </p>',
                    ),
                  ),
                ]),
                TunnelInsideIpVersion: v.intersect([
                  TunnelInsideIpVersionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>Indicate whether the VPN tunnels process IPv4 or IPv6 traffic.</p> <p>Default: <code>ipv4</code> </p>',
                    ),
                  ),
                ]),
                TunnelOptions: v.intersect([
                  v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.pipe(
                        v.partial(
                          v.object({
                            TunnelInsideCidr: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The range of inside IPv4 addresses for the tunnel. Any specified CIDR blocks must be unique across all VPN connections that use the same virtual private gateway. </p> <p>Constraints: A size /30 CIDR block from the <code>169.254.0.0/16</code> range. The following CIDR blocks are reserved and cannot be used:</p> <ul> <li> <p> <code>169.254.0.0/30</code> </p> </li> <li> <p> <code>169.254.1.0/30</code> </p> </li> <li> <p> <code>169.254.2.0/30</code> </p> </li> <li> <p> <code>169.254.3.0/30</code> </p> </li> <li> <p> <code>169.254.4.0/30</code> </p> </li> <li> <p> <code>169.254.5.0/30</code> </p> </li> <li> <p> <code>169.254.169.252/30</code> </p> </li> </ul>',
                                ),
                              ),
                            ]),
                            TunnelInsideIpv6Cidr: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The range of inside IPv6 addresses for the tunnel. Any specified CIDR blocks must be unique across all VPN connections that use the same transit gateway.</p> <p>Constraints: A size /126 CIDR block from the local <code>fd00::/8</code> range.</p>',
                                ),
                              ),
                            ]),
                            PreSharedKey: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The pre-shared key (PSK) to establish initial authentication between the virtual private gateway and customer gateway.</p> <p>Constraints: Allowed characters are alphanumeric characters, periods (.), and underscores (_). Must be between 8 and 64 characters in length and cannot start with zero (0).</p>',
                                ),
                              ),
                            ]),
                            Phase1LifetimeSeconds: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The lifetime for phase 1 of the IKE negotiation, in seconds.</p> <p>Constraints: A value between 900 and 28,800.</p> <p>Default: <code>28800</code> </p>',
                                ),
                              ),
                            ]),
                            Phase2LifetimeSeconds: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The lifetime for phase 2 of the IKE negotiation, in seconds.</p> <p>Constraints: A value between 900 and 3,600. The value must be less than the value for <code>Phase1LifetimeSeconds</code>.</p> <p>Default: <code>3600</code> </p>',
                                ),
                              ),
                            ]),
                            RekeyMarginTimeSeconds: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The margin time, in seconds, before the phase 2 lifetime expires, during which the Amazon Web Services side of the VPN connection performs an IKE rekey. The exact time of the rekey is randomly selected based on the value for <code>RekeyFuzzPercentage</code>.</p> <p>Constraints: A value between 60 and half of <code>Phase2LifetimeSeconds</code>.</p> <p>Default: <code>540</code> </p>',
                                ),
                              ),
                            ]),
                            RekeyFuzzPercentage: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The percentage of the rekey window (determined by <code>RekeyMarginTimeSeconds</code>) during which the rekey time is randomly selected.</p> <p>Constraints: A value between 0 and 100.</p> <p>Default: <code>100</code> </p>',
                                ),
                              ),
                            ]),
                            ReplayWindowSize: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The number of packets in an IKE replay window.</p> <p>Constraints: A value between 64 and 2048.</p> <p>Default: <code>1024</code> </p>',
                                ),
                              ),
                            ]),
                            DPDTimeoutSeconds: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({ type: 'integer' }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The number of seconds after which a DPD timeout occurs.</p> <p>Constraints: A value greater than or equal to 30.</p> <p>Default: <code>30</code> </p>',
                                ),
                              ),
                            ]),
                            DPDTimeoutAction: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The action to take after DPD timeout occurs. Specify <code>restart</code> to restart the IKE initiation. Specify <code>clear</code> to end the IKE session.</p> <p>Valid Values: <code>clear</code> | <code>none</code> | <code>restart</code> </p> <p>Default: <code>clear</code> </p>',
                                ),
                              ),
                            ]),
                            Phase1EncryptionAlgorithms: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.intersect([
                                    Phase1EncryptionAlgorithmsRequestListValueSchema,
                                    v.any(),
                                  ]),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>One or more encryption algorithms that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>AES128</code> | <code>AES256</code> | <code>AES128-GCM-16</code> | <code>AES256-GCM-16</code> </p>',
                                ),
                              ),
                            ]),
                            Phase2EncryptionAlgorithms: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.intersect([
                                    Phase2EncryptionAlgorithmsRequestListValueSchema,
                                    v.any(),
                                  ]),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>One or more encryption algorithms that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>AES128</code> | <code>AES256</code> | <code>AES128-GCM-16</code> | <code>AES256-GCM-16</code> </p>',
                                ),
                              ),
                            ]),
                            Phase1IntegrityAlgorithms: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.intersect([
                                    Phase1IntegrityAlgorithmsRequestListValueSchema,
                                    v.any(),
                                  ]),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>One or more integrity algorithms that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>SHA1</code> | <code>SHA2-256</code> | <code>SHA2-384</code> | <code>SHA2-512</code> </p>',
                                ),
                              ),
                            ]),
                            Phase2IntegrityAlgorithms: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.intersect([
                                    Phase2IntegrityAlgorithmsRequestListValueSchema,
                                    v.any(),
                                  ]),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>One or more integrity algorithms that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>SHA1</code> | <code>SHA2-256</code> | <code>SHA2-384</code> | <code>SHA2-512</code> </p>',
                                ),
                              ),
                            ]),
                            Phase1DHGroupNumbers: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.intersect([
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          Value: v.intersect([
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({ type: 'integer' }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                            ),
                                            v.pipe(
                                              v.any(),
                                              v.description('The Diffie-Hellmann group number.'),
                                            ),
                                          ]),
                                        }),
                                      ),
                                      v.description(
                                        'Specifies a Diffie-Hellman group number for the VPN tunnel for phase 1 IKE negotiations.',
                                      ),
                                    ),
                                    v.any(),
                                  ]),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>2</code> | <code>14</code> | <code>15</code> | <code>16</code> | <code>17</code> | <code>18</code> | <code>19</code> | <code>20</code> | <code>21</code> | <code>22</code> | <code>23</code> | <code>24</code> </p>',
                                ),
                              ),
                            ]),
                            Phase2DHGroupNumbers: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(
                                  v.intersect([
                                    v.pipe(
                                      v.partial(
                                        v.object({
                                          Value: v.intersect([
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^-?(?:0|[1-9]\d*)$/),
                                              v.metadata({ type: 'integer' }),
                                              v.transform((input) => Number(input)),
                                              v.number(),
                                              v.safeInteger(),
                                            ),
                                            v.pipe(
                                              v.any(),
                                              v.description('The Diffie-Hellmann group number.'),
                                            ),
                                          ]),
                                        }),
                                      ),
                                      v.description(
                                        'Specifies a Diffie-Hellman group number for the VPN tunnel for phase 2 IKE negotiations.',
                                      ),
                                    ),
                                    v.any(),
                                  ]),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>2</code> | <code>5</code> | <code>14</code> | <code>15</code> | <code>16</code> | <code>17</code> | <code>18</code> | <code>19</code> | <code>20</code> | <code>21</code> | <code>22</code> | <code>23</code> | <code>24</code> </p>',
                                ),
                              ),
                            ]),
                            IKEVersions: v.intersect([
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.intersect([IKEVersionsRequestListValueSchema, v.any()])),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The IKE versions that are permitted for the VPN tunnel.</p> <p>Valid values: <code>ikev1</code> | <code>ikev2</code> </p>',
                                ),
                              ),
                            ]),
                            StartupAction: v.intersect([
                              StringSchema,
                              v.pipe(
                                v.any(),
                                v.description(
                                  '<p>The action to take when the establishing the tunnel for the VPN connection. By default, your customer gateway device must initiate the IKE negotiation and bring up the tunnel. Specify <code>start</code> for Amazon Web Services to initiate the IKE negotiation.</p> <p>Valid Values: <code>add</code> | <code>start</code> </p> <p>Default: <code>add</code> </p>',
                                ),
                              ),
                            ]),
                            LogOptions: v.intersect([
                              v.pipe(
                                v.partial(
                                  v.object({
                                    CloudWatchLogOptions: v.intersect([
                                      v.pipe(
                                        v.partial(
                                          v.object({
                                            LogEnabled: v.intersect([
                                              v.pipe(
                                                v.string(),
                                                v.regex(
                                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                                ),
                                                v.transform((input) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                                ),
                                              ),
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  '<p>Enable or disable VPN tunnel logging feature. Default value is <code>False</code>.</p> <p>Valid values: <code>True</code> | <code>False</code> </p>',
                                                ),
                                              ),
                                            ]),
                                            LogGroupArn: v.intersect([
                                              CloudWatchLogGroupArnSchema,
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  'The Amazon Resource Name (ARN) of the CloudWatch log group to send logs to.',
                                                ),
                                              ),
                                            ]),
                                            LogOutputFormat: v.intersect([
                                              StringSchema,
                                              v.pipe(
                                                v.any(),
                                                v.description(
                                                  '<p>Set log format. Default format is <code>json</code>.</p> <p>Valid values: <code>json</code> | <code>text</code> </p>',
                                                ),
                                              ),
                                            ]),
                                          }),
                                        ),
                                        v.description(
                                          'Options for sending VPN tunnel logs to CloudWatch.',
                                        ),
                                      ),
                                      v.pipe(
                                        v.any(),
                                        v.description(
                                          'Options for sending VPN tunnel logs to CloudWatch.',
                                        ),
                                      ),
                                    ]),
                                  }),
                                ),
                                v.description('Options for logging VPN tunnel activity.'),
                              ),
                              v.pipe(
                                v.any(),
                                v.description('Options for logging VPN tunnel activity.'),
                              ),
                            ]),
                            EnableTunnelLifecycleControl: v.intersect([
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.pipe(
                                v.any(),
                                v.description(
                                  'Turn on or off tunnel endpoint lifecycle control feature.',
                                ),
                              ),
                            ]),
                          }),
                        ),
                        v.description('The tunnel options for a single VPN tunnel.'),
                      ),
                    ),
                  ),
                  v.pipe(v.any(), v.description('The tunnel options for the VPN connection.')),
                ]),
                LocalIpv4NetworkCidr: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The IPv4 CIDR on the customer gateway (on-premises) side of the VPN connection.</p> <p>Default: <code>0.0.0.0/0</code> </p>',
                    ),
                  ),
                ]),
                RemoteIpv4NetworkCidr: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The IPv4 CIDR on the Amazon Web Services side of the VPN connection.</p> <p>Default: <code>0.0.0.0/0</code> </p>',
                    ),
                  ),
                ]),
                LocalIpv6NetworkCidr: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The IPv6 CIDR on the customer gateway (on-premises) side of the VPN connection.</p> <p>Default: <code>::/0</code> </p>',
                    ),
                  ),
                ]),
                RemoteIpv6NetworkCidr: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The IPv6 CIDR on the Amazon Web Services side of the VPN connection.</p> <p>Default: <code>::/0</code> </p>',
                    ),
                  ),
                ]),
                OutsideIpAddressType: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The type of IPv4 address assigned to the outside interface of the customer gateway device.</p> <p>Valid values: <code>PrivateIpv4</code> | <code>PublicIpv4</code> </p> <p>Default: <code>PublicIpv4</code> </p>',
                    ),
                  ),
                ]),
                TransportTransitGatewayAttachmentId: v.intersect([
                  TransitGatewayAttachmentIdSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      '<p>The transit gateway attachment ID to use for the VPN tunnel.</p> <p>Required if <code>OutsideIpAddressType</code> is set to <code>PrivateIpv4</code>.</p>',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Describes VPN connection options.'),
          ),
        ),
        TagSpecification: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      ResourceType: v.intersect([
                        ResourceTypeSchema,
                        v.pipe(v.any(), v.description('The type of resource to tag on creation.')),
                      ]),
                      Tags: v.intersect([
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(v.intersect([TagSchema, v.any()])),
                        ),
                        v.pipe(v.any(), v.description('The tags to apply to the resource.')),
                      ]),
                    }),
                  ),
                  v.description(
                    "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  ),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        Action: v.literal('CreateVpnConnection'),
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
    '/#Action=CreateVpnConnection',
    describeRoute({
      operationId: 'POST_CreateVpnConnection',
      description:
        '<p>Creates a VPN connection between an existing virtual private gateway or transit gateway and a customer gateway. The supported connection type is <code>ipsec.1</code>.</p> <p>The response includes information that you need to give to your network administrator to configure your customer gateway.</p> <important> <p>We strongly recommend that you use HTTPS when calling this operation because the response contains sensitive cryptographic information for configuring your customer gateway device.</p> </important> <p>If you decide to shut down your VPN connection for any reason and later create a new VPN connection, you must reconfigure your customer gateway with the new information returned from this call.</p> <p>This is an idempotent operation. If you perform the operation more than once, Amazon EC2 doesn\'t return an error.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html">Amazon Web Services Site-to-Site VPN</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateVpnConnectionResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateVpnConnection'), Version: v.literal('2016-11-15') }),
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
