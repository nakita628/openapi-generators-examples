import { Type } from 'typebox'

export const MerakiApiKeySecurityScheme = {
  in: 'header',
  name: 'X-Cisco-Meraki-API-Key',
  type: 'apiKey',
}

export const CreateNetworkSmTargetGroupCreatenetworksmtargetgroupRequestBody = {
  content: {
    'application/json': {
      schema: Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'The name of this target group' })),
          scope: Type.Optional(
            Type.String({
              description:
                'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
            }),
          ),
        },
        { examples: [{ name: 'My target group', scope: 'none', tags: '[]', type: 'devices' }] },
      ),
    },
  },
}
export const UpdateNetworkApplianceFirewallInboundFirewallRulesUpdatenetworkappliancefirewallinboundfirewallrulesRequestBody =
  {
    content: {
      'application/json': {
        schema: Type.Object(
          {
            rules: Type.Optional(
              Type.Array(
                Type.Object({
                  comment: Type.Optional(
                    Type.String({ description: 'Description of the rule (optional)' }),
                  ),
                  destCidr: Type.String({
                    description:
                      "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                  }),
                  destPort: Type.Optional(
                    Type.String({
                      description:
                        "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                    }),
                  ),
                  policy: Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
                    description: "'allow' or 'deny' traffic specified by this rule",
                  }),
                  protocol: Type.Union(
                    [
                      Type.Literal('any'),
                      Type.Literal('icmp'),
                      Type.Literal('icmp6'),
                      Type.Literal('tcp'),
                      Type.Literal('udp'),
                    ],
                    {
                      description:
                        "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                    },
                  ),
                  srcCidr: Type.String({
                    description:
                      "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                  }),
                  srcPort: Type.Optional(
                    Type.String({
                      description:
                        "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                    }),
                  ),
                  syslogEnabled: Type.Optional(
                    Type.Boolean({
                      description:
                        'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                    }),
                  ),
                }),
                {
                  description:
                    'An ordered array of the firewall rules (not including the default rule)',
                },
              ),
            ),
            syslogDefaultRule: Type.Optional(
              Type.Boolean({
                description:
                  "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
              }),
            ),
          },
          {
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
          },
        ),
      },
    },
  }
