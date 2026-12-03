import { t } from 'elysia'

export const CreateNetworkSmTargetGroupCreatenetworksmtargetgroupRequestBodySchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'The name of this target group' })),
    scope: t.Optional(
      t.String({
        description:
          'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
      }),
    ),
  },
  { example: { name: 'My target group', scope: 'none', tags: '[]', type: 'devices' } },
)

export const UpdateNetworkApplianceFirewallInboundFirewallRulesUpdatenetworkappliancefirewallinboundfirewallrulesRequestBodySchema =
  t.Object(
    {
      rules: t.Optional(
        t.Array(
          t.Object({
            comment: t.Optional(t.String({ description: 'Description of the rule (optional)' })),
            destCidr: t.String({
              description:
                "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
            }),
            destPort: t.Optional(
              t.String({
                description:
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            policy: t.UnionEnum(['allow', 'deny'], {
              description: "'allow' or 'deny' traffic specified by this rule",
              default: undefined,
            }),
            protocol: t.UnionEnum(['any', 'icmp', 'icmp6', 'tcp', 'udp'], {
              description: "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
              default: undefined,
            }),
            srcCidr: t.String({
              description:
                "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
            }),
            srcPort: t.Optional(
              t.String({
                description:
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
              }),
            ),
            syslogEnabled: t.Optional(
              t.Boolean({
                description:
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
              }),
            ),
          }),
          {
            description: 'An ordered array of the firewall rules (not including the default rule)',
          },
        ),
      ),
      syslogDefaultRule: t.Optional(
        t.Boolean({
          description:
            "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
        }),
      ),
    },
    {
      example: {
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
    },
  )
