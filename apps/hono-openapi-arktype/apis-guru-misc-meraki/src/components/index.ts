import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const MerakiApiKeySecurityScheme = {
  in: 'header',
  name: 'X-Cisco-Meraki-API-Key',
  type: 'apiKey',
}

export const CreateNetworkSmTargetGroupCreatenetworksmtargetgroupRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          'name?': type('string').describe('The name of this target group'),
          'scope?': type('string').describe(
            'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
          ),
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
          type({
            'rules?': type(
              type({
                'comment?': type('string').describe('Description of the rule (optional)'),
                destCidr: type('string').describe(
                  "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                ),
                'destPort?': type('string').describe(
                  "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                ),
                policy: type("'allow' | 'deny'").describe(
                  "'allow' or 'deny' traffic specified by this rule",
                ),
                protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
                  "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                ),
                srcCidr: type('string').describe(
                  "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                ),
                'srcPort?': type('string').describe(
                  "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                ),
                'syslogEnabled?': type('boolean').describe(
                  'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                ),
              }),
            )
              .array()
              .describe('An ordered array of the firewall rules (not including the default rule)'),
            'syslogDefaultRule?': type('boolean').describe(
              "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
            ),
          }),
        ),
      },
    },
  }
