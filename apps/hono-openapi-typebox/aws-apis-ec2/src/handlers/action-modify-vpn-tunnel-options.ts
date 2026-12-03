import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  StringSchema,
  ModifyVpnTunnelOptionsResultSchema,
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

export const actionModifyVpnTunnelOptionsHandler = new Hono()
  .get(
    '/#Action=ModifyVpnTunnelOptions',
    describeRoute({
      operationId: 'GET_ModifyVpnTunnelOptions',
      description:
        'Modifies the options for a VPN tunnel in an Amazon Web Services Site-to-Site VPN connection. You can modify multiple options for a tunnel in a single request, but you can only modify one tunnel at a time. For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html">Site-to-Site VPN tunnel options for your Site-to-Site VPN connection</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyVpnTunnelOptionsResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          VpnConnectionId: Type.String(),
          VpnTunnelOutsideIpAddress: Type.String(),
          TunnelOptions: Type.Object(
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
                      '<p>The pre-shared key (PSK) to establish initial authentication between the virtual private gateway and the customer gateway.</p> <p>Constraints: Allowed characters are alphanumeric characters, periods (.), and underscores (_). Must be between 8 and 64 characters in length and cannot start with zero (0).</p>',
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
                              Type.Any({ description: 'The Diffie-Hellmann group number.' }),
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
                              Type.Any({ description: 'The Diffie-Hellmann group number.' }),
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
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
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
                            { description: 'Options for sending VPN tunnel logs to CloudWatch.' },
                          ),
                          Type.Any({
                            description: 'Options for sending VPN tunnel logs to CloudWatch.',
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
                    description: 'Turn on or off tunnel endpoint lifecycle control feature.',
                  }),
                ]),
              ),
            },
            { description: 'The Amazon Web Services Site-to-Site VPN tunnel options to modify.' },
          ),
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
          SkipTunnelReplacement: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          Action: Type.Literal('ModifyVpnTunnelOptions'),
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
    '/#Action=ModifyVpnTunnelOptions',
    describeRoute({
      operationId: 'POST_ModifyVpnTunnelOptions',
      description:
        'Modifies the options for a VPN tunnel in an Amazon Web Services Site-to-Site VPN connection. You can modify multiple options for a tunnel in a single request, but you can only modify one tunnel at a time. For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html">Site-to-Site VPN tunnel options for your Site-to-Site VPN connection</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(toStandardSchemaV1(ModifyVpnTunnelOptionsResultSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          Action: Type.Literal('ModifyVpnTunnelOptions'),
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
