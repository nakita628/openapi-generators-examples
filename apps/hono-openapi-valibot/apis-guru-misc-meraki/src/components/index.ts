import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const MerakiApiKeySecurityScheme = {
  in: 'header',
  name: 'X-Cisco-Meraki-API-Key',
  type: 'apiKey',
}

export const CreateNetworkSmTargetGroupCreatenetworksmtargetgroupRequestBody = {
  content: {
    'application/json': {
      schema: resolver(
        v.pipe(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.description('The name of this target group')),
              scope: v.pipe(
                v.string(),
                v.description(
                  'The scope and tag options of the target group. Comma separated values beginning with one of withAny, withAll, withoutAny, withoutAll, all, none, followed by tags. Default to none if empty.',
                ),
              ),
            }),
          ),
          v.metadata({
            examples: [{ name: 'My target group', scope: 'none', tags: '[]', type: 'devices' }],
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
          v.pipe(
            v.partial(
              v.object({
                rules: v.pipe(
                  v.array(
                    v.object({
                      comment: v.optional(
                        v.pipe(v.string(), v.description('Description of the rule (optional)')),
                      ),
                      destCidr: v.pipe(
                        v.string(),
                        v.description(
                          "Comma-separated list of destination IP address(es) (in IP or CIDR notation), fully-qualified domain names (FQDN) or 'any'",
                        ),
                      ),
                      destPort: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                          ),
                        ),
                      ),
                      policy: v.pipe(
                        v.picklist(['allow', 'deny']),
                        v.description("'allow' or 'deny' traffic specified by this rule"),
                      ),
                      protocol: v.pipe(
                        v.picklist(['any', 'icmp', 'icmp6', 'tcp', 'udp']),
                        v.description(
                          "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                        ),
                      ),
                      srcCidr: v.pipe(
                        v.string(),
                        v.description(
                          "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (note: FQDN not supported for source addresses)",
                        ),
                      ),
                      srcPort: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                          ),
                        ),
                      ),
                      syslogEnabled: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Log this rule to syslog (true or false, boolean value) - only applicable if a syslog has been configured (optional)',
                          ),
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'An ordered array of the firewall rules (not including the default rule)',
                  ),
                ),
                syslogDefaultRule: v.pipe(
                  v.boolean(),
                  v.description(
                    "Log the special default rule (boolean value - enable only if you've configured a syslog server) (optional)",
                  ),
                ),
              }),
            ),
            v.metadata({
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
        ),
      },
    },
  }
