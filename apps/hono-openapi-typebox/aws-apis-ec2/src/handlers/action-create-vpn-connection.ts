import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagSpecificationSchema,
  StringSchema,
  CreateVpnConnectionResultSchema,
  TunnelInsideIpVersionSchema,
  TransitGatewayAttachmentIdSchema,
  Phase1EncryptionAlgorithmsRequestListSchema,
  Phase2EncryptionAlgorithmsRequestListSchema,
  Phase1IntegrityAlgorithmsRequestListSchema,
  Phase2IntegrityAlgorithmsRequestListSchema,
  IKEVersionsRequestListSchema,
  CloudWatchLogGroupArnSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateVpnConnectionResultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          CustomerGatewayId: Type.String(),
          Type: Type.String(),
          VpnGatewayId: Type.Optional(Type.String()),
          TransitGatewayId: Type.Optional(Type.String()),
          DryRun: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Options: Type.Optional(
            Type.Object(
              {
                EnableAcceleration: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Any({
                      description:
                        '<p>Indicate whether to enable acceleration for the VPN connection.</p> <p>Default: <code>false</code> </p>',
                    }),
                  ]),
                ),
                StaticRoutesOnly: Type.Optional(
                  Type.Intersect([
                    Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    Type.Any({
                      description:
                        '<p>Indicate whether the VPN connection uses static routes only. If you are creating a VPN connection for a device that does not support BGP, you must specify <code>true</code>. Use <a>CreateVpnConnectionRoute</a> to create a static route.</p> <p>Default: <code>false</code> </p>',
                    }),
                  ]),
                ),
                TunnelInsideIpVersion: Type.Optional(
                  Type.Intersect([
                    TunnelInsideIpVersionSchema,
                    Type.Any({
                      description:
                        '<p>Indicate whether the VPN tunnels process IPv4 or IPv6 traffic.</p> <p>Default: <code>ipv4</code> </p>',
                    }),
                  ]),
                ),
                TunnelOptions: Type.Optional(
                  Type.Intersect([
                    Type.Array(
                      Type.Object(
                        {
                          TunnelInsideCidr: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({
                                description:
                                  '<p>The range of inside IPv4 addresses for the tunnel. Any specified CIDR blocks must be unique across all VPN connections that use the same virtual private gateway. </p> <p>Constraints: A size /30 CIDR block from the <code>169.254.0.0/16</code> range. The following CIDR blocks are reserved and cannot be used:</p> <ul> <li> <p> <code>169.254.0.0/30</code> </p> </li> <li> <p> <code>169.254.1.0/30</code> </p> </li> <li> <p> <code>169.254.2.0/30</code> </p> </li> <li> <p> <code>169.254.3.0/30</code> </p> </li> <li> <p> <code>169.254.4.0/30</code> </p> </li> <li> <p> <code>169.254.5.0/30</code> </p> </li> <li> <p> <code>169.254.169.252/30</code> </p> </li> </ul>',
                              }),
                            ]),
                          ),
                          TunnelInsideIpv6Cidr: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({
                                description:
                                  '<p>The range of inside IPv6 addresses for the tunnel. Any specified CIDR blocks must be unique across all VPN connections that use the same transit gateway.</p> <p>Constraints: A size /126 CIDR block from the local <code>fd00::/8</code> range.</p>',
                              }),
                            ]),
                          ),
                          PreSharedKey: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({
                                description:
                                  '<p>The pre-shared key (PSK) to establish initial authentication between the virtual private gateway and customer gateway.</p> <p>Constraints: Allowed characters are alphanumeric characters, periods (.), and underscores (_). Must be between 8 and 64 characters in length and cannot start with zero (0).</p>',
                              }),
                            ]),
                          ),
                          Phase1LifetimeSeconds: Type.Optional(
                            Type.Intersect([
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              Type.Any({
                                description:
                                  '<p>The lifetime for phase 1 of the IKE negotiation, in seconds.</p> <p>Constraints: A value between 900 and 28,800.</p> <p>Default: <code>28800</code> </p>',
                              }),
                            ]),
                          ),
                          Phase2LifetimeSeconds: Type.Optional(
                            Type.Intersect([
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              Type.Any({
                                description:
                                  '<p>The lifetime for phase 2 of the IKE negotiation, in seconds.</p> <p>Constraints: A value between 900 and 3,600. The value must be less than the value for <code>Phase1LifetimeSeconds</code>.</p> <p>Default: <code>3600</code> </p>',
                              }),
                            ]),
                          ),
                          RekeyMarginTimeSeconds: Type.Optional(
                            Type.Intersect([
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              Type.Any({
                                description:
                                  '<p>The margin time, in seconds, before the phase 2 lifetime expires, during which the Amazon Web Services side of the VPN connection performs an IKE rekey. The exact time of the rekey is randomly selected based on the value for <code>RekeyFuzzPercentage</code>.</p> <p>Constraints: A value between 60 and half of <code>Phase2LifetimeSeconds</code>.</p> <p>Default: <code>540</code> </p>',
                              }),
                            ]),
                          ),
                          RekeyFuzzPercentage: Type.Optional(
                            Type.Intersect([
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              Type.Any({
                                description:
                                  '<p>The percentage of the rekey window (determined by <code>RekeyMarginTimeSeconds</code>) during which the rekey time is randomly selected.</p> <p>Constraints: A value between 0 and 100.</p> <p>Default: <code>100</code> </p>',
                              }),
                            ]),
                          ),
                          ReplayWindowSize: Type.Optional(
                            Type.Intersect([
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              Type.Any({
                                description:
                                  '<p>The number of packets in an IKE replay window.</p> <p>Constraints: A value between 64 and 2048.</p> <p>Default: <code>1024</code> </p>',
                              }),
                            ]),
                          ),
                          DPDTimeoutSeconds: Type.Optional(
                            Type.Intersect([
                              Codec(
                                Type.Refine(
                                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                  (value) => Number.isSafeInteger(Number(value)),
                                  () => 'must be a safe integer',
                                ),
                              )
                                .Decode((value) => Number(value))
                                .Encode((value) => String(value)),
                              Type.Any({
                                description:
                                  '<p>The number of seconds after which a DPD timeout occurs.</p> <p>Constraints: A value greater than or equal to 30.</p> <p>Default: <code>30</code> </p>',
                              }),
                            ]),
                          ),
                          DPDTimeoutAction: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({
                                description:
                                  '<p>The action to take after DPD timeout occurs. Specify <code>restart</code> to restart the IKE initiation. Specify <code>clear</code> to end the IKE session.</p> <p>Valid Values: <code>clear</code> | <code>none</code> | <code>restart</code> </p> <p>Default: <code>clear</code> </p>',
                              }),
                            ]),
                          ),
                          Phase1EncryptionAlgorithms: Type.Optional(
                            Type.Intersect([
                              Phase1EncryptionAlgorithmsRequestListSchema,
                              Type.Any({
                                description:
                                  '<p>One or more encryption algorithms that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>AES128</code> | <code>AES256</code> | <code>AES128-GCM-16</code> | <code>AES256-GCM-16</code> </p>',
                              }),
                            ]),
                          ),
                          Phase2EncryptionAlgorithms: Type.Optional(
                            Type.Intersect([
                              Phase2EncryptionAlgorithmsRequestListSchema,
                              Type.Any({
                                description:
                                  '<p>One or more encryption algorithms that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>AES128</code> | <code>AES256</code> | <code>AES128-GCM-16</code> | <code>AES256-GCM-16</code> </p>',
                              }),
                            ]),
                          ),
                          Phase1IntegrityAlgorithms: Type.Optional(
                            Type.Intersect([
                              Phase1IntegrityAlgorithmsRequestListSchema,
                              Type.Any({
                                description:
                                  '<p>One or more integrity algorithms that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>SHA1</code> | <code>SHA2-256</code> | <code>SHA2-384</code> | <code>SHA2-512</code> </p>',
                              }),
                            ]),
                          ),
                          Phase2IntegrityAlgorithms: Type.Optional(
                            Type.Intersect([
                              Phase2IntegrityAlgorithmsRequestListSchema,
                              Type.Any({
                                description:
                                  '<p>One or more integrity algorithms that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>SHA1</code> | <code>SHA2-256</code> | <code>SHA2-384</code> | <code>SHA2-512</code> </p>',
                              }),
                            ]),
                          ),
                          Phase1DHGroupNumbers: Type.Optional(
                            Type.Intersect([
                              Type.Array(
                                Type.Intersect([
                                  Type.Object(
                                    {
                                      Value: Type.Optional(
                                        Type.Intersect([
                                          Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          Type.Any({
                                            description: 'The Diffie-Hellmann group number.',
                                          }),
                                        ]),
                                      ),
                                    },
                                    {
                                      description:
                                        'Specifies a Diffie-Hellman group number for the VPN tunnel for phase 1 IKE negotiations.',
                                    },
                                  ),
                                  Type.Any(),
                                ]),
                              ),
                              Type.Any({
                                description:
                                  '<p>One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>2</code> | <code>14</code> | <code>15</code> | <code>16</code> | <code>17</code> | <code>18</code> | <code>19</code> | <code>20</code> | <code>21</code> | <code>22</code> | <code>23</code> | <code>24</code> </p>',
                              }),
                            ]),
                          ),
                          Phase2DHGroupNumbers: Type.Optional(
                            Type.Intersect([
                              Type.Array(
                                Type.Intersect([
                                  Type.Object(
                                    {
                                      Value: Type.Optional(
                                        Type.Intersect([
                                          Codec(
                                            Type.Refine(
                                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                              (value) => Number.isSafeInteger(Number(value)),
                                              () => 'must be a safe integer',
                                            ),
                                          )
                                            .Decode((value) => Number(value))
                                            .Encode((value) => String(value)),
                                          Type.Any({
                                            description: 'The Diffie-Hellmann group number.',
                                          }),
                                        ]),
                                      ),
                                    },
                                    {
                                      description:
                                        'Specifies a Diffie-Hellman group number for the VPN tunnel for phase 2 IKE negotiations.',
                                    },
                                  ),
                                  Type.Any(),
                                ]),
                              ),
                              Type.Any({
                                description:
                                  '<p>One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>2</code> | <code>5</code> | <code>14</code> | <code>15</code> | <code>16</code> | <code>17</code> | <code>18</code> | <code>19</code> | <code>20</code> | <code>21</code> | <code>22</code> | <code>23</code> | <code>24</code> </p>',
                              }),
                            ]),
                          ),
                          IKEVersions: Type.Optional(
                            Type.Intersect([
                              IKEVersionsRequestListSchema,
                              Type.Any({
                                description:
                                  '<p>The IKE versions that are permitted for the VPN tunnel.</p> <p>Valid values: <code>ikev1</code> | <code>ikev2</code> </p>',
                              }),
                            ]),
                          ),
                          StartupAction: Type.Optional(
                            Type.Intersect([
                              StringSchema,
                              Type.Any({
                                description:
                                  '<p>The action to take when the establishing the tunnel for the VPN connection. By default, your customer gateway device must initiate the IKE negotiation and bring up the tunnel. Specify <code>start</code> for Amazon Web Services to initiate the IKE negotiation.</p> <p>Valid Values: <code>add</code> | <code>start</code> </p> <p>Default: <code>add</code> </p>',
                              }),
                            ]),
                          ),
                          LogOptions: Type.Optional(
                            Type.Intersect([
                              Type.Object(
                                {
                                  CloudWatchLogOptions: Type.Optional(
                                    Type.Intersect([
                                      Type.Object(
                                        {
                                          LogEnabled: Type.Optional(
                                            Type.Intersect([
                                              Codec(
                                                Type.String({
                                                  pattern:
                                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                                }),
                                              )
                                                .Decode((value) =>
                                                  /^(?:true|1|yes|on|y|enabled)$/i.test(value),
                                                )
                                                .Encode((value) => (value ? 'true' : 'false')),
                                              Type.Any({
                                                description:
                                                  '<p>Enable or disable VPN tunnel logging feature. Default value is <code>False</code>.</p> <p>Valid values: <code>True</code> | <code>False</code> </p>',
                                              }),
                                            ]),
                                          ),
                                          LogGroupArn: Type.Optional(
                                            Type.Intersect([
                                              CloudWatchLogGroupArnSchema,
                                              Type.Any({
                                                description:
                                                  'The Amazon Resource Name (ARN) of the CloudWatch log group to send logs to.',
                                              }),
                                            ]),
                                          ),
                                          LogOutputFormat: Type.Optional(
                                            Type.Intersect([
                                              StringSchema,
                                              Type.Any({
                                                description:
                                                  '<p>Set log format. Default format is <code>json</code>.</p> <p>Valid values: <code>json</code> | <code>text</code> </p>',
                                              }),
                                            ]),
                                          ),
                                        },
                                        {
                                          description:
                                            'Options for sending VPN tunnel logs to CloudWatch.',
                                        },
                                      ),
                                      Type.Any({
                                        description:
                                          'Options for sending VPN tunnel logs to CloudWatch.',
                                      }),
                                    ]),
                                  ),
                                },
                                { description: 'Options for logging VPN tunnel activity.' },
                              ),
                              Type.Any({ description: 'Options for logging VPN tunnel activity.' }),
                            ]),
                          ),
                          EnableTunnelLifecycleControl: Type.Optional(
                            Type.Intersect([
                              Codec(
                                Type.String({
                                  pattern:
                                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                }),
                              )
                                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                .Encode((value) => (value ? 'true' : 'false')),
                              Type.Any({
                                description:
                                  'Turn on or off tunnel endpoint lifecycle control feature.',
                              }),
                            ]),
                          ),
                        },
                        { description: 'The tunnel options for a single VPN tunnel.' },
                      ),
                    ),
                    Type.Any({ description: 'The tunnel options for the VPN connection.' }),
                  ]),
                ),
                LocalIpv4NetworkCidr: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>The IPv4 CIDR on the customer gateway (on-premises) side of the VPN connection.</p> <p>Default: <code>0.0.0.0/0</code> </p>',
                    }),
                  ]),
                ),
                RemoteIpv4NetworkCidr: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>The IPv4 CIDR on the Amazon Web Services side of the VPN connection.</p> <p>Default: <code>0.0.0.0/0</code> </p>',
                    }),
                  ]),
                ),
                LocalIpv6NetworkCidr: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>The IPv6 CIDR on the customer gateway (on-premises) side of the VPN connection.</p> <p>Default: <code>::/0</code> </p>',
                    }),
                  ]),
                ),
                RemoteIpv6NetworkCidr: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>The IPv6 CIDR on the Amazon Web Services side of the VPN connection.</p> <p>Default: <code>::/0</code> </p>',
                    }),
                  ]),
                ),
                OutsideIpAddressType: Type.Optional(
                  Type.Intersect([
                    StringSchema,
                    Type.Any({
                      description:
                        '<p>The type of IPv4 address assigned to the outside interface of the customer gateway device.</p> <p>Valid values: <code>PrivateIpv4</code> | <code>PublicIpv4</code> </p> <p>Default: <code>PublicIpv4</code> </p>',
                    }),
                  ]),
                ),
                TransportTransitGatewayAttachmentId: Type.Optional(
                  Type.Intersect([
                    TransitGatewayAttachmentIdSchema,
                    Type.Any({
                      description:
                        '<p>The transit gateway attachment ID to use for the VPN tunnel.</p> <p>Required if <code>OutsideIpAddressType</code> is set to <code>PrivateIpv4</code>.</p>',
                    }),
                  ]),
                ),
              },
              { description: 'Describes VPN connection options.' },
            ),
          ),
          TagSpecification: Type.Optional(
            Type.Array(Type.Intersect([TagSpecificationSchema, Type.Any()])),
          ),
          Action: Type.Literal('CreateVpnConnection'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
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
          content: {
            'text/xml': { schema: resolver(toStandardSchemaV1(CreateVpnConnectionResultSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('CreateVpnConnection'),
          Version: Type.Literal('2016-11-15'),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'x-amz-content-sha256': Type.Optional(Type.String()),
          'x-amz-date': Type.Optional(Type.String()),
          'x-amz-algorithm': Type.Optional(Type.String()),
          'x-amz-credential': Type.Optional(Type.String()),
          'x-amz-security-token': Type.Optional(Type.String()),
          'x-amz-signature': Type.Optional(Type.String()),
          'x-amz-signedheaders': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
