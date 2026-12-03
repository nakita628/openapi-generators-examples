import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  StringSchema,
  ModifyVpnTunnelOptionsResultSchema,
  CloudWatchLogGroupArnSchema,
  IKEVersionsRequestListValueSchema,
  Phase1EncryptionAlgorithmsRequestListValueSchema,
  Phase1IntegrityAlgorithmsRequestListValueSchema,
  Phase2EncryptionAlgorithmsRequestListValueSchema,
  Phase2IntegrityAlgorithmsRequestListValueSchema,
} from '../components'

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
          content: { 'text/xml': { schema: resolver(ModifyVpnTunnelOptionsResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        VpnConnectionId: 'string',
        VpnTunnelOutsideIpAddress: 'string',
        TunnelOptions: type({
          'TunnelInsideCidr?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The range of inside IPv4 addresses for the tunnel. Any specified CIDR blocks must be unique across all VPN connections that use the same virtual private gateway. </p> <p>Constraints: A size /30 CIDR block from the <code>169.254.0.0/16</code> range. The following CIDR blocks are reserved and cannot be used:</p> <ul> <li> <p> <code>169.254.0.0/30</code> </p> </li> <li> <p> <code>169.254.1.0/30</code> </p> </li> <li> <p> <code>169.254.2.0/30</code> </p> </li> <li> <p> <code>169.254.3.0/30</code> </p> </li> <li> <p> <code>169.254.4.0/30</code> </p> </li> <li> <p> <code>169.254.5.0/30</code> </p> </li> <li> <p> <code>169.254.169.252/30</code> </p> </li> </ul>',
            ),
          ),
          'TunnelInsideIpv6Cidr?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The range of inside IPv6 addresses for the tunnel. Any specified CIDR blocks must be unique across all VPN connections that use the same transit gateway.</p> <p>Constraints: A size /126 CIDR block from the local <code>fd00::/8</code> range.</p>',
            ),
          ),
          'PreSharedKey?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The pre-shared key (PSK) to establish initial authentication between the virtual private gateway and the customer gateway.</p> <p>Constraints: Allowed characters are alphanumeric characters, periods (.), and underscores (_). Must be between 8 and 64 characters in length and cannot start with zero (0).</p>',
            ),
          ),
          'Phase1LifetimeSeconds?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).and(
            type('unknown').describe(
              '<p>The lifetime for phase 1 of the IKE negotiation, in seconds.</p> <p>Constraints: A value between 900 and 28,800.</p> <p>Default: <code>28800</code> </p>',
            ),
          ),
          'Phase2LifetimeSeconds?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).and(
            type('unknown').describe(
              '<p>The lifetime for phase 2 of the IKE negotiation, in seconds.</p> <p>Constraints: A value between 900 and 3,600. The value must be less than the value for <code>Phase1LifetimeSeconds</code>.</p> <p>Default: <code>3600</code> </p>',
            ),
          ),
          'RekeyMarginTimeSeconds?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).and(
            type('unknown').describe(
              '<p>The margin time, in seconds, before the phase 2 lifetime expires, during which the Amazon Web Services side of the VPN connection performs an IKE rekey. The exact time of the rekey is randomly selected based on the value for <code>RekeyFuzzPercentage</code>.</p> <p>Constraints: A value between 60 and half of <code>Phase2LifetimeSeconds</code>.</p> <p>Default: <code>540</code> </p>',
            ),
          ),
          'RekeyFuzzPercentage?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).and(
            type('unknown').describe(
              '<p>The percentage of the rekey window (determined by <code>RekeyMarginTimeSeconds</code>) during which the rekey time is randomly selected.</p> <p>Constraints: A value between 0 and 100.</p> <p>Default: <code>100</code> </p>',
            ),
          ),
          'ReplayWindowSize?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).and(
            type('unknown').describe(
              '<p>The number of packets in an IKE replay window.</p> <p>Constraints: A value between 64 and 2048.</p> <p>Default: <code>1024</code> </p>',
            ),
          ),
          'DPDTimeoutSeconds?': type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).and(
            type('unknown').describe(
              '<p>The number of seconds after which a DPD timeout occurs.</p> <p>Constraints: A value greater than or equal to 30.</p> <p>Default: <code>30</code> </p>',
            ),
          ),
          'DPDTimeoutAction?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The action to take after DPD timeout occurs. Specify <code>restart</code> to restart the IKE initiation. Specify <code>clear</code> to end the IKE session.</p> <p>Valid Values: <code>clear</code> | <code>none</code> | <code>restart</code> </p> <p>Default: <code>clear</code> </p>',
            ),
          ),
          'Phase1EncryptionAlgorithms?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(Phase1EncryptionAlgorithmsRequestListValueSchema).and('unknown')).array(),
            ),
          ).and(
            type('unknown').describe(
              '<p>One or more encryption algorithms that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>AES128</code> | <code>AES256</code> | <code>AES128-GCM-16</code> | <code>AES256-GCM-16</code> </p>',
            ),
          ),
          'Phase2EncryptionAlgorithms?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(Phase2EncryptionAlgorithmsRequestListValueSchema).and('unknown')).array(),
            ),
          ).and(
            type('unknown').describe(
              '<p>One or more encryption algorithms that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>AES128</code> | <code>AES256</code> | <code>AES128-GCM-16</code> | <code>AES256-GCM-16</code> </p>',
            ),
          ),
          'Phase1IntegrityAlgorithms?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(Phase1IntegrityAlgorithmsRequestListValueSchema).and('unknown')).array(),
            ),
          ).and(
            type('unknown').describe(
              '<p>One or more integrity algorithms that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>SHA1</code> | <code>SHA2-256</code> | <code>SHA2-384</code> | <code>SHA2-512</code> </p>',
            ),
          ),
          'Phase2IntegrityAlgorithms?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(Phase2IntegrityAlgorithmsRequestListValueSchema).and('unknown')).array(),
            ),
          ).and(
            type('unknown').describe(
              '<p>One or more integrity algorithms that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>SHA1</code> | <code>SHA2-256</code> | <code>SHA2-384</code> | <code>SHA2-512</code> </p>',
            ),
          ),
          'Phase1DHGroupNumbers?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type({
                    'Value?': type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).and(type('unknown').describe('The Diffie-Hellmann group number.')),
                  }).describe(
                    'Specifies a Diffie-Hellman group number for the VPN tunnel for phase 1 IKE negotiations.',
                  ),
                ).and('unknown'),
              ).array(),
            ),
          ).and(
            type('unknown').describe(
              '<p>One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 1 IKE negotiations.</p> <p>Valid values: <code>2</code> | <code>14</code> | <code>15</code> | <code>16</code> | <code>17</code> | <code>18</code> | <code>19</code> | <code>20</code> | <code>21</code> | <code>22</code> | <code>23</code> | <code>24</code> </p>',
            ),
          ),
          'Phase2DHGroupNumbers?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(
                type(
                  type({
                    'Value?': type(
                      type('string').pipe((data, ctx) => {
                        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                      }),
                    ).and(type('unknown').describe('The Diffie-Hellmann group number.')),
                  }).describe(
                    'Specifies a Diffie-Hellman group number for the VPN tunnel for phase 2 IKE negotiations.',
                  ),
                ).and('unknown'),
              ).array(),
            ),
          ).and(
            type('unknown').describe(
              '<p>One or more Diffie-Hellman group numbers that are permitted for the VPN tunnel for phase 2 IKE negotiations.</p> <p>Valid values: <code>2</code> | <code>5</code> | <code>14</code> | <code>15</code> | <code>16</code> | <code>17</code> | <code>18</code> | <code>19</code> | <code>20</code> | <code>21</code> | <code>22</code> | <code>23</code> | <code>24</code> </p>',
            ),
          ),
          'IKEVersions?': type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(type(IKEVersionsRequestListValueSchema).and('unknown')).array(),
            ),
          ).and(
            type('unknown').describe(
              '<p>The IKE versions that are permitted for the VPN tunnel.</p> <p>Valid values: <code>ikev1</code> | <code>ikev2</code> </p>',
            ),
          ),
          'StartupAction?': type(StringSchema).and(
            type('unknown').describe(
              '<p>The action to take when the establishing the tunnel for the VPN connection. By default, your customer gateway device must initiate the IKE negotiation and bring up the tunnel. Specify <code>start</code> for Amazon Web Services to initiate the IKE negotiation.</p> <p>Valid Values: <code>add</code> | <code>start</code> </p> <p>Default: <code>add</code> </p>',
            ),
          ),
          'LogOptions?': type(
            type({
              'CloudWatchLogOptions?': type(
                type({
                  'LogEnabled?': type(
                    type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                      /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                    ),
                  ).and(
                    type('unknown').describe(
                      '<p>Enable or disable VPN tunnel logging feature. Default value is <code>False</code>.</p> <p>Valid values: <code>True</code> | <code>False</code> </p>',
                    ),
                  ),
                  'LogGroupArn?': type(CloudWatchLogGroupArnSchema).and(
                    type('unknown').describe(
                      'The Amazon Resource Name (ARN) of the CloudWatch log group to send logs to.',
                    ),
                  ),
                  'LogOutputFormat?': type(StringSchema).and(
                    type('unknown').describe(
                      '<p>Set log format. Default format is <code>json</code>.</p> <p>Valid values: <code>json</code> | <code>text</code> </p>',
                    ),
                  ),
                }).describe('Options for sending VPN tunnel logs to CloudWatch.'),
              ).and(type('unknown').describe('Options for sending VPN tunnel logs to CloudWatch.')),
            }).describe('Options for logging VPN tunnel activity.'),
          ).and(type('unknown').describe('Options for logging VPN tunnel activity.')),
          'EnableTunnelLifecycleControl?': type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ).and(
            type('unknown').describe('Turn on or off tunnel endpoint lifecycle control feature.'),
          ),
        }).describe('The Amazon Web Services Site-to-Site VPN tunnel options to modify.'),
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'SkipTunnelReplacement?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        Action: "'ModifyVpnTunnelOptions'",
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
    '/#Action=ModifyVpnTunnelOptions',
    describeRoute({
      operationId: 'POST_ModifyVpnTunnelOptions',
      description:
        'Modifies the options for a VPN tunnel in an Amazon Web Services Site-to-Site VPN connection. You can modify multiple options for a tunnel in a single request, but you can only modify one tunnel at a time. For more information, see <a href="https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html">Site-to-Site VPN tunnel options for your Site-to-Site VPN connection</a> in the <i>Amazon Web Services Site-to-Site VPN User Guide</i>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyVpnTunnelOptionsResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'ModifyVpnTunnelOptions'", Version: "'2016-11-15'" })),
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
