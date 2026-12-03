import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const MerakiApiKeySecurityScheme = {
  in: 'header',
  name: 'X-Cisco-Meraki-API-Key',
  type: 'apiKey',
}

export const CreateNetworkSmTargetGroupCreatenetworksmtargetgroupRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of this target group' }),
            ),
            scope: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
              }),
            ),
          }).annotate({
            jsonSchemaExamples: [
              { name: 'My target group', scope: 'none', tags: '[]', type: 'devices' },
            ],
          }),
        ),
      ),
    },
  },
}
export const UpdateNetworkApplianceFirewallInboundFirewallRulesUpdatenetworkappliancefirewallinboundfirewallrulesRequestBody =
  {
    content: {
      'application/json': {
        schema: resolver(
          Schema.toStandardSchemaV1(
            Schema.Struct({
              rules: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    comment: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Description of the rule (optional)' }),
                    ),
                    destCidr: Schema.String.annotate({
                      description:
                        "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                    }),
                    destPort: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                      }),
                    ),
                    policy: Schema.Literals(['allow', 'deny']).annotate({
                      description: "'allow' or 'deny' traffic specified by this rule",
                    }),
                    protocol: Schema.Literals(['any', 'icmp', 'icmp6', 'tcp', 'udp']).annotate({
                      description:
                        "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                    }),
                    srcCidr: Schema.String.annotate({
                      description:
                        "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                    }),
                    srcPort: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                      }),
                    ),
                    syslogEnabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'An ordered array of the firewall rules (not including the default rule)',
                }),
              ),
              syslogDefaultRule: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
                }),
              ),
            }).annotate({
              jsonSchemaExamples: [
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
        ),
      },
    },
  }
