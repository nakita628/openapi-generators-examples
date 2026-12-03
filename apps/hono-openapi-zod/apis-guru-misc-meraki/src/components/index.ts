import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const MerakiApiKeySecurityScheme = {
  in: 'header',
  name: 'X-Cisco-Meraki-API-Key',
  type: 'apiKey',
}

export const CreateNetworkSmTargetGroupCreatenetworksmtargetgroupRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        z
          .object({
            name: z.string().meta({ description: 'The name of this target group' }).exactOptional(),
            scope: z
              .string()
              .meta({
                description:
                  'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
              })
              .exactOptional(),
          })
          .meta({
            examples: [{ name: 'My target group', scope: 'none', tags: '[]', type: 'devices' }],
          }),
      ),
    },
  },
}
export const UpdateNetworkApplianceFirewallInboundFirewallRulesUpdatenetworkappliancefirewallinboundfirewallrulesRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          z
            .object({
              rules: z
                .array(
                  z.object({
                    comment: z
                      .string()
                      .meta({ description: 'Description of the rule (optional)' })
                      .exactOptional(),
                    destCidr: z
                      .string()
                      .meta({
                        description:
                          "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                      }),
                    destPort: z
                      .string()
                      .meta({
                        description:
                          "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                      })
                      .exactOptional(),
                    policy: z
                      .enum(['allow', 'deny'])
                      .meta({ description: "'allow' or 'deny' traffic specified by this rule" }),
                    protocol: z
                      .enum(['any', 'icmp', 'icmp6', 'tcp', 'udp'])
                      .meta({
                        description:
                          "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                      }),
                    srcCidr: z
                      .string()
                      .meta({
                        description:
                          "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                      }),
                    srcPort: z
                      .string()
                      .meta({
                        description:
                          "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                      })
                      .exactOptional(),
                    syslogEnabled: z
                      .boolean()
                      .meta({
                        description:
                          'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'An ordered array of the firewall rules (not including the default rule)',
                })
                .exactOptional(),
              syslogDefaultRule: z
                .boolean()
                .meta({
                  description:
                    "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
                })
                .exactOptional(),
            })
            .meta({
              examples: [
                {
                  rules: [
                    {
                      comment: 'Allow TCP traffic to subnet with HTTP servers.',
                      destCidr: '192.168.1.0/24',
                      destPort: '443',
                      policy: 'allow',
                      protocol: 'tcp',
                      srcCidr: 'Any',
                      srcPort: 'Any',
                      syslogEnabled: false,
                    },
                  ],
                },
              ],
            }),
        ),
      },
    },
  }
