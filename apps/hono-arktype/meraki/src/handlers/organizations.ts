import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the organization'),
        'management?': type({
          'details?': type(
            type({
              'name?': type('string').describe('Name of management data'),
              'value?': type('string').describe('Value of management data'),
            }),
          )
            .array()
            .describe('Details related to organization management, possibly empty'),
        }).describe("Information about the organization's management system"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the organization'),
        'management?': type({
          'details?': type(
            type({
              'name?': type('string').describe('Name of management data'),
              'value?': type('string').describe('Value of management data'),
            }),
          )
            .array()
            .describe('Details related to organization management, possibly empty'),
        }).describe("Information about the organization's management system"),
        'api?': type({
          'enabled?': type('boolean').describe(
            'If true, enable the access to the Cisco Meraki Dashboard API',
          ),
        }).describe('API-specific settings'),
        'privacy?': type({}).describe('Privacy-related settings for the organization.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/actionBatches',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'sortOrder?': "'ascending' | 'descending'",
        'status?': "'completed' | 'failed' | 'pending'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/actionBatches',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'confirmed?': type('boolean').describe(
          'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
        ),
        'synchronous?': type('boolean').describe(
          'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
        ),
        actions: type(
          type({
            resource: type('string').describe('Unique identifier for the resource to be acted on'),
            operation: type('string').describe('The operation to be used'),
            'body?': type({}).describe('The body of the action'),
          }),
        )
          .array()
          .describe(
            "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
          ),
        'callback?': type({
          'url?': type('string').describe(
            'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
          ),
          'sharedSecret?': type('string').describe(
            'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
          ),
          'httpServer?': type({
            'id?': type('string').describe(
              'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
            ),
          }).describe('The webhook receiver used for the callback webhook.'),
          'payloadTemplate?': type({
            'id?': type('string').describe(
              "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
            ),
          }).describe('The payload template of the webhook used for the callback'),
        }).describe(
          'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator('param', type({ organizationId: 'string', actionBatchId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator('param', type({ organizationId: 'string', actionBatchId: 'string' })),
    sValidator(
      'json',
      type({
        'confirmed?': type('boolean').describe(
          'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
        ),
        'synchronous?': type('boolean').describe(
          'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator('param', type({ organizationId: 'string', actionBatchId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/acls',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/acls',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the adaptive policy ACL'),
        'description?': type('string').describe('Description of the adaptive policy ACL'),
        rules: type(
          type({
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule.",
            ),
            protocol: type("'any' | 'icmp' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', 'icmp' or 'any').",
            ),
            'srcPort?': type('string').describe(
              "Source port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
            ),
            'dstPort?': type('string').describe(
              "Destination port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
            ),
            'log?': type('boolean').describe(
              'If enabled, when this rule is hit an entry will be logged to the event log\n',
            ),
            'tcpEstablished?': type('boolean').describe(
              "If enabled, means TCP connection with this node must be established.\nCan only be enabled when policy protocol is 'allow tcp'\n",
            ),
          }),
        )
          .array()
          .describe('An ordered array of the adaptive policy ACL rules.'),
        ipVersion: type("'any' | 'ipv4' | 'ipv6'").describe(
          "IP version of adpative policy ACL. One of: 'any', 'ipv4' or 'ipv6'",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/acls/:aclId',
    sValidator('param', type({ organizationId: 'string', aclId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/acls/:aclId',
    sValidator('param', type({ organizationId: 'string', aclId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of the adaptive policy ACL'),
        'description?': type('string').describe('Description of the adaptive policy ACL'),
        'rules?': type(
          type({
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule.",
            ),
            protocol: type("'any' | 'icmp' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', 'icmp' or 'any').",
            ),
            'srcPort?': type('string').describe(
              "Source port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
            ),
            'dstPort?': type('string').describe(
              "Destination port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
            ),
            'log?': type('boolean').describe(
              'If enabled, when this rule is hit an entry will be logged to the event log\n',
            ),
            'tcpEstablished?': type('boolean').describe(
              "If enabled, means TCP connection with this node must be established.\nCan only be enabled when policy protocol is 'allow tcp'\n",
            ),
          }),
        )
          .array()
          .describe(
            'An ordered array of the adaptive policy ACL rules. An empty array will clear the rules.',
          ),
        'ipVersion?': type("'any' | 'ipv4' | 'ipv6'").describe(
          "IP version of adpative policy ACL. One of: 'any', 'ipv4' or 'ipv6'",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/adaptivePolicy/acls/:aclId',
    sValidator('param', type({ organizationId: 'string', aclId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/groups',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/groups',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the group'),
        sgt: type('number.integer').describe('SGT value of the group'),
        'description?': type('string').describe('Description of the group (default: "")'),
        'policyObjects?': type(
          type({
            'id?': type('string').describe('The ID of the policy object'),
            'name?': type('string').describe('The name of the policy object'),
          }),
        )
          .array()
          .describe(
            "The policy objects that belong to this group; traffic from addresses specified by these policy objects will be tagged with this group's SGT value if no other tagging scheme is being used (each requires one unique attribute) (default: [])",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/groups/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/groups/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of the group'),
        'sgt?': type('number.integer').describe('SGT value of the group'),
        'description?': type('string').describe('Description of the group'),
        'policyObjects?': type(
          type({
            'id?': type('string').describe('The ID of the policy object'),
            'name?': type('string').describe('The name of the policy object'),
          }),
        )
          .array()
          .describe(
            "The policy objects that belong to this group; traffic from addresses specified by these policy objects will be tagged with this group's SGT value if no other tagging scheme is being used (each requires one unique attribute)",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/adaptivePolicy/groups/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/overview',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/policies',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/policies',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        sourceGroup: type({
          'id?': type('string').describe('The ID of the source adaptive policy group'),
          'name?': type('string').describe('The name of the source adaptive policy group'),
          'sgt?': type('number.integer').describe('The SGT of the source adaptive policy group'),
        }).describe('The source adaptive policy group (requires one unique attribute)'),
        destinationGroup: type({
          'id?': type('string').describe('The ID of the destination adaptive policy group'),
          'name?': type('string').describe('The name of the destination adaptive policy group'),
          'sgt?': type('number.integer').describe(
            'The SGT of the destination adaptive policy group',
          ),
        }).describe('The destination adaptive policy group (requires one unique attribute)'),
        'acls?': type(
          type({
            'id?': type('string').describe('The ID of the adaptive policy ACL'),
            'name?': type('string').describe('The name of the adaptive policy ACL'),
          }),
        )
          .array()
          .describe(
            'An ordered array of adaptive policy ACLs (each requires one unique attribute) that apply to this policy (default: [])',
          ),
        'lastEntryRule?': type("'allow' | 'default' | 'deny'").describe(
          'The rule to apply if there is no matching ACL (default: "default")',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/policies/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/policies/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    sValidator(
      'json',
      type({
        'sourceGroup?': type({
          'id?': type('string').describe('The ID of the source adaptive policy group'),
          'name?': type('string').describe('The name of the source adaptive policy group'),
          'sgt?': type('number.integer').describe('The SGT of the source adaptive policy group'),
        }).describe('The source adaptive policy group (requires one unique attribute)'),
        'destinationGroup?': type({
          'id?': type('string').describe('The ID of the destination adaptive policy group'),
          'name?': type('string').describe('The name of the destination adaptive policy group'),
          'sgt?': type('number.integer').describe(
            'The SGT of the destination adaptive policy group',
          ),
        }).describe('The destination adaptive policy group (requires one unique attribute)'),
        'acls?': type(
          type({
            'id?': type('string').describe('The ID of the adaptive policy ACL'),
            'name?': type('string').describe('The name of the adaptive policy ACL'),
          }),
        )
          .array()
          .describe(
            'An ordered array of adaptive policy ACLs (each requires one unique attribute) that apply to this policy',
          ),
        'lastEntryRule?': type("'allow' | 'default' | 'deny'").describe(
          'The rule to apply if there is no matching ACL',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/adaptivePolicy/policies/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/settings',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/settings',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'enabledNetworks?': type('string[]').describe(
          'List of network IDs with adaptive policy enabled',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/admins',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/admins',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        email: type('string').describe(
          'The email of the dashboard administrator. This attribute can not be updated.',
        ),
        name: type('string').describe('The name of the dashboard administrator'),
        orgAccess: type("'enterprise' | 'full' | 'none' | 'read-only'").describe(
          "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
        ),
        'tags?': type(
          type({
            tag: type('string').describe('The name of the tag'),
            access: type("'full' | 'guest-ambassador' | 'monitor-only' | 'read-only'").describe(
              "The privilege of the dashboard administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only'",
            ),
          }),
        )
          .array()
          .describe('The list of tags that the dashboard administrator has privileges on'),
        'networks?': type(
          type({
            id: type('string').describe('The network ID'),
            access: type('string').describe(
              "The privilege of the dashboard administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'switchport' or 'switch-port-manager'",
            ),
            'packetCaptureAllowed?': type('boolean').describe(
              'True if admin has access to the packet capture utility. Only allowed if switch-port-manager or switchport is the access value',
            ),
            'switchPortTags?': type('string[]').describe(
              'Switch port tags the admin will have access to. Only allowed if switch-port-manager or switchport is the access value',
            ),
          }),
        )
          .array()
          .describe('The list of networks that the dashboard administrator has privileges on'),
        'authenticationMethod?': type("'Email'").describe(
          "No longer used as of Cisco SecureX end-of-life. Can be one of 'Email'. The default is Email authentication.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/admins/:adminId',
    sValidator('param', type({ organizationId: 'string', adminId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the dashboard administrator'),
        'orgAccess?': type("'enterprise' | 'full' | 'none' | 'read-only'").describe(
          "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
        ),
        'tags?': type(
          type({
            tag: type('string').describe('The name of the tag'),
            access: type("'full' | 'guest-ambassador' | 'monitor-only' | 'read-only'").describe(
              "The privilege of the dashboard administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only'",
            ),
          }),
        )
          .array()
          .describe('The list of tags that the dashboard administrator has privileges on'),
        'networks?': type(
          type({
            id: type('string').describe('The network ID'),
            access: type('string').describe(
              "The privilege of the dashboard administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'switchport' or 'switch-port-manager'",
            ),
            'packetCaptureAllowed?': type('boolean').describe(
              'True if admin has access to the packet capture utility. Only allowed if switch-port-manager or switchport is the access value',
            ),
            'switchPortTags?': type('string[]').describe(
              'Switch port tags the admin will have access to. Only allowed if switch-port-manager or switchport is the access value',
            ),
          }),
        )
          .array()
          .describe('The list of networks that the dashboard administrator has privileges on'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/admins/:adminId',
    sValidator('param', type({ organizationId: 'string', adminId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/alerts/profiles',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/alerts/profiles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        type: type(
          "'appOutage' | 'voipJitter' | 'voipMos' | 'voipPacketLoss' | 'wanLatency' | 'wanPacketLoss' | 'wanStatus' | 'wanUtilization'",
        ).describe('The alert type'),
        alertCondition: type({
          'duration?': type('number.integer').describe(
            'The total duration in seconds that the threshold should be crossed before alerting',
          ),
          'window?': type('number.integer').describe(
            'The look back period in seconds for sensing the alert',
          ),
          'bit_rate_bps?': type('number.integer').describe(
            'The threshold the metric must cross to be valid for alerting. Used only for WAN Utilization alerts.',
          ),
          'loss_ratio?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'The threshold the metric must cross to be valid for alerting. Used only for Packet Loss alerts.',
            ),
          'latency_ms?': type('number.integer').describe(
            'The threshold the metric must cross to be valid for alerting. Used only for WAN Latency alerts.',
          ),
          'jitter_ms?': type('number.integer').describe(
            'The threshold the metric must cross to be valid for alerting. Used only for VoIP Jitter alerts.',
          ),
          'mos?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'The threshold the metric must drop below to be valid for alerting. Used only for VoIP MOS alerts.',
            ),
          'interface?': type("'cellular' | 'wan1' | 'wan2' | 'wan3' | 'wan4'").describe(
            'The uplink observed for the alert.  interface must be one of the following: wan1, wan2, wan3, cellular, wan4',
          ),
        }).describe('The conditions that determine if the alert triggers'),
        recipients: type({
          'emails?': type('string[]').describe(
            'A list of emails that will receive information about the alert',
          ),
          'httpServerIds?': type('string[]').describe(
            'A list base64 encoded urls of webhook endpoints that will receive information about the alert',
          ),
        }).describe('List of recipients that will recieve the alert.'),
        networkTags: type('string[]').describe(
          'Networks with these tags will be monitored for the alert',
        ),
        'description?': type('string').describe('User supplied description of the alert'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/alerts/profiles/:alertConfigId',
    sValidator('param', type({ organizationId: 'string', alertConfigId: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe('Is the alert config enabled'),
        'type?': type(
          "'appOutage' | 'voipJitter' | 'voipMos' | 'voipPacketLoss' | 'wanLatency' | 'wanPacketLoss' | 'wanStatus' | 'wanUtilization'",
        ).describe('The alert type'),
        'alertCondition?': type({
          'duration?': type('number.integer').describe(
            'The total duration in seconds that the threshold should be crossed before alerting',
          ),
          'window?': type('number.integer').describe(
            'The look back period in seconds for sensing the alert',
          ),
          'bit_rate_bps?': type('number.integer').describe(
            'The threshold the metric must cross to be valid for alerting. Used only for WAN Utilization alerts.',
          ),
          'loss_ratio?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'The threshold the metric must cross to be valid for alerting. Used only for Packet Loss alerts.',
            ),
          'latency_ms?': type('number.integer').describe(
            'The threshold the metric must cross to be valid for alerting. Used only for WAN Latency alerts.',
          ),
          'jitter_ms?': type('number.integer').describe(
            'The threshold the metric must cross to be valid for alerting. Used only for VoIP Jitter alerts.',
          ),
          'mos?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe(
              'The threshold the metric must drop below to be valid for alerting. Used only for VoIP MOS alerts.',
            ),
          'interface?': type("'cellular' | 'wan1' | 'wan2' | 'wan3' | 'wan4'").describe(
            'The uplink observed for the alert.  interface must be one of the following: wan1, wan2, wan3, cellular, wan4',
          ),
        }).describe('The conditions that determine if the alert triggers'),
        'recipients?': type({
          'emails?': type('string[]').describe(
            'A list of emails that will receive information about the alert',
          ),
          'httpServerIds?': type('string[]').describe(
            'A list base64 encoded urls of webhook endpoints that will receive information about the alert',
          ),
        }).describe('List of recipients that will recieve the alert.'),
        'networkTags?': type('string[]').describe(
          'Networks with these tags will be monitored for the alert',
        ),
        'description?': type('string').describe('User supplied description of the alert'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/alerts/profiles/:alertConfigId',
    sValidator('param', type({ organizationId: 'string', alertConfigId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'sortOrder?': "'ascending' | 'descending'",
        'status?': "'active' | 'error' | 'pending' | 'success'",
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2592000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines/jobs',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'pipelineIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': "'complete' | 'deferred' | 'failed' | 'new' | 'ready' | 'running' | 'scheduled'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines/jobs/overviews/byPipeline',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'pipelineIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'adminId?': 'string',
        'path?': 'string',
        'method?': "'DELETE' | 'GET' | 'POST' | 'PUT'",
        'responseCode?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sourceIp?': 'string',
        'userAgent?': 'string',
        'version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1'),
        'operationIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview/responseCodes/byInterval',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'interval?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1'),
        'operationIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sourceIps?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'adminIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'userAgent?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/l3',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/ports/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'interfaces?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'name?': type('string').describe('The interface name of the port'),
              'slot?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe('The slot of the port'),
              ),
              'subslot?': type('unknown').pipe(
                (data) => (data === 'null' ? null : data),
                type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                )
                  .or('null')
                  .describe('The subslot of the port'),
              ),
              'number?': type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The number of the port'),
            }),
          ).array(),
        ),
        'numbers?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/ports/profiles/assignments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/ports/transceivers/readings/history/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2592000),
          ),
        'interval?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'portIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/redundancy/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/profiles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'profileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', type({ name: type('string').describe('Name of profile') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'profileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments/bulkCreate',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        items: type(
          type({
            'network?': type({ 'id?': type('string').describe('ID of the network') }).describe(
              'The network attached to the profile',
            ),
            'profile?': type({ 'id?': type('string').describe('ID of the profile') }).describe(
              'The profile the network is attached to',
            ),
          }),
        )
          .array()
          .describe('List containing the network ID and Profile ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments/bulkDelete',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        items: type(type({ 'assignmentId?': type('string').describe('ID of the assignment') }))
          .array()
          .describe('List containing the assignment ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/local/profiles/:profileId',
    sValidator('param', type({ organizationId: 'string', profileId: 'string' })),
    sValidator('json', type({ name: type('string').describe('Name of profile') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/local/profiles/:profileId',
    sValidator('param', type({ organizationId: 'string', profileId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/records',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'profileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/records',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        hostname: type('string').describe('Hostname for the DNS record'),
        address: type('string').describe('IP for the DNS record'),
        profile: type({ id: type('string').describe('Profile ID') }).describe(
          'The profile the DNS record is associated with',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/local/records/:recordId',
    sValidator('param', type({ organizationId: 'string', recordId: 'string' })),
    sValidator(
      'json',
      type({
        'hostname?': type('string').describe('Hostname for the DNS record'),
        'address?': type('string').describe('IP for the DNS record'),
        'profile?': type({ 'id?': type('string').describe('Profile ID') }).describe(
          'The profile the DNS record is associated with',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/local/records/:recordId',
    sValidator('param', type({ organizationId: 'string', recordId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/split/profiles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'profileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of profile'),
        hostnames: type('string[]').describe(
          'The hostname patterns to match for redirection. For more information on Split DNS hostname pattern formatting, please consult the Split DNS KB.',
        ),
        nameservers: type({
          addresses: type('string[]').describe(
            'The nameserver address(es) to use for redirection. A maximum of one address is supported.',
          ),
        }).describe('Contains the nameserver information for redirection.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'profileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments/bulkCreate',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        items: type(
          type({
            'network?': type({ 'id?': type('string').describe('ID of the network') }).describe(
              'The network attached to the profile',
            ),
            'profile?': type({ 'id?': type('string').describe('ID of the profile') }).describe(
              'The profile the network is attached to',
            ),
          }),
        )
          .array()
          .describe('List containing the network ID and Profile ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments/bulkDelete',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        items: type(type({ 'assignmentId?': type('string').describe('ID of the assignment') }))
          .array()
          .describe('List containing the assignment ID'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/split/profiles/:profileId',
    sValidator('param', type({ organizationId: 'string', profileId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of profile'),
        'hostnames?': type('string[]').describe(
          'The hostname patterns to match for redirection. For more information on Split DNS hostname pattern formatting, please consult the Split DNS KB.',
        ),
        'nameservers?': type({
          'addresses?': type('string[]').describe(
            'The nameserver address(es) to use for redirection. A maximum of one address is supported.',
          ),
        }).describe('Contains the nameserver information for redirection.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/split/profiles/:profileId',
    sValidator('param', type({ organizationId: 'string', profileId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/firewall/multicastForwarding/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/interfaces/packets/overviews/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(1209600),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/routing/vrfs/settings',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/routing/vrfs/settings',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        enabled: type('boolean').describe(
          'Boolean indicating whether VRFs are enabled for the organization.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/events',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(31536000),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'sortOrder?': "'ascending' | 'descending'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/httpsInspection/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/httpsi',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/httpsi/certificates',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        contents: type('string').describe(
          'The private key and certificate used to inspect HTTPS traffic. The certificate must be in .pem format.',
        ),
        serials: type('string[]').describe(
          'Serial numbers of the security appliances that will receive the new HTTPS certificate for HTTPS Inspection',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        allowedRules: type(
          type({
            ruleId: type('string').describe(
              'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
            ),
            'message?': type('string | null').describe(
              'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
            ),
          }),
        )
          .array()
          .describe('Sets a list of specific SNORT signatures to allow'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/policies',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'mode?': "'base' | 'intrusion'",
        'policyIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'policy?': type({
          name: type('string').describe('Display name for the policy'),
          'description?': type('string | null').describe('Description of the policy'),
          basePolicy: type({
            id: type('string').describe('Identifier of the base policy the intrusion rules extend'),
          }).describe('Base policy metadata'),
        }).describe('Attributes for the intrusion policy'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/policies/overviews',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'policyIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId',
    sValidator('param', type({ organizationId: 'string', policyId: 'string' })),
    sValidator(
      'json',
      type({
        policy: type({
          'name?': type('string').describe('Display name for the policy'),
          'description?': type('string | null').describe('Description of the policy'),
          'basePolicy?': type(
            type({
              'id?': type('string | null').describe(
                'Identifier for the base policy the intrusion rules extend.',
              ),
            }),
          )
            .or('null')
            .describe('Base policy metadata'),
        }).describe('Attributes for the intrusion policy'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId',
    sValidator('param', type({ organizationId: 'string', policyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/overrides/declare',
    sValidator('param', type({ organizationId: 'string', policyId: 'string' })),
    sValidator(
      'json',
      type({
        'mode?': type("'complete' | 'partial'").describe(
          'Controls how the configuration payload in the request body is applied to the resource. This parameter dictates the declarative mode:\n\n* **`complete`**: The request body represents the entire desired configuration for this resource. Any existing configurations that are not included in the payload will be removed.\n* **`partial` (default)**: The request body contains only the configurations to be created or modified. Existing configurations that are not specified in the payload will be preserved.\n',
        ),
        'recursive?': type('boolean').describe(
          'Controls how the configuration payload in the request body applies to the rule group hierarchy. When true, the API applies each declared override to the rule group itself and its descendants unless the payload explicitly sets a descendant override. When false (default), the API applies overrides only to the rule groups listed in the payload.\n',
        ),
        items: type(
          type({
            group: type({ id: type('string').describe('Identifier of the rule group') }).describe(
              'Rule group reference',
            ),
            security: type({
              level: type('number.integer').describe('Security level override'),
            }).describe('Security metadata'),
          }),
        )
          .array()
          .describe('Desired overrides state'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/:ruleGroupId/override',
    sValidator(
      'param',
      type({ organizationId: 'string', policyId: 'string', ruleGroupId: 'string' }),
    ),
    sValidator(
      'json',
      type({
        override: type({
          security: type({
            level: type('number.integer').describe('Security level override'),
          }).describe('Security metadata'),
        }).describe('Attributes for the override for a rule group in a intrusion policy'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/:ruleGroupId/override',
    sValidator(
      'param',
      type({ organizationId: 'string', policyId: 'string', ruleGroupId: 'string' }),
    ),
    sValidator(
      'json',
      type({
        override: type({
          security: type({
            level: type('number.integer').describe('Security level override'),
          }).describe('Security metadata'),
        }).describe('Attributes for the override for a rule group in a intrusion policy'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/overrides/declare',
    sValidator('param', type({ organizationId: 'string', policyId: 'string' })),
    sValidator(
      'json',
      type({
        'mode?': type("'complete' | 'partial'").describe(
          "Controls how the configuration payload in the request body is applied to the resource. This parameter dictates the declarative mode:\n\n* **`complete`**: The request body represents the entire desired configuration for this resource. Any existing configurations that are not included in the payload will be removed. This effectively performs a full replacement or overwrite of the resource's configuration.\n* **`partial` (default)**: The request body contains only the configurations to be created or modified. Existing configurations that are not specified in the payload will be preserved. This performs a merge or partial update, applying only the changes specified.\n",
        ),
        items: type(
          type({
            rule: type({ id: type('string').describe('Identifier of the IPS rule') }).describe(
              'IPS rule reference',
            ),
            action: type(
              "'alert' | 'block' | 'disable' | 'drop' | 'log' | 'pass' | 'reset'",
            ).describe('Override action'),
          }),
        )
          .array()
          .describe('Desired overrides state'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/:ruleId/override',
    sValidator('param', type({ organizationId: 'string', policyId: 'string', ruleId: 'string' })),
    sValidator(
      'json',
      type({
        override: type({
          action: type(
            "'alert' | 'block' | 'disable' | 'drop' | 'log' | 'pass' | 'reset'",
          ).describe('Override action'),
        }).describe('Override attributes'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/:ruleId/override',
    sValidator('param', type({ organizationId: 'string', policyId: 'string', ruleId: 'string' })),
    sValidator(
      'json',
      type({
        override: type({
          action: type(
            "'alert' | 'block' | 'disable' | 'drop' | 'log' | 'pass' | 'reset'",
          ).describe('Override action for the rule'),
        }).describe('Rule override to create'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'policyIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'parentRuleGroupIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overrides',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'policyIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overrides/:overrideId',
    sValidator('param', type({ organizationId: 'string', overrideId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overviews',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'policyIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'parentRuleGroupIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/rules',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'policyIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'parentRuleGroupIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/rules/overrides',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'policyIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/rules/overrides/:overrideId',
    sValidator('param', type({ organizationId: 'string', overrideId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/trafficShaping/vpnExclusions/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplink/statuses',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'iccids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/nat/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'interfaces?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/statuses/overview',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/usage/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(1209600),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/siteToSite/ipsec/peers/slas',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/siteToSite/ipsec/peers/slas',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'items?': type(
          type({
            'name?': type('string').describe('SLA policy name'),
            'uri?': type('string').describe('Endpoint for testing SLA'),
          }),
        )
          .array()
          .describe('List of IPsec SLA policies'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/stats',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/statuses',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/thirdPartyVPNPeers',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/thirdPartyVPNPeers',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        peers: type(
          type({
            'peerId?': type('string').describe('The ID of the IPsec peer'),
            name: type('string').describe('The name of the VPN peer'),
            'publicIp?': type('string').describe('[optional] The public IP of the VPN peer'),
            'publicHostname?': type('string').describe(
              '[optional] The public hostname of the VPN peer',
            ),
            privateSubnets: type('string[]').describe(
              'The list of the private subnets of the VPN peer',
            ),
            'localId?': type('string').describe(
              '[optional] The local ID is used to identify the MX to the peer. This will apply to all MXs this peer applies to.',
            ),
            'remoteId?': type('string').describe(
              '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
            ),
            'ipsecPolicies?': type({
              'ikeCipherAlgo?': type("'aes128' | 'aes192' | 'aes256' | 'des' | 'tripledes'")
                .array()
                .describe(
                  "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                ),
              'ikeAuthAlgo?': type("'md5' | 'sha1' | 'sha256'")
                .array()
                .describe(
                  "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                ),
              'ikePrfAlgo?': type("'default' | 'prfmd5' | 'prfsha1' | 'prfsha256'")
                .array()
                .describe(
                  "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                ),
              'ikeDiffieHellmanGroup?': type('string[]').describe(
                "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
              ),
              'ikeLifetime?': type('number.integer').describe(
                'The lifetime of the Phase 1 SA in seconds.',
              ),
              'childCipherAlgo?': type(
                "'aes128' | 'aes192' | 'aes256' | 'des' | 'null' | 'tripledes'",
              )
                .array()
                .describe(
                  "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                ),
              'childAuthAlgo?': type("'md5' | 'sha1' | 'sha256'")
                .array()
                .describe(
                  "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                ),
              'childPfsGroup?': type('string[]').describe(
                "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
              ),
              'childLifetime?': type('number.integer').describe(
                'The lifetime of the Phase 2 SA in seconds.',
              ),
            }).describe(
              'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
            ),
            'ipsecPoliciesPreset?': type(
              "'aws (insecure)' | 'aws_v2' | 'azure (insecure)' | 'azure_v2' | 'default (insecure)' | 'secure' | 'umbrella (deprecated)' | 'umbrella (insecure)' | 'umbrella_v2' | 'zscaler (insecure)' | 'zscaler_v2'",
            ).describe(
              "One of the following available presets: 'default (insecure)', 'secure', 'aws (insecure)', 'aws_v2', 'azure (insecure)', 'azure_v2', 'umbrella (insecure)', 'umbrella_v2', 'umbrella (deprecated)', 'zscaler (insecure)', 'zscaler_v2'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
            ),
            'slaPolicy?': type({
              'id?': type('string').describe('The ID of the SLA policy'),
            }).describe('[optional] Information about the SLA policy to be applied to the peer'),
            secret: type('string').describe('The shared secret with the VPN peer'),
            'ikeVersion?': type("'1' | '2'").describe(
              "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
            ),
            'networkTags?': type('string[]').describe(
              "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
            ),
            'network?': type({
              'ids?': type('string[]').describe('[optional] A list of network IDs.'),
            }).describe(
              '[optional] A list of network Names and IDs that will connect with this peer. Supported only for MX 19.1 and above.',
            ),
            'isRouteBased?': type('boolean').describe(
              '[optional] If true, the VPN peer is route-based. If not included, the default is false. Supported only for MX 19.1 and above.',
            ),
            'ebgpNeighbor?': type({
              'neighborIp?': type('string').describe('IPv4/IPv6 address of the neighbor'),
              'ipVersion?': type('4 | 6').describe('The IP version of the neighbor'),
              'remoteAsNumber?': type('number.integer').describe(
                'Remote ASN of the neighbor. The remote ASN must be an integer between 1 and 4294967295.',
              ),
              'ebgpHoldTimer?': type('number.integer').describe(
                'The eBGP hold timer in seconds for each neighbor. The eBGP hold timer must be an integer between 12 and 240.',
              ),
              'ebgpMultihop?': type('number.integer').describe(
                'Configure this if the neighbor is not adjacent. The eBGP multi-hop must be an integer between 1 and 255.',
              ),
              'sourceIp?': type('string').describe('Source IP of eBGP neighbor'),
              'vrf?': type({
                id: type('string').describe(
                  'VRF ID for the Catalyst BGP neighbor. Use 0 for the default VRF.',
                ),
                'name?': type('string').describe('VRF name for the Catalyst BGP neighbor.'),
              }).describe(
                'The VRF associated with the BGP neighbor. Required for Catalyst BGP peers, including an explicit default VRF (id 0); optional for existing MX peers, which use the default VRF when omitted.',
              ),
              'pathPrepend?': type('number.integer[]').describe(
                'Prepends the AS_PATH BGP Attribute associated with routes received from the remote peer. Configurable value of ASNs to prepend. Length of the array may not exceed 10, and each ASN in the array must be an integer between 1 and 4294967295. AS_PATH is 4th in the decision tree when identical routes from multiple peers exist.',
              ),
              'multiExitDiscriminator?': type('number.integer').describe(
                'Configures the local metric associated with routes received from the remote peer. Routes from peers with lower metrics are will be preferred. Must be an integer between 0 and 4294967295. MED is 6th in the decision tree when identical routes from multiple peers exist.',
              ),
              'weight?': type('number.integer').describe(
                'Configures the local metric associated with routes received from the remote peer. Routes from peers with lower metrics are will be preferred. Must be an integer between 0 and 4294967295. MED is 6th in the decision tree when identical routes from multiple peers exist.',
              ),
            }).describe(
              '[optional] The BGP neighbor configuration for the VPN peer. Supported only for MX 19.1 and above.',
            ),
            'ecmpUplinkConfigs?': type(
              type({
                'id?': type('string').describe('ID of the ECMP uplink configuration'),
                'wan?': type("'WAN 1' | 'WAN 2' | 'WAN 3' | 'WAN 4'").describe(
                  'The WAN uplink associated with this ECMP configuration.',
                ),
                'privateSubnets?': type('string[]').describe(
                  'The list of the private subnets of the VPN peer',
                ),
                'ebgpNeighbor?': type({
                  'neighborIp?': type('string').describe('IPv4/IPv6 address of the neighbor'),
                  'sourceIp?': type('string').describe('Source IP of eBGP neighbor'),
                }).describe(
                  '[optional] The BGP neighbor configuration for the VPN peer. Supported only for MX 19.1 and above.',
                ),
              }),
            )
              .array()
              .describe(
                '[optional] The ECMP per-uplink BGP-over-IPsec configuration for the VPN peer.',
              ),
            'priorityInGroup?': type('number.integer').describe(
              '[optional] Represents the order of peer inside a group. If you submit a request with the numbers [1, 9, 999], these numbers will be automatically adjusted to a sequential order starting from 1. So, they will be changed to [1, 2, 3] to reflect their positions in the sequence.',
            ),
            'group?': type({
              'number?': type('number.integer').describe(
                '[optional] Represents the ordering of primary and backup tunnels group. primary and backup tunnels are grouped by this number. If you submit a request with the numbers [1, 9, 999], these numbers will be automatically adjusted to a sequential order starting from 1. So, they will be changed to [1, 2, 3] to reflect their positions in the sequence.',
              ),
              'failover?': type({
                'directToInternet?': type('boolean').describe(
                  '[optional] When both primary and backup tunnels are down, direct traffic to the internet. Traffic will be routed via the WAN',
                ),
              }).describe('[optional] Contains the failover configuration for the group.'),
              'activeActiveTunnel?': type('boolean').describe(
                '[optional] Both primary and backup tunnels are active.',
              ),
            }).describe(
              '[optional] Contains the mapping between primary tunnel and backup tunnels.',
            ),
          }),
        )
          .array()
          .describe('The list of VPN peers'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/vpnFirewallRules',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/vpnFirewallRules',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'rules?': type(
          type({
            'comment?': type('string').describe('Description of the rule (optional)'),
            policy: type("'allow' | 'deny'").describe(
              "'allow' or 'deny' traffic specified by this rule",
            ),
            protocol: type("'any' | 'icmp' | 'icmp6' | 'tcp' | 'udp'").describe(
              "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
            ),
            'srcPort?': type('string').describe(
              "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
            ),
            srcCidr: type('string').describe(
              "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
            ),
            'destPort?': type('string').describe(
              "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
            ),
            destCidr: type('string').describe(
              "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'sortOrder?': "'ascending' | 'descending'",
        'networkId?': 'string',
        'severity?': 'string',
        'types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'aaa_not_enabled',
              'acl_ipv4_conflict',
              'afc_height_empty',
              'afc_status_bad',
              'ap_became_repeater',
              'ap_noauth',
              'ap_tunnel_down',
              'arp_failure',
              'asymmetry',
              'aurora1_subnet_overlap',
              'aurora2_consilience',
              'auto_vpn_failure',
              'auto_vpn_uplink_decision',
              'bad_connectivity',
              'bad_gateway',
              'bad_ip6conf',
              'bad_ipconf',
              'bad_vlanconf',
              'ccd',
              'cellular_data_cap',
              'cellular_failover',
              'cellular_failover_bandwidth',
              'cellular_up_down',
              'certificate_enrollment',
              'certificate_expiration',
              'certificate_renewal',
              'client_wayfinding_clustering_warning',
              'client_wayfinding_missing_config',
              'cloud_archive_alert',
              'collisions_errors',
              'config_bad_fetch',
              'config_error',
              'config_stale',
              'configuration_change',
              'console_error_authorization',
              'console_error_timeout',
              'copp_drops',
              'country_mismatch',
              'crc_errors',
              'dashboard_config_generation_failure',
              'detected_country_mismatch',
              'device_access_issue',
              'device_config_failure',
              'device_no_space',
              'device_ping_status',
              'dfs_event_pattern',
              'dhcp_no_leases',
              'disassociation',
              'dns_down',
              'dom_stats_alert',
              'door_tamper',
              'eapol_test_failed',
              'ethernet_negotiation_failure',
              'eu_regulatory_firmware_mismatch',
              'fan_down',
              'fan_tray_failure',
              'fast_retrain',
              'firewall',
              'firmware_version',
              'frags_errors',
              'high_cpu_mx',
              'high_interference',
              'high_memory_mx',
              'high_temperature_mx',
              'http_acl_ipv6_conflict',
              'https_secure_port_conflict',
              'https_secure_trustpoint_missing',
              'https_session_modules_conflict',
              'image_sensor_failure',
              'insecure_sm_networks_disabled_enrollment_auth_alert',
              'insight_web_app',
              'invalid_config',
              'iot_orchestrator_grpc_down',
              'ip_conflict',
              'isp_issue_local_branch',
              'jabbers_errors',
              'known_hardware_problem',
              'l3_dynamic_routes_overflow',
              'l3_hosts_overflow',
              'lacp_configuration',
              'line_card_insufficient_power_shutdown',
              'line_vty_conflict',
              'line_vty_error',
              'low_flash_storage',
              'low_power',
              'mac_flap_alert',
              'manual_config_fix_required',
              'manual_country_mismatch',
              'mars_read_only_ap_unreachable',
              'mcg_dr_allowed_vlans_mismatch',
              'meraki_shelluser_conflict',
              'meraki_tdluser_conflict',
              'meraki_user_conflict',
              'mg_safe_mode',
              'mgmt_uplink_vlan_mismatch',
              'missing_config_options',
              'missized_errors',
              'mmc_issue',
              'modular_supervisor_node_group_mismatch',
              'module_down',
              'monitoring_stack_error',
              'monitoring_tls_tunnel_connected',
              'monitoring_unsupported_version',
              'mps_down',
              'netconf_abnormal',
              'netconf_acl_ipv6_conflict',
              'netconf_error_authentication',
              'netconf_error_timeout',
              'no_dna_license',
              'no_enough_vty_num',
              'no_telemetry',
              'node_check',
              'not_supported_compression_algorithm',
              'not_supported_hostkey_algorithm',
              'not_supported_kex_algorithm',
              'not_supported_mac_algorithm',
              'not_supported_publickey_algorithm',
              'not_supported_ssh_algorithm',
              'ntp_issue',
              'odd_upstream_gateway',
              'openroaming_firmware_incompatible',
              'pcc_apns_check_cert',
              'pcc_apns_expired',
              'pcc_apns_expires_soon',
              'pcc_duplicate_device_identifier',
              'pcc_duplicate_imei',
              'pcc_empty_device_identifier',
              'pcc_empty_imei',
              'pcc_self_signed_scep_expired',
              'pcc_self_signed_scep_expires_soon',
              'pending_config_approval',
              'poe_denied',
              'poe_overload',
              'poe_power_error',
              'port_channel_mixed_speed_ports',
              'port_error_disabled',
              'primary_uplink_status',
              'probe_cable_unknown',
              'push_api_device_availability',
              'radar_detection',
              'radius_ca_certificate_installation',
              'reboot_count',
              'reboot_count_no_xmit_mon',
              'reboot_count_panic',
              'reg_dom_mismatch',
              'rogue_dhcp',
              'rps_backup',
              'rps_down',
              'secure_connect_auth_failure',
              'secure_connect_auth_in_progress',
              'secure_connect_auth_timeout',
              'snmp_community_string_too_long',
              'speed_downshift',
              'ssh_error_authentication',
              'ssh_error_authorization',
              'ssh_error_timeout',
              'ssh_port_rotary_conflict',
              'ssid_radius_server',
              'stack_cable_auth_failure',
              'stack_link_flaps',
              'stack_misconfigured',
              'stack_not_configured',
              'stack_platform_mismatch',
              'stack_port_errors',
              'stack_power_priority_conflict',
              'stack_power_supply_count_unbalanced',
              'stack_power_topology',
              'stack_version_mismatch',
              'start_monitoring_provisioning',
              'sticky_client',
              'storm_control',
              'stp_bpdu_conflict',
              'stp_bpdu_delay',
              'stp_bpduguard_active',
              'stp_loopguard_active',
              'stp_root_status_changed',
              'stp_rootguard_active',
              'stp_tcn_errors',
              'successful_connect_degraded',
              'switch_critical_temperature',
              'switch_not_setup_as_stack',
              'switch_required_vlans_missing',
              'switch_reserved_vlans',
              'switchport_allowed_vlans_missing',
              'telemetry_collector_cert_expiration',
              'telemetry_streaming_failure',
              'temperature_cable_disconnect',
              'thousand_eyes_application_alert',
              'time_to_connect_degraded',
              'traffic_shaping_rule_saturation',
              'ttl_expiration',
              'udld_err_n_mismatch',
              'udld_err_tx_rx_loop',
              'udld_err_unidir',
              'unknown_config_options',
              'unreachable',
              'unseen',
              'uplink_saturation',
              'using_mtun_http',
              'vlan_disconnect',
              'vlan_mismatch',
              'vlan_prefix_starvation',
              'vmx_incompatible_firmware',
              'voip_jitter',
              'voip_mos',
              'voip_packet_loss',
              'vpn_backhaul',
              'vpn_outage',
              'vrrp_failover',
              'vwlc_unclaimed_standby',
              'wan_latency',
              'wan_packet_loss',
              'wan_status',
              'wan_usage',
              'water_cable_disconnect',
              'water_usb_connect',
              'wireless_capacity_degraded',
              'wireless_coverage_degraded',
              'wlc_add_standby',
              'wlc_ap_guardrail',
              'wlc_ap_limit',
              'wlc_ap_onboard',
              'wlc_ha_active_recovery',
              'wlc_ha_fail_over_past_day',
              'wlc_ha_standby_offline',
              'wlc_ha_standby_recovery',
              'wlc_interface_errors',
              'wlc_unassigned_ap',
              'wpa3_warning',
              'wrong_console_credentials',
              'yang_authz_conflict',
              'yang_process_abnormal',
              'z_canary_alert',
              'z_canary_priority_alert',
            ),
          ).array(),
        ),
        'tsStart?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tsEnd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'category?':
          "'configuration' | 'connectivity' | 'device_health' | 'experience_metrics' | 'insights'",
        'sortBy?': "'category' | 'dismissedAt' | 'resolvedAt' | 'severity' | 'startedAt'",
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'deviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'Campus Gateway' | 'Catalyst AP' | 'Catalyst Controller' | 'Catalyst Switch' | 'MCG' | 'MG' | 'MR' | 'MS' | 'MT' | 'MV' | 'MX' | 'VMX' | 'WLC' | 'Z'",
          ).array(),
        ),
        'deviceTags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dismissed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'suppressAlertsForOfflineNodes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/dismiss',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        alertIds: type('string[]').describe(
          'Array of alert IDs in this organization to dismiss. Missing or inaccessible alert IDs return 404.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkId?': 'string',
        'severity?': 'string',
        'types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'aaa_not_enabled',
              'acl_ipv4_conflict',
              'afc_height_empty',
              'afc_status_bad',
              'ap_became_repeater',
              'ap_noauth',
              'ap_tunnel_down',
              'arp_failure',
              'asymmetry',
              'aurora1_subnet_overlap',
              'aurora2_consilience',
              'auto_vpn_failure',
              'auto_vpn_uplink_decision',
              'bad_connectivity',
              'bad_gateway',
              'bad_ip6conf',
              'bad_ipconf',
              'bad_vlanconf',
              'ccd',
              'cellular_data_cap',
              'cellular_failover',
              'cellular_failover_bandwidth',
              'cellular_up_down',
              'certificate_enrollment',
              'certificate_expiration',
              'certificate_renewal',
              'client_wayfinding_clustering_warning',
              'client_wayfinding_missing_config',
              'cloud_archive_alert',
              'collisions_errors',
              'config_bad_fetch',
              'config_error',
              'config_stale',
              'configuration_change',
              'console_error_authorization',
              'console_error_timeout',
              'copp_drops',
              'country_mismatch',
              'crc_errors',
              'dashboard_config_generation_failure',
              'detected_country_mismatch',
              'device_access_issue',
              'device_config_failure',
              'device_no_space',
              'device_ping_status',
              'dfs_event_pattern',
              'dhcp_no_leases',
              'disassociation',
              'dns_down',
              'dom_stats_alert',
              'door_tamper',
              'eapol_test_failed',
              'ethernet_negotiation_failure',
              'eu_regulatory_firmware_mismatch',
              'fan_down',
              'fan_tray_failure',
              'fast_retrain',
              'firewall',
              'firmware_version',
              'frags_errors',
              'high_cpu_mx',
              'high_interference',
              'high_memory_mx',
              'high_temperature_mx',
              'http_acl_ipv6_conflict',
              'https_secure_port_conflict',
              'https_secure_trustpoint_missing',
              'https_session_modules_conflict',
              'image_sensor_failure',
              'insecure_sm_networks_disabled_enrollment_auth_alert',
              'insight_web_app',
              'invalid_config',
              'iot_orchestrator_grpc_down',
              'ip_conflict',
              'isp_issue_local_branch',
              'jabbers_errors',
              'known_hardware_problem',
              'l3_dynamic_routes_overflow',
              'l3_hosts_overflow',
              'lacp_configuration',
              'line_card_insufficient_power_shutdown',
              'line_vty_conflict',
              'line_vty_error',
              'low_flash_storage',
              'low_power',
              'mac_flap_alert',
              'manual_config_fix_required',
              'manual_country_mismatch',
              'mars_read_only_ap_unreachable',
              'mcg_dr_allowed_vlans_mismatch',
              'meraki_shelluser_conflict',
              'meraki_tdluser_conflict',
              'meraki_user_conflict',
              'mg_safe_mode',
              'mgmt_uplink_vlan_mismatch',
              'missing_config_options',
              'missized_errors',
              'mmc_issue',
              'modular_supervisor_node_group_mismatch',
              'module_down',
              'monitoring_stack_error',
              'monitoring_tls_tunnel_connected',
              'monitoring_unsupported_version',
              'mps_down',
              'netconf_abnormal',
              'netconf_acl_ipv6_conflict',
              'netconf_error_authentication',
              'netconf_error_timeout',
              'no_dna_license',
              'no_enough_vty_num',
              'no_telemetry',
              'node_check',
              'not_supported_compression_algorithm',
              'not_supported_hostkey_algorithm',
              'not_supported_kex_algorithm',
              'not_supported_mac_algorithm',
              'not_supported_publickey_algorithm',
              'not_supported_ssh_algorithm',
              'ntp_issue',
              'odd_upstream_gateway',
              'openroaming_firmware_incompatible',
              'pcc_apns_check_cert',
              'pcc_apns_expired',
              'pcc_apns_expires_soon',
              'pcc_duplicate_device_identifier',
              'pcc_duplicate_imei',
              'pcc_empty_device_identifier',
              'pcc_empty_imei',
              'pcc_self_signed_scep_expired',
              'pcc_self_signed_scep_expires_soon',
              'pending_config_approval',
              'poe_denied',
              'poe_overload',
              'poe_power_error',
              'port_channel_mixed_speed_ports',
              'port_error_disabled',
              'primary_uplink_status',
              'probe_cable_unknown',
              'push_api_device_availability',
              'radar_detection',
              'radius_ca_certificate_installation',
              'reboot_count',
              'reboot_count_no_xmit_mon',
              'reboot_count_panic',
              'reg_dom_mismatch',
              'rogue_dhcp',
              'rps_backup',
              'rps_down',
              'secure_connect_auth_failure',
              'secure_connect_auth_in_progress',
              'secure_connect_auth_timeout',
              'snmp_community_string_too_long',
              'speed_downshift',
              'ssh_error_authentication',
              'ssh_error_authorization',
              'ssh_error_timeout',
              'ssh_port_rotary_conflict',
              'ssid_radius_server',
              'stack_cable_auth_failure',
              'stack_link_flaps',
              'stack_misconfigured',
              'stack_not_configured',
              'stack_platform_mismatch',
              'stack_port_errors',
              'stack_power_priority_conflict',
              'stack_power_supply_count_unbalanced',
              'stack_power_topology',
              'stack_version_mismatch',
              'start_monitoring_provisioning',
              'sticky_client',
              'storm_control',
              'stp_bpdu_conflict',
              'stp_bpdu_delay',
              'stp_bpduguard_active',
              'stp_loopguard_active',
              'stp_root_status_changed',
              'stp_rootguard_active',
              'stp_tcn_errors',
              'successful_connect_degraded',
              'switch_critical_temperature',
              'switch_not_setup_as_stack',
              'switch_required_vlans_missing',
              'switch_reserved_vlans',
              'switchport_allowed_vlans_missing',
              'telemetry_collector_cert_expiration',
              'telemetry_streaming_failure',
              'temperature_cable_disconnect',
              'thousand_eyes_application_alert',
              'time_to_connect_degraded',
              'traffic_shaping_rule_saturation',
              'ttl_expiration',
              'udld_err_n_mismatch',
              'udld_err_tx_rx_loop',
              'udld_err_unidir',
              'unknown_config_options',
              'unreachable',
              'unseen',
              'uplink_saturation',
              'using_mtun_http',
              'vlan_disconnect',
              'vlan_mismatch',
              'vlan_prefix_starvation',
              'vmx_incompatible_firmware',
              'voip_jitter',
              'voip_mos',
              'voip_packet_loss',
              'vpn_backhaul',
              'vpn_outage',
              'vrrp_failover',
              'vwlc_unclaimed_standby',
              'wan_latency',
              'wan_packet_loss',
              'wan_status',
              'wan_usage',
              'water_cable_disconnect',
              'water_usb_connect',
              'wireless_capacity_degraded',
              'wireless_coverage_degraded',
              'wlc_add_standby',
              'wlc_ap_guardrail',
              'wlc_ap_limit',
              'wlc_ap_onboard',
              'wlc_ha_active_recovery',
              'wlc_ha_fail_over_past_day',
              'wlc_ha_standby_offline',
              'wlc_ha_standby_recovery',
              'wlc_interface_errors',
              'wlc_unassigned_ap',
              'wpa3_warning',
              'wrong_console_credentials',
              'yang_authz_conflict',
              'yang_process_abnormal',
              'z_canary_alert',
              'z_canary_priority_alert',
            ),
          ).array(),
        ),
        'tsStart?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tsEnd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'category?':
          "'configuration' | 'connectivity' | 'device_health' | 'experience_metrics' | 'insights'",
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'deviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'Campus Gateway' | 'Catalyst AP' | 'Catalyst Controller' | 'Catalyst Switch' | 'MCG' | 'MG' | 'MR' | 'MS' | 'MT' | 'MV' | 'MX' | 'VMX' | 'WLC' | 'Z'",
          ).array(),
        ),
        'deviceTags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dismissed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'suppressAlertsForOfflineNodes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'sortOrder?': "'ascending' | 'descending'",
        'networkId?': 'string',
        'severity?': 'string',
        'types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'aaa_not_enabled',
              'acl_ipv4_conflict',
              'afc_height_empty',
              'afc_status_bad',
              'ap_became_repeater',
              'ap_noauth',
              'ap_tunnel_down',
              'arp_failure',
              'asymmetry',
              'aurora1_subnet_overlap',
              'aurora2_consilience',
              'auto_vpn_failure',
              'auto_vpn_uplink_decision',
              'bad_connectivity',
              'bad_gateway',
              'bad_ip6conf',
              'bad_ipconf',
              'bad_vlanconf',
              'ccd',
              'cellular_data_cap',
              'cellular_failover',
              'cellular_failover_bandwidth',
              'cellular_up_down',
              'certificate_enrollment',
              'certificate_expiration',
              'certificate_renewal',
              'client_wayfinding_clustering_warning',
              'client_wayfinding_missing_config',
              'cloud_archive_alert',
              'collisions_errors',
              'config_bad_fetch',
              'config_error',
              'config_stale',
              'configuration_change',
              'console_error_authorization',
              'console_error_timeout',
              'copp_drops',
              'country_mismatch',
              'crc_errors',
              'dashboard_config_generation_failure',
              'detected_country_mismatch',
              'device_access_issue',
              'device_config_failure',
              'device_no_space',
              'device_ping_status',
              'dfs_event_pattern',
              'dhcp_no_leases',
              'disassociation',
              'dns_down',
              'dom_stats_alert',
              'door_tamper',
              'eapol_test_failed',
              'ethernet_negotiation_failure',
              'eu_regulatory_firmware_mismatch',
              'fan_down',
              'fan_tray_failure',
              'fast_retrain',
              'firewall',
              'firmware_version',
              'frags_errors',
              'high_cpu_mx',
              'high_interference',
              'high_memory_mx',
              'high_temperature_mx',
              'http_acl_ipv6_conflict',
              'https_secure_port_conflict',
              'https_secure_trustpoint_missing',
              'https_session_modules_conflict',
              'image_sensor_failure',
              'insecure_sm_networks_disabled_enrollment_auth_alert',
              'insight_web_app',
              'invalid_config',
              'iot_orchestrator_grpc_down',
              'ip_conflict',
              'isp_issue_local_branch',
              'jabbers_errors',
              'known_hardware_problem',
              'l3_dynamic_routes_overflow',
              'l3_hosts_overflow',
              'lacp_configuration',
              'line_card_insufficient_power_shutdown',
              'line_vty_conflict',
              'line_vty_error',
              'low_flash_storage',
              'low_power',
              'mac_flap_alert',
              'manual_config_fix_required',
              'manual_country_mismatch',
              'mars_read_only_ap_unreachable',
              'mcg_dr_allowed_vlans_mismatch',
              'meraki_shelluser_conflict',
              'meraki_tdluser_conflict',
              'meraki_user_conflict',
              'mg_safe_mode',
              'mgmt_uplink_vlan_mismatch',
              'missing_config_options',
              'missized_errors',
              'mmc_issue',
              'modular_supervisor_node_group_mismatch',
              'module_down',
              'monitoring_stack_error',
              'monitoring_tls_tunnel_connected',
              'monitoring_unsupported_version',
              'mps_down',
              'netconf_abnormal',
              'netconf_acl_ipv6_conflict',
              'netconf_error_authentication',
              'netconf_error_timeout',
              'no_dna_license',
              'no_enough_vty_num',
              'no_telemetry',
              'node_check',
              'not_supported_compression_algorithm',
              'not_supported_hostkey_algorithm',
              'not_supported_kex_algorithm',
              'not_supported_mac_algorithm',
              'not_supported_publickey_algorithm',
              'not_supported_ssh_algorithm',
              'ntp_issue',
              'odd_upstream_gateway',
              'openroaming_firmware_incompatible',
              'pcc_apns_check_cert',
              'pcc_apns_expired',
              'pcc_apns_expires_soon',
              'pcc_duplicate_device_identifier',
              'pcc_duplicate_imei',
              'pcc_empty_device_identifier',
              'pcc_empty_imei',
              'pcc_self_signed_scep_expired',
              'pcc_self_signed_scep_expires_soon',
              'pending_config_approval',
              'poe_denied',
              'poe_overload',
              'poe_power_error',
              'port_channel_mixed_speed_ports',
              'port_error_disabled',
              'primary_uplink_status',
              'probe_cable_unknown',
              'push_api_device_availability',
              'radar_detection',
              'radius_ca_certificate_installation',
              'reboot_count',
              'reboot_count_no_xmit_mon',
              'reboot_count_panic',
              'reg_dom_mismatch',
              'rogue_dhcp',
              'rps_backup',
              'rps_down',
              'secure_connect_auth_failure',
              'secure_connect_auth_in_progress',
              'secure_connect_auth_timeout',
              'snmp_community_string_too_long',
              'speed_downshift',
              'ssh_error_authentication',
              'ssh_error_authorization',
              'ssh_error_timeout',
              'ssh_port_rotary_conflict',
              'ssid_radius_server',
              'stack_cable_auth_failure',
              'stack_link_flaps',
              'stack_misconfigured',
              'stack_not_configured',
              'stack_platform_mismatch',
              'stack_port_errors',
              'stack_power_priority_conflict',
              'stack_power_supply_count_unbalanced',
              'stack_power_topology',
              'stack_version_mismatch',
              'start_monitoring_provisioning',
              'sticky_client',
              'storm_control',
              'stp_bpdu_conflict',
              'stp_bpdu_delay',
              'stp_bpduguard_active',
              'stp_loopguard_active',
              'stp_root_status_changed',
              'stp_rootguard_active',
              'stp_tcn_errors',
              'successful_connect_degraded',
              'switch_critical_temperature',
              'switch_not_setup_as_stack',
              'switch_required_vlans_missing',
              'switch_reserved_vlans',
              'switchport_allowed_vlans_missing',
              'telemetry_collector_cert_expiration',
              'telemetry_streaming_failure',
              'temperature_cable_disconnect',
              'thousand_eyes_application_alert',
              'time_to_connect_degraded',
              'traffic_shaping_rule_saturation',
              'ttl_expiration',
              'udld_err_n_mismatch',
              'udld_err_tx_rx_loop',
              'udld_err_unidir',
              'unknown_config_options',
              'unreachable',
              'unseen',
              'uplink_saturation',
              'using_mtun_http',
              'vlan_disconnect',
              'vlan_mismatch',
              'vlan_prefix_starvation',
              'vmx_incompatible_firmware',
              'voip_jitter',
              'voip_mos',
              'voip_packet_loss',
              'vpn_backhaul',
              'vpn_outage',
              'vrrp_failover',
              'vwlc_unclaimed_standby',
              'wan_latency',
              'wan_packet_loss',
              'wan_status',
              'wan_usage',
              'water_cable_disconnect',
              'water_usb_connect',
              'wireless_capacity_degraded',
              'wireless_coverage_degraded',
              'wlc_add_standby',
              'wlc_ap_guardrail',
              'wlc_ap_limit',
              'wlc_ap_onboard',
              'wlc_ha_active_recovery',
              'wlc_ha_fail_over_past_day',
              'wlc_ha_standby_offline',
              'wlc_ha_standby_recovery',
              'wlc_interface_errors',
              'wlc_unassigned_ap',
              'wpa3_warning',
              'wrong_console_credentials',
              'yang_authz_conflict',
              'yang_process_abnormal',
              'z_canary_alert',
              'z_canary_priority_alert',
            ),
          ).array(),
        ),
        'tsStart?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tsEnd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'category?':
          "'configuration' | 'connectivity' | 'device_health' | 'experience_metrics' | 'insights'",
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'deviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'Campus Gateway' | 'Catalyst AP' | 'Catalyst Controller' | 'Catalyst Switch' | 'MCG' | 'MG' | 'MR' | 'MS' | 'MT' | 'MV' | 'MX' | 'VMX' | 'WLC' | 'Z'",
          ).array(),
        ),
        'deviceTags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dismissed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'suppressAlertsForOfflineNodes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/byType',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'sortOrder?': "'ascending' | 'descending'",
        'networkId?': 'string',
        'severity?': 'string',
        'types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'aaa_not_enabled',
              'acl_ipv4_conflict',
              'afc_height_empty',
              'afc_status_bad',
              'ap_became_repeater',
              'ap_noauth',
              'ap_tunnel_down',
              'arp_failure',
              'asymmetry',
              'aurora1_subnet_overlap',
              'aurora2_consilience',
              'auto_vpn_failure',
              'auto_vpn_uplink_decision',
              'bad_connectivity',
              'bad_gateway',
              'bad_ip6conf',
              'bad_ipconf',
              'bad_vlanconf',
              'ccd',
              'cellular_data_cap',
              'cellular_failover',
              'cellular_failover_bandwidth',
              'cellular_up_down',
              'certificate_enrollment',
              'certificate_expiration',
              'certificate_renewal',
              'client_wayfinding_clustering_warning',
              'client_wayfinding_missing_config',
              'cloud_archive_alert',
              'collisions_errors',
              'config_bad_fetch',
              'config_error',
              'config_stale',
              'configuration_change',
              'console_error_authorization',
              'console_error_timeout',
              'copp_drops',
              'country_mismatch',
              'crc_errors',
              'dashboard_config_generation_failure',
              'detected_country_mismatch',
              'device_access_issue',
              'device_config_failure',
              'device_no_space',
              'device_ping_status',
              'dfs_event_pattern',
              'dhcp_no_leases',
              'disassociation',
              'dns_down',
              'dom_stats_alert',
              'door_tamper',
              'eapol_test_failed',
              'ethernet_negotiation_failure',
              'eu_regulatory_firmware_mismatch',
              'fan_down',
              'fan_tray_failure',
              'fast_retrain',
              'firewall',
              'firmware_version',
              'frags_errors',
              'high_cpu_mx',
              'high_interference',
              'high_memory_mx',
              'high_temperature_mx',
              'http_acl_ipv6_conflict',
              'https_secure_port_conflict',
              'https_secure_trustpoint_missing',
              'https_session_modules_conflict',
              'image_sensor_failure',
              'insecure_sm_networks_disabled_enrollment_auth_alert',
              'insight_web_app',
              'invalid_config',
              'iot_orchestrator_grpc_down',
              'ip_conflict',
              'isp_issue_local_branch',
              'jabbers_errors',
              'known_hardware_problem',
              'l3_dynamic_routes_overflow',
              'l3_hosts_overflow',
              'lacp_configuration',
              'line_card_insufficient_power_shutdown',
              'line_vty_conflict',
              'line_vty_error',
              'low_flash_storage',
              'low_power',
              'mac_flap_alert',
              'manual_config_fix_required',
              'manual_country_mismatch',
              'mars_read_only_ap_unreachable',
              'mcg_dr_allowed_vlans_mismatch',
              'meraki_shelluser_conflict',
              'meraki_tdluser_conflict',
              'meraki_user_conflict',
              'mg_safe_mode',
              'mgmt_uplink_vlan_mismatch',
              'missing_config_options',
              'missized_errors',
              'mmc_issue',
              'modular_supervisor_node_group_mismatch',
              'module_down',
              'monitoring_stack_error',
              'monitoring_tls_tunnel_connected',
              'monitoring_unsupported_version',
              'mps_down',
              'netconf_abnormal',
              'netconf_acl_ipv6_conflict',
              'netconf_error_authentication',
              'netconf_error_timeout',
              'no_dna_license',
              'no_enough_vty_num',
              'no_telemetry',
              'node_check',
              'not_supported_compression_algorithm',
              'not_supported_hostkey_algorithm',
              'not_supported_kex_algorithm',
              'not_supported_mac_algorithm',
              'not_supported_publickey_algorithm',
              'not_supported_ssh_algorithm',
              'ntp_issue',
              'odd_upstream_gateway',
              'openroaming_firmware_incompatible',
              'pcc_apns_check_cert',
              'pcc_apns_expired',
              'pcc_apns_expires_soon',
              'pcc_duplicate_device_identifier',
              'pcc_duplicate_imei',
              'pcc_empty_device_identifier',
              'pcc_empty_imei',
              'pcc_self_signed_scep_expired',
              'pcc_self_signed_scep_expires_soon',
              'pending_config_approval',
              'poe_denied',
              'poe_overload',
              'poe_power_error',
              'port_channel_mixed_speed_ports',
              'port_error_disabled',
              'primary_uplink_status',
              'probe_cable_unknown',
              'push_api_device_availability',
              'radar_detection',
              'radius_ca_certificate_installation',
              'reboot_count',
              'reboot_count_no_xmit_mon',
              'reboot_count_panic',
              'reg_dom_mismatch',
              'rogue_dhcp',
              'rps_backup',
              'rps_down',
              'secure_connect_auth_failure',
              'secure_connect_auth_in_progress',
              'secure_connect_auth_timeout',
              'snmp_community_string_too_long',
              'speed_downshift',
              'ssh_error_authentication',
              'ssh_error_authorization',
              'ssh_error_timeout',
              'ssh_port_rotary_conflict',
              'ssid_radius_server',
              'stack_cable_auth_failure',
              'stack_link_flaps',
              'stack_misconfigured',
              'stack_not_configured',
              'stack_platform_mismatch',
              'stack_port_errors',
              'stack_power_priority_conflict',
              'stack_power_supply_count_unbalanced',
              'stack_power_topology',
              'stack_version_mismatch',
              'start_monitoring_provisioning',
              'sticky_client',
              'storm_control',
              'stp_bpdu_conflict',
              'stp_bpdu_delay',
              'stp_bpduguard_active',
              'stp_loopguard_active',
              'stp_root_status_changed',
              'stp_rootguard_active',
              'stp_tcn_errors',
              'successful_connect_degraded',
              'switch_critical_temperature',
              'switch_not_setup_as_stack',
              'switch_required_vlans_missing',
              'switch_reserved_vlans',
              'switchport_allowed_vlans_missing',
              'telemetry_collector_cert_expiration',
              'telemetry_streaming_failure',
              'temperature_cable_disconnect',
              'thousand_eyes_application_alert',
              'time_to_connect_degraded',
              'traffic_shaping_rule_saturation',
              'ttl_expiration',
              'udld_err_n_mismatch',
              'udld_err_tx_rx_loop',
              'udld_err_unidir',
              'unknown_config_options',
              'unreachable',
              'unseen',
              'uplink_saturation',
              'using_mtun_http',
              'vlan_disconnect',
              'vlan_mismatch',
              'vlan_prefix_starvation',
              'vmx_incompatible_firmware',
              'voip_jitter',
              'voip_mos',
              'voip_packet_loss',
              'vpn_backhaul',
              'vpn_outage',
              'vrrp_failover',
              'vwlc_unclaimed_standby',
              'wan_latency',
              'wan_packet_loss',
              'wan_status',
              'wan_usage',
              'water_cable_disconnect',
              'water_usb_connect',
              'wireless_capacity_degraded',
              'wireless_coverage_degraded',
              'wlc_add_standby',
              'wlc_ap_guardrail',
              'wlc_ap_limit',
              'wlc_ap_onboard',
              'wlc_ha_active_recovery',
              'wlc_ha_fail_over_past_day',
              'wlc_ha_standby_offline',
              'wlc_ha_standby_recovery',
              'wlc_interface_errors',
              'wlc_unassigned_ap',
              'wpa3_warning',
              'wrong_console_credentials',
              'yang_authz_conflict',
              'yang_process_abnormal',
              'z_canary_alert',
              'z_canary_priority_alert',
            ),
          ).array(),
        ),
        'tsStart?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tsEnd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'category?':
          "'configuration' | 'connectivity' | 'device_health' | 'experience_metrics' | 'insights'",
        'sortBy?': "'count' | 'lastAlertedAt' | 'networkCount' | 'severity' | 'startedAt'",
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'deviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'Campus Gateway' | 'Catalyst AP' | 'Catalyst Controller' | 'Catalyst Switch' | 'MCG' | 'MG' | 'MR' | 'MS' | 'MT' | 'MV' | 'MX' | 'VMX' | 'WLC' | 'Z'",
          ).array(),
        ),
        'deviceTags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dismissed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resolved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeDeviceTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeNetworks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'suppressAlertsForOfflineNodes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/historical',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        segmentDuration: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'networkId?': 'string',
        'severity?': 'string',
        'types?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'aaa_not_enabled',
              'acl_ipv4_conflict',
              'afc_height_empty',
              'afc_status_bad',
              'ap_became_repeater',
              'ap_noauth',
              'ap_tunnel_down',
              'arp_failure',
              'asymmetry',
              'aurora1_subnet_overlap',
              'aurora2_consilience',
              'auto_vpn_failure',
              'auto_vpn_uplink_decision',
              'bad_connectivity',
              'bad_gateway',
              'bad_ip6conf',
              'bad_ipconf',
              'bad_vlanconf',
              'ccd',
              'cellular_data_cap',
              'cellular_failover',
              'cellular_failover_bandwidth',
              'cellular_up_down',
              'certificate_enrollment',
              'certificate_expiration',
              'certificate_renewal',
              'client_wayfinding_clustering_warning',
              'client_wayfinding_missing_config',
              'cloud_archive_alert',
              'collisions_errors',
              'config_bad_fetch',
              'config_error',
              'config_stale',
              'configuration_change',
              'console_error_authorization',
              'console_error_timeout',
              'copp_drops',
              'country_mismatch',
              'crc_errors',
              'dashboard_config_generation_failure',
              'detected_country_mismatch',
              'device_access_issue',
              'device_config_failure',
              'device_no_space',
              'device_ping_status',
              'dfs_event_pattern',
              'dhcp_no_leases',
              'disassociation',
              'dns_down',
              'dom_stats_alert',
              'door_tamper',
              'eapol_test_failed',
              'ethernet_negotiation_failure',
              'eu_regulatory_firmware_mismatch',
              'fan_down',
              'fan_tray_failure',
              'fast_retrain',
              'firewall',
              'firmware_version',
              'frags_errors',
              'high_cpu_mx',
              'high_interference',
              'high_memory_mx',
              'high_temperature_mx',
              'http_acl_ipv6_conflict',
              'https_secure_port_conflict',
              'https_secure_trustpoint_missing',
              'https_session_modules_conflict',
              'image_sensor_failure',
              'insecure_sm_networks_disabled_enrollment_auth_alert',
              'insight_web_app',
              'invalid_config',
              'iot_orchestrator_grpc_down',
              'ip_conflict',
              'isp_issue_local_branch',
              'jabbers_errors',
              'known_hardware_problem',
              'l3_dynamic_routes_overflow',
              'l3_hosts_overflow',
              'lacp_configuration',
              'line_card_insufficient_power_shutdown',
              'line_vty_conflict',
              'line_vty_error',
              'low_flash_storage',
              'low_power',
              'mac_flap_alert',
              'manual_config_fix_required',
              'manual_country_mismatch',
              'mars_read_only_ap_unreachable',
              'mcg_dr_allowed_vlans_mismatch',
              'meraki_shelluser_conflict',
              'meraki_tdluser_conflict',
              'meraki_user_conflict',
              'mg_safe_mode',
              'mgmt_uplink_vlan_mismatch',
              'missing_config_options',
              'missized_errors',
              'mmc_issue',
              'modular_supervisor_node_group_mismatch',
              'module_down',
              'monitoring_stack_error',
              'monitoring_tls_tunnel_connected',
              'monitoring_unsupported_version',
              'mps_down',
              'netconf_abnormal',
              'netconf_acl_ipv6_conflict',
              'netconf_error_authentication',
              'netconf_error_timeout',
              'no_dna_license',
              'no_enough_vty_num',
              'no_telemetry',
              'node_check',
              'not_supported_compression_algorithm',
              'not_supported_hostkey_algorithm',
              'not_supported_kex_algorithm',
              'not_supported_mac_algorithm',
              'not_supported_publickey_algorithm',
              'not_supported_ssh_algorithm',
              'ntp_issue',
              'odd_upstream_gateway',
              'openroaming_firmware_incompatible',
              'pcc_apns_check_cert',
              'pcc_apns_expired',
              'pcc_apns_expires_soon',
              'pcc_duplicate_device_identifier',
              'pcc_duplicate_imei',
              'pcc_empty_device_identifier',
              'pcc_empty_imei',
              'pcc_self_signed_scep_expired',
              'pcc_self_signed_scep_expires_soon',
              'pending_config_approval',
              'poe_denied',
              'poe_overload',
              'poe_power_error',
              'port_channel_mixed_speed_ports',
              'port_error_disabled',
              'primary_uplink_status',
              'probe_cable_unknown',
              'push_api_device_availability',
              'radar_detection',
              'radius_ca_certificate_installation',
              'reboot_count',
              'reboot_count_no_xmit_mon',
              'reboot_count_panic',
              'reg_dom_mismatch',
              'rogue_dhcp',
              'rps_backup',
              'rps_down',
              'secure_connect_auth_failure',
              'secure_connect_auth_in_progress',
              'secure_connect_auth_timeout',
              'snmp_community_string_too_long',
              'speed_downshift',
              'ssh_error_authentication',
              'ssh_error_authorization',
              'ssh_error_timeout',
              'ssh_port_rotary_conflict',
              'ssid_radius_server',
              'stack_cable_auth_failure',
              'stack_link_flaps',
              'stack_misconfigured',
              'stack_not_configured',
              'stack_platform_mismatch',
              'stack_port_errors',
              'stack_power_priority_conflict',
              'stack_power_supply_count_unbalanced',
              'stack_power_topology',
              'stack_version_mismatch',
              'start_monitoring_provisioning',
              'sticky_client',
              'storm_control',
              'stp_bpdu_conflict',
              'stp_bpdu_delay',
              'stp_bpduguard_active',
              'stp_loopguard_active',
              'stp_root_status_changed',
              'stp_rootguard_active',
              'stp_tcn_errors',
              'successful_connect_degraded',
              'switch_critical_temperature',
              'switch_not_setup_as_stack',
              'switch_required_vlans_missing',
              'switch_reserved_vlans',
              'switchport_allowed_vlans_missing',
              'telemetry_collector_cert_expiration',
              'telemetry_streaming_failure',
              'temperature_cable_disconnect',
              'thousand_eyes_application_alert',
              'time_to_connect_degraded',
              'traffic_shaping_rule_saturation',
              'ttl_expiration',
              'udld_err_n_mismatch',
              'udld_err_tx_rx_loop',
              'udld_err_unidir',
              'unknown_config_options',
              'unreachable',
              'unseen',
              'uplink_saturation',
              'using_mtun_http',
              'vlan_disconnect',
              'vlan_mismatch',
              'vlan_prefix_starvation',
              'vmx_incompatible_firmware',
              'voip_jitter',
              'voip_mos',
              'voip_packet_loss',
              'vpn_backhaul',
              'vpn_outage',
              'vrrp_failover',
              'vwlc_unclaimed_standby',
              'wan_latency',
              'wan_packet_loss',
              'wan_status',
              'wan_usage',
              'water_cable_disconnect',
              'water_usb_connect',
              'wireless_capacity_degraded',
              'wireless_coverage_degraded',
              'wlc_add_standby',
              'wlc_ap_guardrail',
              'wlc_ap_limit',
              'wlc_ap_onboard',
              'wlc_ha_active_recovery',
              'wlc_ha_fail_over_past_day',
              'wlc_ha_standby_offline',
              'wlc_ha_standby_recovery',
              'wlc_interface_errors',
              'wlc_unassigned_ap',
              'wpa3_warning',
              'wrong_console_credentials',
              'yang_authz_conflict',
              'yang_process_abnormal',
              'z_canary_alert',
              'z_canary_priority_alert',
            ),
          ).array(),
        ),
        tsStart: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'tsEnd?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'category?':
          "'configuration' | 'connectivity' | 'device_health' | 'experience_metrics' | 'insights'",
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'deviceTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'Campus Gateway' | 'Catalyst AP' | 'Catalyst Controller' | 'Catalyst Switch' | 'MCG' | 'MG' | 'MR' | 'MS' | 'MT' | 'MV' | 'MX' | 'VMX' | 'WLC' | 'Z'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/profiles',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/profiles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the alert profile'),
        networkIds: type('string[]').describe('Networks associated with this alert profile'),
        alertTypes: type('string[]').describe('Alert types associated with this alert profile'),
        'alertScheduleId?': type('string | null').describe(
          'ID of the alert schedule associated with this profile',
        ),
        configuration: type({
          enabled: type('boolean').describe('Whether the alerts are enabled'),
          'maintenance?': type({
            'silencing?': type({
              'enabled?': type('boolean').describe(
                'Whether silencing is enabled in maintenance mode',
              ),
            }).describe('Silencing configuration for maintenance'),
          }).describe('Maintenance configuration for this profile'),
          alertDestinations: type({
            email: type({
              enabled: type('boolean').describe(
                'Whether or not the email channel is enabled for this alert type',
              ),
              'recipients?': type('string[]').describe(
                'List of email addresses to receive the notifications',
              ),
            }).describe('Email channel configuration'),
            'sms?': type({
              enabled: type('boolean').describe(
                'Whether or not the sms channel is enabled for this alert type',
              ),
              'recipients?': type('string[]').describe(
                'List of sms recipient phone numbers to receive the notifications',
              ),
            }).describe('SMS channel configuration'),
            webhook: type({
              enabled: type('boolean').describe(
                'Whether or not the webhook channel is enabled for this alert type',
              ),
              'recipients?': type('string[]').describe('List of webhook recipient ids'),
            }).describe('Webhook channel configuration'),
          }).describe('List of alert channels and destinations for the alert type'),
        }).describe('Alert configuration for this profile'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/assurance/alerts/profiles/:profileId',
    sValidator('param', type({ organizationId: 'string', profileId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the alert profile'),
        networkIds: type('string[]').describe('Networks associated with this alert profile'),
        alertTypes: type('string[]').describe('Alert types associated with this alert profile'),
        'alertScheduleId?': type('string | null').describe(
          'ID of the alert schedule associated with this profile',
        ),
        configuration: type({
          enabled: type('boolean').describe('Whether the alerts are enabled'),
          'maintenance?': type({
            'silencing?': type({
              'enabled?': type('boolean').describe(
                'Whether silencing is enabled in maintenance mode',
              ),
            }).describe('Silencing configuration for maintenance'),
          }).describe('Maintenance configuration for this profile'),
          alertDestinations: type({
            email: type({
              enabled: type('boolean').describe(
                'Whether or not the email channel is enabled for this alert type',
              ),
              'recipients?': type('string[]').describe(
                'List of email addresses to receive the notifications',
              ),
            }).describe('Email channel configuration'),
            'sms?': type({
              enabled: type('boolean').describe(
                'Whether or not the sms channel is enabled for this alert type',
              ),
              'recipients?': type('string[]').describe(
                'List of sms recipient phone numbers to receive the notifications',
              ),
            }).describe('SMS channel configuration'),
            webhook: type({
              enabled: type('boolean').describe(
                'Whether or not the webhook channel is enabled for this alert type',
              ),
              'recipients?': type('string[]').describe('List of webhook recipient ids'),
            }).describe('Webhook channel configuration'),
          }).describe('List of alert channels and destinations for the alert type'),
        }).describe('Alert configuration for this profile'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/assurance/alerts/profiles/:profileId',
    sValidator('param', type({ organizationId: 'string', profileId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/restore',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        alertIds: type('string[]').describe(
          'Array of alert IDs in this organization to restore. Missing or inaccessible alert IDs return 404.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/taxonomy/categories',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/taxonomy/types',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/impactedDevice/wireless/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkGroupIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(7200)
              .atMost(1209600),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/wireless/experience/successfulConnections/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 100')),
        ),
        'serials?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 100')),
        ),
        'ssidNumbers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
            ).array(),
          ).and(type('unknown[] <= 100')),
        ),
        'bands?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'2.4' | '5' | '6'").array()).and(type('unknown[] <= 3')),
        ),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(900)
              .atMost(1209600),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/brandingPolicies',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/brandingPolicies',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the Dashboard branding policy.'),
        'enabled?': type('boolean').describe('Boolean indicating whether this policy is enabled.'),
        'appearance?': type({
          'dashboardMenuTheme?': type("'dark' | 'light'").describe('Dashboard menu theme.'),
        }).describe('Dashboard appearance settings.'),
        'adminSettings?': type({
          'appliesTo?': type(
            "'All SAML admins' | 'All admins' | 'All admins of networks tagged...' | 'All admins of networks...' | 'All enterprise admins' | 'All network admins' | 'All organization admins' | 'Specific admins...'",
          ).describe(
            "Which kinds of admins this policy applies to. Can be one of 'All organization admins', 'All enterprise admins', 'All network admins', 'All admins of networks...', 'All admins of networks tagged...', 'Specific admins...', 'All admins' or 'All SAML admins'.",
          ),
          'values?': type('string[]').describe(
            "      If 'appliesTo' is set to one of 'Specific admins...', 'All admins of networks...' or 'All admins of networks tagged...', then you must specify this 'values' property to provide the set of\n      entities to apply the branding policy to. For 'Specific admins...', specify an array of admin IDs. For 'All admins of\n      networks...', specify an array of network IDs and/or configuration template IDs. For 'All admins of networks tagged...',\n      specify an array of tag names.\n",
          ),
        }).describe('Settings for describing which kinds of admins this policy applies to.'),
        'helpSettings?': type({
          'helpTab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The Help tab, under which all support information resides. If this tab is hidden, no other 'Help' branding\n      customizations will be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'getHelpSubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> Get Help' subtab on which Cisco Meraki KB, Product Manuals, and Support/Case Information are displayed. Note\n      that if this subtab is hidden, branding customizations for the KB on 'Get help', Cisco Meraki product documentation,\n      and support contact info will not be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'communitySubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> Community' subtab which provides a link to Meraki Community. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'casesSubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> Cases' Dashboard subtab on which Cisco Meraki support cases for this organization can be managed. Can be one\n      of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'dataProtectionRequestsSubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> Data protection requests' Dashboard subtab on which requests to delete, restrict, or export end-user data can\n      be audited. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'getHelpSubtabKnowledgeBaseSearch?': type('string').describe(
            "      The KB search box which appears on the Help page. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
          ),
          'universalSearchKnowledgeBaseSearch?': type(
            "'default or inherit' | 'hide' | 'show'",
          ).describe(
            "      The universal search box always visible on Dashboard will, by default, present results from the Meraki KB. This configures\n      whether these Meraki KB results should be returned. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'ciscoMerakiProductDocumentation?': type('string').describe(
            "      The 'Product Manuals' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
          ),
          'supportContactInfo?': type('string').describe(
            "      The 'Contact Meraki Support' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
          ),
          'newFeaturesSubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> New features' subtab where new Dashboard features are detailed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'firewallInfoSubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> Firewall info' subtab where necessary upstream firewall rules for communication to the Cisco Meraki cloud are\n      listed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'apiDocsSubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> API docs' subtab where a detailed description of the Dashboard API is listed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
          ),
          'hardwareReplacementsSubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> Replacement info' subtab where important information regarding device replacements is detailed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
          ),
          'smForums?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'SM Forums' subtab which links to community-based support for Cisco Meraki Systems Manager. Only configurable for\n      organizations that contain Systems Manager networks. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'helpWidget?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help Widget' is a support widget which provides access to live chat, documentation links, Sales contact info,\n      and other contact avenues to reach Meraki Support. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
        }).describe(
          "      Settings for describing the modifications to various Help page features. Each property in this object accepts one of\n      'default or inherit' (do not modify functionality), 'hide' (remove the section from Dashboard), or 'show' (always show\n      the section on Dashboard). Some properties in this object also accept custom HTML used to replace the section on\n      Dashboard; see the documentation for each property to see the allowed values.\n Each property defaults to 'default or inherit' when not provided.",
        ),
        'customLogo?': type({
          'enabled?': type('boolean').describe('Whether or not there is a custom logo enabled.'),
          'image?': type({
            'contents?': type('string').describe(
              'The file contents (a base 64 encoded string) of your new logo.',
            ),
            'format?': type("'gif' | 'jpg' | 'png'").describe(
              "The format of the encoded contents.  Supported formats are 'png', 'gif', and jpg'.",
            ),
          }).describe('Properties for setting the image.'),
        }).describe('Properties describing the custom logo attached to the branding policy.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/brandingPolicies/priorities',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/brandingPolicies/priorities',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'brandingPolicyIds?': type('string[]').describe(
          '      An ordered list of branding policy IDs that determines the priority order of how to apply the policies\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    sValidator('param', type({ organizationId: 'string', brandingPolicyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    sValidator('param', type({ organizationId: 'string', brandingPolicyId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the Dashboard branding policy.'),
        'enabled?': type('boolean').describe('Boolean indicating whether this policy is enabled.'),
        'appearance?': type({
          'dashboardMenuTheme?': type("'dark' | 'light'").describe('Dashboard menu theme.'),
        }).describe('Dashboard appearance settings.'),
        'adminSettings?': type({
          'appliesTo?': type(
            "'All SAML admins' | 'All admins' | 'All admins of networks tagged...' | 'All admins of networks...' | 'All enterprise admins' | 'All network admins' | 'All organization admins' | 'Specific admins...'",
          ).describe(
            "Which kinds of admins this policy applies to. Can be one of 'All organization admins', 'All enterprise admins', 'All network admins', 'All admins of networks...', 'All admins of networks tagged...', 'Specific admins...', 'All admins' or 'All SAML admins'.",
          ),
          'values?': type('string[]').describe(
            "      If 'appliesTo' is set to one of 'Specific admins...', 'All admins of networks...' or 'All admins of networks tagged...', then you must specify this 'values' property to provide the set of\n      entities to apply the branding policy to. For 'Specific admins...', specify an array of admin IDs. For 'All admins of\n      networks...', specify an array of network IDs and/or configuration template IDs. For 'All admins of networks tagged...',\n      specify an array of tag names.\n",
          ),
        }).describe('Settings for describing which kinds of admins this policy applies to.'),
        'helpSettings?': type({
          'helpTab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The Help tab, under which all support information resides. If this tab is hidden, no other 'Help' branding\n      customizations will be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'getHelpSubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> Get Help' subtab on which Cisco Meraki KB, Product Manuals, and Support/Case Information are displayed. Note\n      that if this subtab is hidden, branding customizations for the KB on 'Get help', Cisco Meraki product documentation,\n      and support contact info will not be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'communitySubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> Community' subtab which provides a link to Meraki Community. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'casesSubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> Cases' Dashboard subtab on which Cisco Meraki support cases for this organization can be managed. Can be one\n      of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'dataProtectionRequestsSubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> Data protection requests' Dashboard subtab on which requests to delete, restrict, or export end-user data can\n      be audited. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'getHelpSubtabKnowledgeBaseSearch?': type('string').describe(
            "      The KB search box which appears on the Help page. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
          ),
          'universalSearchKnowledgeBaseSearch?': type(
            "'default or inherit' | 'hide' | 'show'",
          ).describe(
            "      The universal search box always visible on Dashboard will, by default, present results from the Meraki KB. This configures\n      whether these Meraki KB results should be returned. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'ciscoMerakiProductDocumentation?': type('string').describe(
            "      The 'Product Manuals' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
          ),
          'supportContactInfo?': type('string').describe(
            "      The 'Contact Meraki Support' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
          ),
          'newFeaturesSubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> New features' subtab where new Dashboard features are detailed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'firewallInfoSubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> Firewall info' subtab where necessary upstream firewall rules for communication to the Cisco Meraki cloud are\n      listed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'apiDocsSubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> API docs' subtab where a detailed description of the Dashboard API is listed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
          ),
          'hardwareReplacementsSubtab?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help -> Replacement info' subtab where important information regarding device replacements is detailed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
          ),
          'smForums?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'SM Forums' subtab which links to community-based support for Cisco Meraki Systems Manager. Only configurable for\n      organizations that contain Systems Manager networks. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
          'helpWidget?': type("'default or inherit' | 'hide' | 'show'").describe(
            "      The 'Help Widget' is a support widget which provides access to live chat, documentation links, Sales contact info,\n      and other contact avenues to reach Meraki Support. Can be one of 'default or inherit', 'hide' or 'show'.\n",
          ),
        }).describe(
          "      Settings for describing the modifications to various Help page features. Each property in this object accepts one of\n      'default or inherit' (do not modify functionality), 'hide' (remove the section from Dashboard), or 'show' (always show\n      the section on Dashboard). Some properties in this object also accept custom HTML used to replace the section on\n      Dashboard; see the documentation for each property to see the allowed values.\n",
        ),
        'customLogo?': type({
          'enabled?': type('boolean').describe('Whether or not there is a custom logo enabled.'),
          'image?': type({
            'contents?': type('string').describe(
              'The file contents (a base 64 encoded string) of your new logo.',
            ),
            'format?': type("'gif' | 'jpg' | 'png'").describe(
              "The format of the encoded contents.  Supported formats are 'png', 'gif', and jpg'.",
            ),
          }).describe('Properties for setting the image.'),
        }).describe('Properties describing the custom logo attached to the branding policy.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    sValidator('param', type({ organizationId: 'string', brandingPolicyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/boundaries/areas/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/boundaries/lines/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/customAnalytics/artifacts',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/camera/customAnalytics/artifacts',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', type({ 'name?': type('string').describe('Unique name of the artifact') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/customAnalytics/artifacts/:artifactId',
    sValidator('param', type({ organizationId: 'string', artifactId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/camera/customAnalytics/artifacts/:artifactId',
    sValidator('param', type({ organizationId: 'string', artifactId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/detections/history/byBoundary/byInterval',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        boundaryIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        ranges: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              startTime: type('string').describe('The range start time'),
              endTime: type('string').describe('The range end time'),
              interval: type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                })
                .describe('The range interval in seconds'),
            }),
          ).array(),
        ),
        'duration?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'boundaryTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'person' | 'vehicle'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/onboarding/statuses',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/camera/onboarding/statuses',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'serial?': type('string').describe('Serial of camera'),
        'wirelessCredentialsSent?': type('boolean').describe(
          'Note whether credentials were sent successfully',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/permissions',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/permissions/:permissionScopeId',
    sValidator('param', type({ organizationId: 'string', permissionScopeId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/roles',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/camera/roles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'The name of the new role. Must be unique. This parameter is required.',
        ),
        'appliedOnDevices?': type(
          type({
            'tag?': type('string').describe('Device tag.'),
            'id?': type('string').describe('Device id.'),
            'inNetworksWithTag?': type('string').describe('Network tag scope'),
            'inNetworksWithId?': type('string').describe(
              'Network ID scope. Legacy numeric IDs are also accepted.',
            ),
            permissionScopeId: type('string').describe('Permission scope id'),
          }),
        )
          .array()
          .describe('Device tag on which this specified permission is applied.'),
        'appliedOnNetworks?': type(
          type({
            'tag?': type('string').describe('Network tag'),
            'id?': type('string').describe('Network ID. Legacy numeric IDs are also accepted.'),
            permissionScopeId: type('string').describe('Permission scope id'),
          }),
        )
          .array()
          .describe('Network tag on which this specified permission is applied.'),
        'appliedOrgWide?': type(
          type({ permissionScopeId: type('string').describe('Permission scope id') }),
        )
          .array()
          .describe('Permissions to be applied org wide.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/roles/:roleId',
    sValidator('param', type({ organizationId: 'string', roleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/camera/roles/:roleId',
    sValidator('param', type({ organizationId: 'string', roleId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the new role. Must be unique.'),
        'appliedOnDevices?': type(
          type({
            'tag?': type('string').describe('Device tag.'),
            'id?': type('string').describe('Device id.'),
            'inNetworksWithTag?': type('string').describe('Network tag scope'),
            'inNetworksWithId?': type('string').describe(
              'Network ID scope. Legacy numeric IDs are also accepted.',
            ),
            permissionScopeId: type('string').describe('Permission scope id'),
          }),
        )
          .array()
          .describe('Device tag on which this specified permission is applied.'),
        'appliedOnNetworks?': type(
          type({
            'tag?': type('string').describe('Network tag'),
            'id?': type('string').describe('Network ID. Legacy numeric IDs are also accepted.'),
            permissionScopeId: type('string').describe('Permission scope id'),
          }),
        )
          .array()
          .describe('Network tag on which this specified permission is applied.'),
        'appliedOrgWide?': type(
          type({ permissionScopeId: type('string').describe('Permission scope id') }),
        )
          .array()
          .describe('Permissions to be applied org wide.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/camera/roles/:roleId',
    sValidator('param', type({ organizationId: 'string', roleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clients/usage/byNetwork/byCluster',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(3600)
              .atMost(604800),
          ),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkGroupIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'clusterIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'usageUnits?': "'GB' | 'KB' | 'MB' | 'TB'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/failover/targets',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'clusterIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/failover/targets/byCluster',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'clusterIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/networks/overviews',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'clusterIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'siteIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tunnelingSources?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'configured' | 'roaming'").array(),
        ),
        'search?': 'string',
        'sortBy?':
          "'clients' | 'clusterId' | 'connections' | 'name' | 'networkId' | 'siteName' | 'ssids'",
        'sortOrder?': "'asc' | 'desc'",
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/campusGateway/clusters/provision',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        clusterId: type('string').describe('ID of the cluster to be provisioned'),
        network: type({
          id: type('string').describe('ID of the network to be provisioned'),
        }).describe('Network to be provisioned'),
        name: type('string').describe('Name of the new cluster'),
        uplinks: type(
          type({
            interface: type('string').describe('Interface identifier, should be set to man1'),
            vlan: type('number.integer').describe('VLAN ID of the interface'),
            addresses: type(
              type({
                assignmentMode: type("'dynamic' | 'static'").describe(
                  'Assignment mode of the interface',
                ),
                'protocol?': type("'ipv4'").describe(
                  'Protocol of the interface when assignment mode is static',
                ),
                'gateway?': type('string').describe(
                  'Gateway of the interface when assignment mode is static',
                ),
                'subnetMask?': type('string').describe(
                  'Subnet mask of the interface when assignment mode is static',
                ),
              }),
            )
              .array()
              .describe('Addresses of the interface'),
          }),
        )
          .array()
          .describe('Uplink interface settings of the cluster'),
        tunnels: type(
          type({
            'uplink?': type({
              interface: type('string').describe('Uplink interface identifier'),
            }).describe('Uplink interface details if uplink is reused as tunnel'),
            'interface?': type('string').describe(
              "Interface identifier, should be set to tun1. Specify this interface only if uplink isn't reused as tunnel",
            ),
            'vlan?': type('number.integer').describe('VLAN ID of the interface'),
            'addresses?': type(
              type({
                protocol: type("'ipv4'").describe('Protocol of the interface'),
                gateway: type('string').describe('Gateway of the interface'),
                subnetMask: type('string').describe('Subnet mask of the interface'),
              }),
            )
              .array()
              .describe('Addresses of the interface'),
          }),
        )
          .array()
          .describe(
            'Tunnel interface settings of the cluster: Reuse uplink or specify tunnel interface',
          ),
        nameservers: type({
          addresses: type('string[]').describe('Addresses of the nameservers'),
        }).describe('Nameservers of the cluster'),
        portChannels: type(
          type({
            'id?': type('string').describe(
              'ID of the port channel(If not specified, system will create Port Channel)',
            ),
            name: type('string').describe('Name of the port channel'),
            vlan: type('number.integer').describe('VLAN ID of the port channel'),
            allowedVlans: type('string').describe('Allowed VLANs of the port channel'),
          }),
        )
          .array()
          .describe('Port channel settings of the cluster'),
        'devices?': type(
          type({
            serial: type('string').describe('Serial of the device'),
            'uplinks?': type(
              type({
                interface: type('string').describe('Uplink interface name'),
                addresses: type(
                  type({
                    protocol: type("'ipv4'").describe('Protocol of the interface'),
                    address: type('string').describe('IP address of the interface'),
                  }),
                )
                  .array()
                  .describe('Uplink IP addresses of the device'),
              }),
            )
              .array()
              .describe(
                'Uplink settings of the device when uplink assignment mode of cluster is static',
              ),
            'tunnels?': type(
              type({
                interface: type('string').describe('Tunnel interface name'),
                addresses: type(
                  type({
                    protocol: type("'ipv4'").describe('Protocol of the interface'),
                    address: type('string').describe('IP address of the interface'),
                  }),
                )
                  .array()
                  .describe('Tunnel IP addresses of the device'),
              }),
            )
              .array()
              .describe(
                'Tunnel settings of the device when tunnel interface of cluster is specified',
              ),
          }),
        )
          .array()
          .describe('Devices to be added to the cluster'),
        'failover?': type({
          'targets?': type(
            type({
              clusterId: type('string').describe('ID of the failover target cluster'),
              'priority?': type('1').describe('Priority of the failover target cluster'),
            }),
          )
            .array()
            .describe('Failover targets for the cluster'),
        }).describe('Failover targets for the cluster'),
        'notes?': type('string').describe(
          'Notes about cluster with max size of 511 characters allowed',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/ssids',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'clusterIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'sortBy?': "'clusterId' | 'name' | 'networkId' | 'ssidId'",
        'sortOrder?': "'asc' | 'desc'",
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/tunnelable',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        fromNetworkIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'excludeSsidNumbers?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/campusGateway/clusters/tunneling/batchUpdate',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        items: type(
          type({
            cluster: type({ id: type('string').describe('Cluster ID') }).describe(
              'MCG cluster information',
            ),
            network: type({ id: type('string').describe('Network ID') }).describe(
              'Network information',
            ),
            data: type({
              encryption: type({
                enabled: type('boolean').describe(
                  'Whether or not tunnel traffic should be encrypted',
                ),
              }).describe('Encryption settings of the data plane to be configured'),
            }).describe('Attributes related to the data plane'),
          }),
        )
          .array()
          .describe('MCG cluster-network tunnel settings'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/tunneling/byCluster/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'clusterIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'dataEncryptionEnabled?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/connections',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'campusGatewaySerials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'campusGatewayClusterIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'campusGatewayTunnelStatuses?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'campusGatewayPriorities?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('0 | 1'),
          ).array(),
        ),
        'search?': 'string',
        'models?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'dataEncryptionStatuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'down' | 'up'").array(),
        ),
        'sortBy?':
          "'clients' | 'dataEncryption' | 'interfaces' | 'name' | 'networkName' | 'serial' | 'status'",
        'sortOrder?': "'asc' | 'desc'",
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/connections/overview',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'campusGatewaySerials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'campusGatewayClusterIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'campusGatewayTunnelStatuses?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'campusGatewayPriorities?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('0 | 1'),
          ).array(),
        ),
        'search?': 'string',
        'models?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'dataEncryptionStatuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'down' | 'up'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/devices/system/cpu/load',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/devices/uplinks/localOverrides/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/inventory',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'eids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/inventory/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    sValidator(
      'json',
      type({ 'status?': type('string').describe('Status the eSIM will be updated to') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'accountIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        accountId: type('string').describe('Service provider account ID'),
        apiKey: type('string').describe('Service provider account API key'),
        serviceProvider: type({ name: type('string').describe('Service provider name') }).describe(
          'Service Provider information',
        ),
        title: type('string').describe('Service provider account name'),
        username: type('string').describe('Service provider account username'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/communicationPlans',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        accountIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/ratePlans',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        accountIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/:accountId',
    sValidator('param', type({ organizationId: 'string', accountId: 'string' })),
    sValidator(
      'json',
      type({
        'title?': type('string').describe('Service provider account name used on the Meraki UI'),
        'apiKey?': type('string').describe('Service provider account API key'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/:accountId',
    sValidator('param', type({ organizationId: 'string', accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/cellularGateway/esims/swap',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        swaps: type(
          type({
            eid: type('string').describe('eSIM EID'),
            'target?': type({
              accountId: type('string').describe(
                'ID of the target account; can be the account currently tied to the eSIM',
              ),
              communicationPlan: type('string').describe('Name of the target communication plan'),
              ratePlan: type('string').describe('Name of the target rate plan'),
            }).describe('Target Profile attributes'),
          }),
        )
          .array()
          .describe('Each object represents a swap for one eSIM'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/swap/:id',
    sValidator('param', type({ id: 'string', organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/uplink/statuses',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'iccids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/authorities',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'authorityIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sortBy?': "'authorityId' | 'featureType' | 'status'",
        'direction?': "'asc' | 'desc'",
        'includeChain?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/certificates/authorities',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        authorityId: type('string').describe(
          'ID of the certificate authority to trust. The CA must currently be untrusted.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/certificates/authorities',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        featureType: type('string').describe(
          'Feature this CA serves (e.g., radsec, openroaming, zigbee)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/certificates/authorities',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        authorityId: type('string').describe('ID of the certificate authority to delete'),
        name: type('string').describe('Certificate authority name'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/authorities/jobs/:jobId',
    sValidator('param', type({ organizationId: 'string', jobId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/certificates/authorities/revoke',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        authorityId: type('string').describe('ID of the feature certificate authority to revoke'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/revocationLists',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'certificateAuthorityIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/claim',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'orders?': type('string[]').describe('The numbers of the orders that should be claimed'),
        'serials?': type('string[]').describe('The serials of the devices that should be claimed'),
        'licenses?': type(
          type({
            key: type('string').describe('The key of the license'),
            'mode?': type("'addDevices' | 'renew'").describe(
              "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
            ),
          }),
        )
          .array()
          .describe('The licenses that should be claimed'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/clients/bandwidthUsageHistory',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkTag?': 'string',
        'deviceTag?': 'string',
        'ssidName?': 'string',
        'usageUplink?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(16070400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/clients/overview',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/clients/search',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        mac: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/clone',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', type({ name: type('string').describe('The name of the new organization') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/configTemplates',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the configuration template'),
        'timeZone?': type('string').describe(
          "The timezone of the configuration template. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article</a>. Not applicable if copying from existing network or template",
        ),
        'copyFromNetworkId?': type('string').describe(
          'The ID of the network or config template to copy configuration from',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    sValidator('param', type({ organizationId: 'string', configTemplateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    sValidator('param', type({ organizationId: 'string', configTemplateId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the configuration template'),
        'timeZone?': type('string').describe(
          "The timezone of the configuration template. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    sValidator('param', type({ organizationId: 'string', configTemplateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles',
    sValidator('param', type({ organizationId: 'string', configTemplateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports',
    sValidator(
      'param',
      type({ organizationId: 'string', configTemplateId: 'string', profileId: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports/:portId',
    sValidator(
      'param',
      type({
        organizationId: 'string',
        configTemplateId: 'string',
        profileId: 'string',
        portId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports/:portId',
    sValidator(
      'param',
      type({
        organizationId: 'string',
        configTemplateId: 'string',
        profileId: 'string',
        portId: 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string | null').describe(
          'The name of the switch template port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
        ),
        'tags?': type('string[]').describe('The list of tags of the switch template port.'),
        'enabled?': type('boolean').describe('The status of the switch template port.'),
        'poeEnabled?': type('boolean').describe('The PoE status of the switch template port.'),
        'perpetualPoe?': type({
          'enabled?': type('boolean').describe(
            'Whether Perpetual PoE is enabled on the switch template port. Perpetual PoE can only be enabled on ports that support PoE HA.',
          ),
        }).describe('Perpetual PoE settings for the switch template port.'),
        'fastPoe?': type({
          'enabled?': type('boolean').describe(
            'Whether Fast PoE is enabled on the switch template port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
          ),
        }).describe('Fast PoE settings for the switch template port.'),
        'type?': type("'access' | 'dad' | 'routed' | 'stack' | 'svl' | 'trunk'").describe(
          "The type of the switch template port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
        ),
        'vlan?': type('number.integer | null').describe(
          'The VLAN of the switch template port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
        ),
        'voiceVlan?': type('number.integer | null').describe(
          'The voice VLAN of the switch template port. Only applicable to access ports.',
        ),
        'allowedVlans?': type('string').describe(
          'The VLANs allowed on the switch template port. Only applicable to trunk ports.',
        ),
        'isolationEnabled?': type('boolean').describe(
          'The isolation status of the switch template port.',
        ),
        'rstpEnabled?': type('boolean').describe('The rapid spanning tree protocol status.'),
        'stpGuard?': type("'bpdu guard' | 'disabled' | 'loop guard' | 'root guard'").describe(
          "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
        ),
        'stpPortFastTrunk?': type('boolean').describe(
          'The state of STP PortFast Trunk on the switch template port.',
        ),
        'linkNegotiation?': type('string').describe('The link speed for the switch template port.'),
        'portScheduleId?': type('string | null').describe(
          'The ID of the port schedule. A value of null will clear the port schedule.',
        ),
        'udld?': type("'Alert only' | 'Enforce'").describe(
          'The action to take when Unidirectional Link is detected (Alert only, Enforce). Default configuration is Alert only.',
        ),
        'accessPolicyType?': type(
          "'Custom access policy' | 'MAC allow list' | 'Open' | 'Sticky MAC allow list'",
        ).describe(
          "The type of the access policy of the switch template port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
        ),
        'accessPolicyNumber?': type('number.integer').describe(
          "The number of a custom access policy to configure on the switch template port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
        ),
        'macAllowList?': type('string[]').describe(
          "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
        ),
        'macWhitelistLimit?': type('number.integer | null').describe(
          "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
        ),
        'stickyMacAllowList?': type('string[]').describe(
          "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
        ),
        'stickyMacAllowListLimit?': type('number.integer').describe(
          "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
        ),
        'stormControlEnabled?': type('boolean').describe(
          'The storm control status of the switch template port.',
        ),
        'flexibleStackingEnabled?': type('boolean').describe(
          'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
        ),
        'daiTrusted?': type('boolean').describe(
          'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
        ),
        'profile?': type({
          'enabled?': type('boolean').describe(
            "When enabled, override this port's configuration with a port profile.",
          ),
          'id?': type('string | null').describe(
            "When enabled, the ID of the port profile used to override the port's configuration.",
          ),
          'iname?': type('string | null').describe('When enabled, the IName of the profile.'),
        }).describe('Profile attributes'),
        'dot3az?': type({
          'enabled?': type('boolean').describe(
            'The Energy Efficient Ethernet status of the switch template port.',
          ),
        }).describe('dot3az settings for the port'),
        'highSpeed?': type({
          'enabled?': type('boolean').describe('Whether the high-speed logical port is enabled.'),
        }).describe('High speed port enablement settings for a high-speed logical port.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configurationChanges',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(31536000),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkId?': 'string',
        'adminId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'configurationUpdatedAfter?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'productTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appliance' | 'camera' | 'campusGateway' | 'cellularGateway' | 'secureConnect' | 'sensor' | 'switch' | 'systemsManager' | 'wireless' | 'wirelessController'",
          ).array(),
        ),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tagsFilterType?': "'withAllTags' | 'withAnyTags'",
        'name?': 'string',
        'mac?': 'string',
        'serial?': 'string',
        'model?': 'string',
        'macs?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sensorMetrics?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'apparentPower',
              'battery',
              'button',
              'co2',
              'current',
              'door',
              'downstreamPower',
              'energy',
              'frequency',
              'humidity',
              'indoorAirQuality',
              'noise',
              'pm25',
              'powerFactor',
              'realPower',
              'remoteLockoutSwitch',
              'temperature',
              'tvoc',
              'voltage',
              'water',
            ),
          ).array(),
        ),
        'sensorAlertProfileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'models?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/availabilities',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'productTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tagsFilterType?': "'withAllTags' | 'withAnyTags'",
        'statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'alerting' | 'dormant' | 'offline' | 'online'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/availabilities/changeHistory',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'productTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'alerting' | 'dormant' | 'offline' | 'online'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/devices',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'includeAssigned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includedSerials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'excludedSerials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includedProfileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'excludedProfileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'deviceTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'slots?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'esim' | 'sim1' | 'sim2'").array(),
        ),
        'name?': 'string',
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/profiles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'profileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the profile to be added. This must be unique.'),
        description: type('string').describe('Description of the profile to be added.'),
        rules: type(
          type({
            slot: type("'esim' | 'sim1' | 'sim2'").describe(
              "The logical SIM identifier that the rule is applied to. One of: 'sim1', 'sim2', or 'esim'. Devices included in this group must have an active card/profile with the defined SIM slot in order to use this rule.",
            ),
            uplink: type({
              priority: type('1 | 2').describe(
                'The uplink priority for this rule. One of: 1 or 2, where 1 is the highest priority.',
              ),
              isPreferred: type('boolean').describe(
                'Whether this uplink is the preferred one to use once all rules have been exhausted.',
              ),
            }).describe('Configuration for the uplink governed by this rule.'),
            cap: type({
              value: type('number.integer >= 1 & number.integer <= 1024000').describe(
                'The total bandwidth available for the specified term in megabytes.',
              ),
              'threshold?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .atLeast(0.01)
                .atMost(1)
                .describe(
                  'The data usage threshold at which the rule should be triggered. This is expressed as a float between 0.01 and 1.0 (where 0.01 is equal to 1% of total and 1.0 is equal to 100%). By default this will be 1.0.',
                ),
              term: type({
                resets: type("'daily' | 'monthly' | 'weekly'").describe(
                  "How often the device resets the aggregated data count. One of: 'daily', 'weekly', or 'monthly'.",
                ),
                starts: type({
                  'hourOfDay?': type('number.integer >= 0 & number.integer <= 23').describe(
                    'When the data usage term is to be reset daily, the hour the accounted bandwidth usage for the term should be reset. This can be between 0 and 23 (where 0 is 0:00 GMT and 23 is 23:00 GMT).',
                  ),
                  'dayOfWeek?': type(
                    "'fri' | 'mon' | 'sat' | 'sun' | 'thu' | 'tue' | 'wed'",
                  ).describe(
                    "When the data usage term resets weekly, the day of week that the accounted bandwidth usage should reset. Uses the lowercase three-letter weekday abbreviation: 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', or 'sun'. Requests are normalized case-insensitively to this form.",
                  ),
                  'dayOfMonth?': type('number.integer >= 1 & number.integer <= 31').describe(
                    'When the data usage term is to be reset monthly, the day of month that the accounted bandwidth usage for the term should be reset. This can be between 1 and 31 (months that have a number of days less than the value for dayOfMonth will begin on the last day of the month).',
                  ),
                }).describe(
                  "The reset point for the selected term. Exactly one of the nested values must be set depending on the selected reset frequency. Use 'hourOfDay' for a daily reset, 'dayOfWeek' for a weekly reset, and 'dayOfMonth' for a monthly reset.",
                ),
              }).describe(
                'The data usage term configuration that determines when the aggregated data count resets on the device.',
              ),
            }).describe('The data cap values to be set with this rule.'),
            'actions?': type(
              type({
                'type?': type("'failover' | 'send_message'").describe(
                  "The type of action to be undertaken. One of: 'send_message' or 'failover'.",
                ),
              }),
            )
              .array()
              .describe(
                'The defined actions that will occur when the profile rule is triggered. No more than two actions may be defined for a rule.',
              ),
          }),
        )
          .array()
          .describe(
            'The rules associated with this profile. At least one rule and no more than two rules may be defined for a profile.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'profileIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 1000')),
        ),
        'serials?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 1000')),
        ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments/batchCreate',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        items: type(
          type(
            type({
              profile: type({
                id: type('string').describe('ID of the profile to be assigned to the device'),
              }).describe('Profile to assign to the device'),
              device: type({
                serial: type('string').describe(
                  'Serial of the device to be assigned to the profile',
                ),
              }).describe('Device to assign to the profile'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 100'))
          .describe('List of device-to-profile assignments to create.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments/bulkDelete',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        items: type(
          type(
            type({
              profile: type({
                id: type('string').describe('ID of the profile to be unassigned from the device'),
              }).describe('Profile to unassign from the device'),
              device: type({
                serial: type('string').describe(
                  'Serial of the device to be unassigned from the profile',
                ),
              }).describe('Device to unassign from the profile'),
            }),
          ).array(),
        )
          .and(type('unknown[] <= 100'))
          .describe('List of device-to-profile assignments to remove.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/devices/cellular/data/profiles/:profileId',
    sValidator('param', type({ organizationId: 'string', profileId: 'string' })),
    sValidator(
      'json',
      type({
        'profileId?': type('string').describe('ID of the profile.'),
        'description?': type('string').describe('New description of the profile.'),
        rules: type(
          type({
            slot: type("'esim' | 'sim1' | 'sim2'").describe(
              "The logical SIM identifier that the rule is applied to. One of: 'sim1', 'sim2', or 'esim'. Devices included in this group must have an active card/profile with the defined SIM slot in order to use this rule.",
            ),
            uplink: type({
              priority: type('1 | 2').describe(
                'The uplink priority for this rule. One of: 1 or 2, where 1 is the highest priority.',
              ),
              isPreferred: type('boolean').describe(
                'Whether this uplink is the preferred one to use once all rules have been exhausted.',
              ),
            }).describe('Configuration for the uplink governed by this rule.'),
            cap: type({
              value: type('number.integer >= 1 & number.integer <= 1024000').describe(
                'The total bandwidth available for the specified term in megabytes.',
              ),
              'threshold?': type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .atLeast(0.01)
                .atMost(1)
                .describe(
                  'The data usage threshold at which the rule should be triggered. This is expressed as a float between 0.01 and 1.0 (where 0.01 is equal to 1% of total and 1.0 is equal to 100%). By default this will be 1.0.',
                ),
              term: type({
                resets: type("'daily' | 'monthly' | 'weekly'").describe(
                  "How often the device resets the aggregated data count. One of: 'daily', 'weekly', or 'monthly'.",
                ),
                starts: type({
                  'hourOfDay?': type('number.integer >= 0 & number.integer <= 23').describe(
                    'When the data usage term is to be reset daily, the hour the accounted bandwidth usage for the term should be reset. This can be between 0 and 23 (where 0 is 0:00 GMT and 23 is 23:00 GMT).',
                  ),
                  'dayOfWeek?': type(
                    "'fri' | 'mon' | 'sat' | 'sun' | 'thu' | 'tue' | 'wed'",
                  ).describe(
                    "When the data usage term resets weekly, the day of week that the accounted bandwidth usage should reset. Uses the lowercase three-letter weekday abbreviation: 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', or 'sun'. Requests are normalized case-insensitively to this form.",
                  ),
                  'dayOfMonth?': type('number.integer >= 1 & number.integer <= 31').describe(
                    'When the data usage term is to be reset monthly, the day of month that the accounted bandwidth usage for the term should be reset. This can be between 1 and 31 (months that have a number of days less than the value for dayOfMonth will begin on the last day of the month).',
                  ),
                }).describe(
                  "The reset point for the selected term. Exactly one of the nested values must be set depending on the selected reset frequency. Use 'hourOfDay' for a daily reset, 'dayOfWeek' for a weekly reset, and 'dayOfMonth' for a monthly reset.",
                ),
              }).describe(
                'The data usage term configuration that determines when the aggregated data count resets on the device.',
              ),
            }).describe('The data cap values to be set with this rule.'),
            'actions?': type(
              type({
                'type?': type("'failover' | 'send_message'").describe(
                  "The type of action to be undertaken. One of: 'send_message' or 'failover'.",
                ),
              }),
            )
              .array()
              .describe(
                'The defined actions that will occur when the profile rule is triggered. No more than two actions may be defined for a rule.',
              ),
          }),
        )
          .array()
          .describe(
            'The rules associated with this profile. At least one rule and no more than two rules may be defined for a profile.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/devices/cellular/data/profiles/:profileId',
    sValidator('param', type({ organizationId: 'string', profileId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/usage/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 1000')),
        ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/usage/history/byDevice/byInterval',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        serials: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 10')),
        ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'interval?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/geolocations',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/uplinks/bands/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/uplinks/towers/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/certificates',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'featureTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'openroaming' | 'radsec' | 'zigbee'").array(),
        ),
        'sortBy?': "'authorityId' | 'featureType' | 'status'",
        'direction?': "'asc' | 'desc'",
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/controller/migrations',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'target?': "'wirelessController'",
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/controller/migrations',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        serials: type('string[]').describe('A list of Meraki Serials to migrate'),
        target: type("'wirelessController'").describe(
          'The controller or management mode to which the devices will be migrated',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/details/bulkUpdate',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        serials: type('string[]').describe('A list of serials of devices to update'),
        details: type(
          type({
            name: type('string').describe('Name of device detail'),
            'value?': type('string').describe('Value of device detail'),
          }),
        )
          .array()
          .describe('An array of details'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/overview/byModel',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'models?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'productTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appliance' | 'camera' | 'campusGateway' | 'cellularGateway' | 'secureConnect' | 'sensor' | 'switch' | 'systemsManager' | 'wireless' | 'wirelessController'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/packetCapture/captures',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'captureIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'process?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'captureStatus?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'clientMac?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'notes?': 'string',
        'deviceName?': 'string',
        'adminName?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(31536000),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'sortOrder?': "'ascending' | 'descending'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        serials: type('string[]').describe('The serial(s) of the device(s)'),
        name: type('string').describe('Name of packet capture file'),
        'outputType?': type('string').describe(
          'Output type of packet capture file. Possible values: text, pcap, cloudshark, or upload_to_cloud',
        ),
        'destination?': type('string').describe(
          'Destination of packet capture file. Possible values: [upload_to_cloud]',
        ),
        'ports?': type('string').describe('Ports of packet capture file, comma-separated'),
        'notes?': type('string').describe('Reason for taking the packet capture'),
        'duration?': type('number.integer').describe('Duration in seconds of packet capture'),
        'filterExpression?': type('string').describe('Filter expression for packet capture'),
        'interface?': type('string').describe('Interface of the device'),
        'advanced?': type({
          'physicalInterfaceDirection?': type("'both' | 'in' | 'out'").describe(
            'Direction for physical interface capture',
          ),
          'controlPlaneDirection?': type("'both' | 'in' | 'out'").describe(
            'Direction for control plane capture',
          ),
          'innerFilterMacs?': type('string[]').describe(
            'Inner MAC address filter for tunneled traffic (up to 5 MAC addresses for Campus Gateway devices)',
          ),
          'bufferFiles?': type('number.integer').describe(
            'Number of buffer files for circular buffer capture (1-5 for Campus Gateway devices)',
          ),
          'maxFilesize?': type('number.integer').describe(
            'Maximum file size in megabytes (MB). Range: 1-100 MB when bufferFiles=1, 1-500 MB when bufferFiles=2-5',
          ),
          'captureType?': type('string').describe(
            'Type of capture. Possible values: linear (default), circular',
          ),
          'packetsPerSecond?': type('number.integer').describe(
            'Packets per second limit for Campus Gateway devices (1-1000000).',
          ),
        }).describe(
          'Advanced filters for IOSXE devices (supported for Campus Gateway devices only)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/bulkCreate',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        devices: type(
          type({
            'serial?': type('string').describe('Serial of the devices to schedule packet capture'),
            'switchports?': type('string').describe('switchports to capture'),
            'interface?': type('string').describe('interfaces to capture'),
          }),
        )
          .array()
          .describe('Device details (maximum of 20 devices allowed)'),
        'notes?': type('string').describe('Reason for capture'),
        'duration?': type('number.integer').describe('Duration of the capture in seconds'),
        'filterExpression?': type('string').describe('Filter expression for the capture'),
        name: type('string').describe('Name of packet capture file'),
        'advanced?': type({
          'physicalInterfaceDirection?': type("'both' | 'in' | 'out'").describe(
            'Direction for physical interface capture',
          ),
          'controlPlaneDirection?': type("'both' | 'in' | 'out'").describe(
            'Direction for control plane capture',
          ),
          'innerFilterMac?': type('string[]').describe(
            'Inner MAC address filter for tunneled traffic (up to 5 MAC addresses for Campus Gateway devices)',
          ),
          'bufferFiles?': type('number.integer').describe(
            'Number of buffer files for circular buffer capture (1-5 for Campus Gateway devices)',
          ),
          'maxFilesize?': type('number.integer').describe(
            'Maximum file size in megabytes (MB). Range: 1-100 MB when bufferFiles=1, 1-500 MB when bufferFiles=2-5',
          ),
          'captureType?': type('string').describe(
            'Type of capture. Possible values: linear (default), circular',
          ),
        }).describe('Advanced capture options (optional)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/bulkDelete',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        captureIds: type('string[]').describe(
          'Delete the packet captures of the specified capture ids',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId',
    sValidator('param', type({ organizationId: 'string', captureId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId/downloadUrl/generate',
    sValidator('param', type({ organizationId: 'string', captureId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId/stop',
    sValidator('param', type({ organizationId: 'string', captureId: 'string' })),
    sValidator(
      'json',
      type({
        serials: type('string[]').describe('The serial(s) of the device(s) to stop the capture on'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/packetCapture/schedules',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'scheduleIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'deviceIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/schedules',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        devices: type(
          type({
            'serial?': type('string').describe('Serial of the devices to schedule packet capture'),
            'switchports?': type('string').describe('switchports to capture'),
            'interface?': type('string').describe('interface to capture'),
          }),
        )
          .array()
          .describe('device details'),
        'name?': type('string').describe('Name of the packet capture file'),
        'notes?': type('string').describe('Reason for capture'),
        'duration?': type('number.integer').describe('Duration of the capture in seconds'),
        'filterExpression?': type('string').describe('Filter expression for the capture'),
        'enabled?': type('boolean').describe('Enable or disable the schedule'),
        'schedule?': type({
          'name?': type('string').describe('Name of the schedule'),
          'startTs?': type('string').describe(
            'Start date and time of the recurring schedule entry',
          ),
          'endTs?': type('string').describe('End date and time of the recurring schedule entry'),
          'frequency?': type('string').describe(
            'Frequency of the recurring schedule entry (hour, week, month, day, minute)',
          ),
          'weekdays?': type('string[]').describe(
            'Weekdays for the schedule: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday',
          ),
          'recurrence?': type('number.integer').describe(
            'Cardinality of the schedule frequency, ex. 1 = every day, 2 = every other day (when frequency = day)',
          ),
        }).describe('Schedule details'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/schedules/reorder',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        order: type(
          type({
            'scheduleId?': type('string').describe(
              'ID of the schedule to update to the specified priority',
            ),
            'priority?': type('number.integer').describe('The priority of the schedule'),
          }),
        )
          .array()
          .describe('Array of schedule IDs and their priorities to reorder.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/devices/packetCapture/schedules/:scheduleId',
    sValidator('param', type({ organizationId: 'string', scheduleId: 'string' })),
    sValidator(
      'json',
      type({
        devices: type(
          type({
            'serial?': type('string').describe('Serial of the devices to schedule packet capture'),
            'switchports?': type('string').describe('switchports to capture'),
            'interface?': type('string').describe('interface to capture'),
          }),
        )
          .array()
          .describe('device details'),
        'name?': type('string').describe('Name of the packet capture file'),
        'notes?': type('string').describe('Reason for capture'),
        'duration?': type('number.integer').describe('Duration of the capture in seconds'),
        'filterExpression?': type('string').describe('Filter expression for the capture'),
        'enabled?': type('boolean').describe('Enable or disable the schedule'),
        'schedule?': type({
          'name?': type('string').describe('Name of the schedule'),
          'startTs?': type('string').describe(
            'Start date and time of the recurring schedule entry',
          ),
          'endTs?': type('string').describe('End date and time of the recurring schedule entry'),
          'frequency?': type('string').describe(
            'Frequency of the recurring schedule entry (hour, week, month, day, minute)',
          ),
          'weekdays?': type('string[]').describe(
            'Weekdays for the schedule: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday',
          ),
          'recurrence?': type('number.integer').describe(
            'Cardinality of the schedule frequency, ex. 1 = every day, 2 = every other day (when frequency = day)',
          ),
        }).describe('Schedule details'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/devices/packetCapture/schedules/:scheduleId',
    sValidator('param', type({ organizationId: 'string', scheduleId: 'string' })),
    sValidator(
      'json',
      type({
        scheduleId: type('string').describe(
          'Delete the capture schedules of the specified capture schedule id',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/powerModules/statuses/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'productTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tagsFilterType?': "'withAllTags' | 'withAnyTags'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/provisioning/statuses',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'productTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'status?': "'complete' | 'incomplete' | 'unprovisioned'",
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tagsFilterType?': "'withAllTags' | 'withAnyTags'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/statuses',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'statuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'alerting' | 'dormant' | 'offline' | 'online'").array(),
        ),
        'productTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appliance' | 'camera' | 'campusGateway' | 'cellularGateway' | 'secureConnect' | 'sensor' | 'switch' | 'systemsManager' | 'wireless' | 'wirelessController'",
          ).array(),
        ),
        'models?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tagsFilterType?': "'withAllTags' | 'withAnyTags'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/statuses/overview',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'productTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appliance' | 'camera' | 'campusGateway' | 'cellularGateway' | 'secureConnect' | 'sensor' | 'switch' | 'systemsManager' | 'wireless' | 'wirelessController'",
          ).array(),
        ),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/syslog/servers/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/syslog/servers/roles/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/system/memory/usage/history/byInterval',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'interval?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'productTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appliance' | 'camera' | 'campusGateway' | 'cellularGateway' | 'secureConnect' | 'sensor' | 'switch' | 'systemsManager' | 'wireless' | 'wirelessController'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/uplinks/addresses/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'productTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tagsFilterType?': "'withAllTags' | 'withAnyTags'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/uplinksLossAndLatency',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(300),
          ),
        'uplink?': "'cellular' | 'wan1' | 'wan2' | 'wan3'",
        'ip?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features/optIns',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/earlyAccess/features/optIns',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        shortName: type('string').describe('Short name of the early access feature'),
        'limitScopeToNetworks?': type('string[]').describe(
          'A list of network IDs to apply the opt-in to',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    sValidator('param', type({ organizationId: 'string', optInId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    sValidator('param', type({ organizationId: 'string', optInId: 'string' })),
    sValidator(
      'json',
      type({
        'limitScopeToNetworks?': type('string[]').describe(
          'A list of network IDs to apply the opt-in to',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    sValidator('param', type({ organizationId: 'string', optInId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/firmware/upgrades',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'productTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/firmware/upgrades/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'macs?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'firmwareUpgradeBatchIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'upgradeStatuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'canceled' | 'completed' | 'scheduled' | 'started'").array(),
        ),
        'currentUpgradesOnly?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'limitPerDevice?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/floorPlans/autoLocate/devices',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'floorPlanIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/floorPlans/autoLocate/statuses',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'floorPlanIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/applications',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the VoIP provider'),
        address: type('string').describe(
          'The IP address (IPv4 only) or hostname of the media server to monitor',
        ),
        'bestEffortMonitoringEnabled?': type('boolean').describe(
          "Indicates that if the media server doesn't respond to ICMP pings, the nearest hop will be used in its stead.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator('param', type({ organizationId: 'string', monitoredMediaServerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator('param', type({ organizationId: 'string', monitoredMediaServerId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the VoIP provider'),
        'address?': type('string').describe(
          'The IP address (IPv4 only) or hostname of the media server to monitor',
        ),
        'bestEffortMonitoringEnabled?': type('boolean').describe(
          "Indicates that if the media server doesn't respond to ICMP pings, the nearest hop will be used in its stead.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator('param', type({ organizationId: 'string', monitoredMediaServerId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/deployable',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/deployed',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/xdr/networks',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/integrations/xdr/networks/disable',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        networks: type(
          type({
            networkId: type('string').describe('Network ID'),
            productTypes: type("'appliance'[]").describe(
              'List of products for which to disable XDR',
            ),
          }),
        )
          .array()
          .describe('List containing the network ID and the product type to disable XDR on'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/integrations/xdr/networks/enable',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        networks: type(
          type({
            networkId: type('string').describe('Network ID'),
            productTypes: type("'appliance'[]").describe(
              'List of products for which to enable XDR',
            ),
          }),
        )
          .array()
          .describe('List containing the network ID and the product type to enable XDR on'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/claim',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'orders?': type('string[]').describe('The numbers of the orders that should be claimed'),
        'serials?': type('string[]').describe('The serials of the devices that should be claimed'),
        'licenses?': type(
          type({
            key: type('string').describe('The key of the license'),
            'mode?': type("'addDevices' | 'renew'").describe(
              "Co-term licensing only: either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. Does not apply to organizations using per-device licensing model.",
            ),
          }),
        )
          .array()
          .describe('The licenses that should be claimed'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'usedState?': "'unused' | 'used'",
        'search?': 'string',
        'macs?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'models?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'orderNumbers?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tagsFilterType?': "'withAllTags' | 'withAnyTags'",
        'productTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appliance' | 'camera' | 'campusGateway' | 'cellularGateway' | 'secureConnect' | 'sensor' | 'switch' | 'systemsManager' | 'wireless' | 'wirelessController'",
          ).array(),
        ),
        'eoxStatuses?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'endOfSale' | 'endOfSupport' | 'nearEndOfSupport' | 'null'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices/eox/overview',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/devices/swaps/bulk',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        swaps: type(
          type({
            devices: type({
              old: type('string').describe('The serial of the device to be cloned.'),
              new: type('string').describe(
                "The serial of the device that the old device's settings will be cloned to.",
              ),
            }).describe('The devices involved in the swap.'),
            afterAction: type(
              "'release from organization inventory' | 'remove from network'",
            ).describe(
              "What action to perform on devices.old after the device cloning is complete. 'remove from network' will return the device to inventory, while 'release from organization inventory' will free up the license attached to the device.",
            ),
          }),
        )
          .array()
          .describe('List of replacments to perform'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices/swaps/bulk/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices/:serial',
    sValidator('param', type({ organizationId: 'string', serial: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/orders/claim',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        claimId: type('string').describe('The unique order claim id'),
        'subscriptions?': type(
          type({
            subscriptionId: type('string').describe('Subscription ID'),
            'name?': type('string').describe('Subscription name'),
            'description?': type('string').describe('Subscription description'),
          }),
        )
          .array()
          .describe('The individual subscriptions to claim'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/orders/preview',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', type({ claimId: type('string').describe('The unique order claim id') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/release',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'serials?': type('string[]').describe('Serials of the devices that should be released'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'deviceSerial?': 'string',
        'networkId?': 'string',
        'state?':
          "'active' | 'expired' | 'expiring' | 'recentlyQueued' | 'unused' | 'unusedActive'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/assignSeats',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        licenseId: type('string').describe('The ID of the SM license to assign seats from'),
        networkId: type('string').describe('The ID of the SM network to assign the seats to'),
        seatCount: type('number.integer').describe(
          'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/move',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        destOrganizationId: type('string').describe(
          'The ID of the organization to move the licenses to',
        ),
        licenseIds: type('string[]').describe(
          'A list of IDs of licenses to move to the new organization',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/moveSeats',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        destOrganizationId: type('string').describe(
          'The ID of the organization to move the SM seats to',
        ),
        licenseId: type('string').describe('The ID of the SM license to move the seats from'),
        seatCount: type('number.integer').describe(
          'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/overview',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/renewSeats',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        licenseIdToRenew: type('string').describe(
          'The ID of the SM license to renew. This license must already be assigned to an SM network',
        ),
        unusedLicenseId: type('string').describe(
          "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/:licenseId',
    sValidator('param', type({ organizationId: 'string', licenseId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/licenses/:licenseId',
    sValidator('param', type({ organizationId: 'string', licenseId: 'string' })),
    sValidator(
      'json',
      type({
        'deviceSerial?': type('string | null').describe(
          'The serial number of the device to assign this license to. Set this to  null to unassign the license. If a different license is already active on the device, this parameter will control queueing/dequeuing this license.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licensing/coterm/licenses',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'invalidated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'expired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licensing/coterm/licenses/move',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        destination: type({
          organizationId: type('string').describe('The organization to move the license to'),
          mode: type("'addDevices' | 'renew'").describe('The claim mode of the moved license'),
        }).describe('Destination data for the license move'),
        licenses: type(
          type({
            key: type('string').describe('The license key to move counts from'),
            counts: type(
              type({
                model: type('string').describe('The license model type to move counts of'),
                count: type('number.integer').describe('The number of counts to move'),
              }),
            )
              .array()
              .describe('The counts to move from the license by model type'),
          }),
        )
          .array()
          .describe('The list of licenses to move'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/loginSecurity',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/loginSecurity',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'enforcePasswordExpiration?': type('boolean').describe(
          'Boolean indicating whether users are forced to change their password every X number of days.',
        ),
        'passwordExpirationDays?': type('number.integer').describe(
          'Number of days after which users will be forced to change their password.',
        ),
        'enforceDifferentPasswords?': type('boolean').describe(
          'Boolean indicating whether users, when setting a new password, are forced to choose a new password that is different from any past passwords.',
        ),
        'numDifferentPasswords?': type('number.integer').describe(
          'Number of recent passwords that new password must be distinct from.',
        ),
        'enforceStrongPasswords?': type('boolean').describe(
          "Deprecated. Values of 'false' are always ignored.",
        ),
        'minimumPasswordLength?': type('number.integer >= 8 & number.integer <= 16').describe(
          "Minimum number of characters required in admins' passwords.",
        ),
        'enforceAccountLockout?': type('boolean').describe(
          "Boolean indicating whether users' Dashboard accounts will be locked out after a specified number of consecutive failed login attempts.",
        ),
        'accountLockoutAttempts?': type('number.integer').describe(
          "Number of consecutive failed login attempts after which users' accounts will be locked.",
        ),
        'enforceIdleTimeout?': type('boolean').describe(
          'Boolean indicating whether users will be logged out after being idle for the specified number of minutes.',
        ),
        'idleTimeoutMinutes?': type('number.integer').describe(
          'Number of minutes users can remain idle before being logged out of their accounts.',
        ),
        'enforceTwoFactorAuth?': type('boolean').describe(
          'Boolean indicating whether users in this organization will be required to use an extra verification code when logging in to Dashboard. This code will be sent to their mobile phone via SMS, or can be generated by the authenticator application.',
        ),
        'enforceLoginIpRanges?': type('boolean').describe(
          'Boolean indicating whether organization will restrict access to Dashboard (including the API) from certain IP addresses.',
        ),
        'loginIpRanges?': type('string[]').describe(
          'List of acceptable IP ranges. Entries can be single IP addresses, IP address ranges, and CIDR subnets.',
        ),
        'enforceLockedIpSessions?': type('boolean').describe(
          'Boolean indicating whether Dashboard sessions are locked to the IP address from which they were established. Only applicable to organizations that support locked-IP sessions; otherwise the parameter is ignored.',
        ),
        'apiAuthentication?': type({
          'ipRestrictionsForKeys?': type({
            'enabled?': type('boolean').describe(
              'Boolean indicating whether the organization will restrict API key (not Dashboard GUI) usage to a specific list of IP addresses or CIDR ranges.',
            ),
            'ranges?': type('string[]').describe(
              'List of acceptable IP ranges. Entries can be single IP addresses, IP address ranges, and CIDR subnets.',
            ),
          }).describe('Details for API-only IP restrictions.'),
        }).describe(
          'Details for indicating whether organization will restrict access to API (but not Dashboard) to certain IP addresses.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'configTemplateId?': 'string',
        'isBoundToConfigTemplate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tagsFilterType?': "'withAllTags' | 'withAnyTags'",
        'productTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appliance' | 'camera' | 'campusGateway' | 'cellularGateway' | 'secureConnect' | 'sensor' | 'switch' | 'systemsManager' | 'wireless' | 'wirelessController'",
          ).array(),
        ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the new network'),
        productTypes: type(
          "'appliance' | 'camera' | 'campusGateway' | 'cellularGateway' | 'secureConnect' | 'sensor' | 'switch' | 'systemsManager' | 'wireless' | 'wirelessController'",
        )
          .array()
          .describe(
            'The product type(s) of the new network. If more than one type is included, the network will be a combined network.',
          ),
        'tags?': type('string[]').describe('A list of tags to be applied to the network'),
        'timeZone?': type('string').describe(
          "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
        ),
        'copyFromNetworkId?': type('string').describe(
          "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
        ),
        'notes?': type('string | null').describe(
          'Add any notes or additional information about this network here.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/combine',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the combined network'),
        networkIds: type('string[]').describe(
          'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
        ),
        'enrollmentString?': type('string').describe(
          "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks/groups',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'groupIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', type({ name: type('string').describe('The name of the network group') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks/groups/overview/byGroup',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'sortBy?': "'status'",
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/networks/groups/:groupId',
    sValidator('param', type({ organizationId: 'string', groupId: 'string' })),
    sValidator(
      'json',
      type({ name: type('string').describe('The new name of the network group') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/networks/groups/:groupId',
    sValidator('param', type({ organizationId: 'string', groupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups/:groupId/bulkAssign',
    sValidator('param', type({ organizationId: 'string', groupId: 'string' })),
    sValidator(
      'json',
      type({
        networkIds: type('string[]').describe('A list of network IDs to add to the network group'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups/:groupId/bulkUnassign',
    sValidator('param', type({ organizationId: 'string', groupId: 'string' })),
    sValidator(
      'json',
      type({
        networkIds: type('string[]').describe(
          'A list of network IDs to remove from the network group',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks/moves',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'moveIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/moves',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        network: type({ id: type('string').describe('ID of the network to move') }).describe(
          'Network to be moved',
        ),
        organizations: type({
          target: type({
            id: type('string').describe('ID of the organization to which the network is moving'),
          }).describe('The organization to which the network is moving'),
        }).describe('Organizations involved in the network move'),
        'simulate?': type('boolean').describe(
          'If true, simulates the network move and validates the operation without committing changes. The network will remain in the source organization.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/openapiSpec',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'version?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('2 | 3'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/assignments/byClient',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'includeUndetectedClients?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        networkIds: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/applicationCategories',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/rulesets',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'rulesetIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/firewall/rulesets',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the firewall ruleset'),
        'description?': type('string').describe('Description of the firewall ruleset'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'rulesetIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ruleIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the firewall rule'),
        rulesetId: type('string').describe('Firewall ruleset ID to associate the rule with'),
        policy: type("'allow' | 'deny'").describe('Rule policy - allow or deny traffic'),
        'enabled?': type('boolean').describe('Whether the rule is enabled'),
        'priority?': type('number.integer').describe(
          'Rule priority (lower numbers = higher priority)',
        ),
        'description?': type('string').describe('Description of the firewall rule'),
        'logging?': type({
          'enabled?': type('boolean').describe(
            'Whether logging is enabled for traffic matching this rule',
          ),
        }).describe('Logging settings for the rule'),
        sources: type({
          matchCriteria: type(
            "'addressRanges' | 'any' | 'applianceVlans' | 'policyObjectGroups' | 'policyObjects' | 'ports' | 'siteSpecificVlans'",
          )
            .array()
            .describe('Source match criteria types'),
          'criteria?': type({
            'addressRanges?': type('string[]').describe('Address ranges or addresses'),
            'ports?': type('string[]').describe('Port numbers or ranges'),
            'policyObjects?': type(type({ id: type('string').describe('Policy object ID') }))
              .array()
              .describe('Policy objects'),
            'policyObjectGroups?': type(
              type({ id: type('string').describe('Policy object group ID') }),
            )
              .array()
              .describe('Policy object groups'),
            'applianceVlans?': type(type({ interfaceId: type('string').describe('Interface ID') }))
              .array()
              .describe('Appliance VLANs'),
            'siteSpecificVlans?': type(
              type({
                id: type('number.integer').describe('VLAN ID (1-4094)'),
                'address?': type({
                  'offsets?': type({
                    'ipv4?': type('number.integer').describe(
                      'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                    ),
                    'ipv6?': type('string').describe(
                      "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                    ),
                  }).describe(
                    "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                  ),
                }).describe(
                  "Address offsets added to the VLAN's base network address to form the target host address",
                ),
              }),
            )
              .array()
              .describe('Site-specific VLANs with address offset configuration.'),
          }).describe("Source criteria values (not present if 'any' is in matchCriteria)"),
        }).describe(
          'Source traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
        ),
        destinations: type({
          matchCriteria: type(
            "'adaptivePolicyGroups' | 'addressRanges' | 'any' | 'applianceVlans' | 'applicationCategories' | 'applications' | 'countries' | 'fqdns' | 'policyObjectGroups' | 'policyObjects' | 'ports' | 'services' | 'siteSpecificVlans'",
          )
            .array()
            .describe('Destination match criteria types'),
          'criteria?': type({
            'addressRanges?': type('string[]').describe('Address ranges or addresses'),
            'ports?': type('string[]').describe('Port numbers or ranges'),
            'services?': type(
              type({
                protocol: type('string').describe('Protocol (tcp, udp, etc)'),
                ports: type('string[]').describe('Port numbers or ranges'),
              }),
            )
              .array()
              .describe('Protocol and port services'),
            'applicationCategories?': type(
              type({
                id: type('string').describe('Category ID'),
                'name?': type('string').describe('Category name'),
                'applications?': type(
                  type({
                    id: type('string').describe('Application ID'),
                    'name?': type('string').describe('Application name'),
                  }),
                )
                  .array()
                  .describe('Applications in this category'),
              }),
            )
              .array()
              .describe('Application categories'),
            'applications?': type(
              type({
                id: type('string').describe('Application ID'),
                'name?': type('string').describe('Application name'),
              }),
            )
              .array()
              .describe('Applications'),
            'policyObjects?': type(type({ id: type('string').describe('Policy object ID') }))
              .array()
              .describe('Policy objects'),
            'policyObjectGroups?': type(
              type({ id: type('string').describe('Policy object group ID') }),
            )
              .array()
              .describe('Policy object groups'),
            'adaptivePolicyGroups?': type(
              type({ id: type('string').describe('Adaptive policy group ID') }),
            )
              .array()
              .describe('Adaptive policy groups'),
            'applianceVlans?': type(type({ interfaceId: type('string').describe('Interface ID') }))
              .array()
              .describe('Appliance VLANs'),
            'countries?': type(
              type({
                code: type
                  .enumerated(
                    'AD',
                    'AE',
                    'AF',
                    'AG',
                    'AI',
                    'AL',
                    'AM',
                    'AN',
                    'AO',
                    'AQ',
                    'AR',
                    'AS',
                    'AT',
                    'AU',
                    'AW',
                    'AX',
                    'AZ',
                    'BA',
                    'BB',
                    'BD',
                    'BE',
                    'BF',
                    'BG',
                    'BH',
                    'BI',
                    'BJ',
                    'BL',
                    'BM',
                    'BN',
                    'BO',
                    'BR',
                    'BS',
                    'BT',
                    'BV',
                    'BW',
                    'BY',
                    'BZ',
                    'CA',
                    'CC',
                    'CD',
                    'CF',
                    'CG',
                    'CH',
                    'CI',
                    'CK',
                    'CL',
                    'CM',
                    'CN',
                    'CO',
                    'CR',
                    'CU',
                    'CV',
                    'CW',
                    'CX',
                    'CY',
                    'CZ',
                    'DE',
                    'DJ',
                    'DK',
                    'DM',
                    'DO',
                    'DZ',
                    'EC',
                    'EE',
                    'EG',
                    'EH',
                    'ER',
                    'ES',
                    'ET',
                    'FI',
                    'FJ',
                    'FK',
                    'FM',
                    'FO',
                    'FR',
                    'GA',
                    'GB',
                    'GD',
                    'GE',
                    'GF',
                    'GG',
                    'GH',
                    'GI',
                    'GL',
                    'GM',
                    'GN',
                    'GP',
                    'GQ',
                    'GR',
                    'GS',
                    'GT',
                    'GU',
                    'GW',
                    'GY',
                    'HK',
                    'HM',
                    'HN',
                    'HR',
                    'HT',
                    'HU',
                    'ID',
                    'IE',
                    'IL',
                    'IM',
                    'IN',
                    'IO',
                    'IQ',
                    'IR',
                    'IS',
                    'IT',
                    'JE',
                    'JM',
                    'JO',
                    'JP',
                    'KE',
                    'KG',
                    'KH',
                    'KI',
                    'KM',
                    'KN',
                    'KP',
                    'KR',
                    'KW',
                    'KY',
                    'KZ',
                    'LA',
                    'LB',
                    'LC',
                    'LI',
                    'LK',
                    'LR',
                    'LS',
                    'LT',
                    'LU',
                    'LV',
                    'LY',
                    'MA',
                    'MC',
                    'MD',
                    'ME',
                    'MF',
                    'MG',
                    'MH',
                    'MK',
                    'ML',
                    'MM',
                    'MN',
                    'MO',
                    'MP',
                    'MQ',
                    'MR',
                    'MS',
                    'MT',
                    'MU',
                    'MV',
                    'MW',
                    'MX',
                    'MY',
                    'MZ',
                    'NA',
                    'NC',
                    'NE',
                    'NF',
                    'NG',
                    'NI',
                    'NL',
                    'NO',
                    'NP',
                    'NR',
                    'NU',
                    'NZ',
                    'OM',
                    'PA',
                    'PE',
                    'PF',
                    'PG',
                    'PH',
                    'PK',
                    'PL',
                    'PM',
                    'PN',
                    'PR',
                    'PS',
                    'PT',
                    'PW',
                    'PY',
                    'QA',
                    'RE',
                    'RO',
                    'RS',
                    'RU',
                    'RW',
                    'SA',
                    'SB',
                    'SC',
                    'SD',
                    'SE',
                    'SG',
                    'SH',
                    'SI',
                    'SJ',
                    'SK',
                    'SL',
                    'SM',
                    'SN',
                    'SO',
                    'SR',
                    'SS',
                    'ST',
                    'SV',
                    'SY',
                    'SZ',
                    'TC',
                    'TD',
                    'TF',
                    'TG',
                    'TH',
                    'TJ',
                    'TK',
                    'TL',
                    'TM',
                    'TN',
                    'TO',
                    'TR',
                    'TT',
                    'TV',
                    'TW',
                    'TZ',
                    'UA',
                    'UG',
                    'UM',
                    'US',
                    'UY',
                    'UZ',
                    'VA',
                    'VC',
                    'VE',
                    'VG',
                    'VI',
                    'VN',
                    'VU',
                    'WF',
                    'WS',
                    'XK',
                    'YE',
                    'YT',
                    'ZA',
                    'ZM',
                    'ZW',
                  )
                  .describe('Country code (ISO 3166-1 alpha-2)'),
              }),
            )
              .array()
              .describe('Countries'),
            'fqdns?': type('string[]').describe(
              'Fully qualified domain names or wildcard patterns.',
            ),
            'siteSpecificVlans?': type(
              type({
                id: type('number.integer').describe('VLAN ID (1-4094)'),
                'address?': type({
                  'offsets?': type({
                    'ipv4?': type('number.integer').describe(
                      'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                    ),
                    'ipv6?': type('string').describe(
                      "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                    ),
                  }).describe(
                    "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                  ),
                }).describe(
                  "Address offsets added to the VLAN's base network address to form the target host address",
                ),
              }),
            )
              .array()
              .describe('Site-specific VLANs with address offset configuration.'),
          }).describe("Destination criteria values (not present if 'any' is in matchCriteria)"),
        }).describe(
          'Destination traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules/:ruleId',
    sValidator('param', type({ organizationId: 'string', ruleId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of the firewall rule'),
        'rulesetId?': type('string').describe('Firewall ruleset ID to associate the rule with'),
        'policy?': type("'allow' | 'deny'").describe('Rule policy - allow or deny traffic'),
        'enabled?': type('boolean').describe('Whether the rule is enabled'),
        'priority?': type('number.integer').describe(
          'Rule priority (lower numbers = higher priority)',
        ),
        'description?': type('string').describe('Description of the firewall rule'),
        'logging?': type({
          'enabled?': type('boolean').describe(
            'Whether logging is enabled for traffic matching this rule',
          ),
        }).describe('Logging settings for the rule'),
        'sources?': type({
          matchCriteria: type(
            "'addressRanges' | 'any' | 'applianceVlans' | 'policyObjectGroups' | 'policyObjects' | 'ports' | 'siteSpecificVlans'",
          )
            .array()
            .describe('Source match criteria types'),
          'criteria?': type({
            'addressRanges?': type('string[]').describe('Address ranges or addresses'),
            'ports?': type('string[]').describe('Port numbers or ranges'),
            'policyObjects?': type(type({ id: type('string').describe('Policy object ID') }))
              .array()
              .describe('Policy objects'),
            'policyObjectGroups?': type(
              type({ id: type('string').describe('Policy object group ID') }),
            )
              .array()
              .describe('Policy object groups'),
            'applianceVlans?': type(type({ interfaceId: type('string').describe('Interface ID') }))
              .array()
              .describe('Appliance VLANs'),
            'siteSpecificVlans?': type(
              type({
                id: type('number.integer').describe('VLAN ID (1-4094)'),
                'address?': type({
                  'offsets?': type({
                    'ipv4?': type('number.integer').describe(
                      'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                    ),
                    'ipv6?': type('string').describe(
                      "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                    ),
                  }).describe(
                    "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                  ),
                }).describe(
                  "Address offsets added to the VLAN's base network address to form the target host address",
                ),
              }),
            )
              .array()
              .describe('Site-specific VLANs with address offset configuration.'),
          }).describe("Source criteria values (not present if 'any' is in matchCriteria)"),
        }).describe(
          'Source traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
        ),
        'destinations?': type({
          matchCriteria: type(
            "'adaptivePolicyGroups' | 'addressRanges' | 'any' | 'applianceVlans' | 'applicationCategories' | 'applications' | 'countries' | 'fqdns' | 'policyObjectGroups' | 'policyObjects' | 'ports' | 'services' | 'siteSpecificVlans'",
          )
            .array()
            .describe('Destination match criteria types'),
          'criteria?': type({
            'addressRanges?': type('string[]').describe('Address ranges or addresses'),
            'ports?': type('string[]').describe('Port numbers or ranges'),
            'services?': type(
              type({
                protocol: type('string').describe('Protocol (tcp, udp, etc)'),
                ports: type('string[]').describe('Port numbers or ranges'),
              }),
            )
              .array()
              .describe('Protocol and port services'),
            'applicationCategories?': type(
              type({
                id: type('string').describe('Category ID'),
                'name?': type('string').describe('Category name'),
                'applications?': type(
                  type({
                    id: type('string').describe('Application ID'),
                    'name?': type('string').describe('Application name'),
                  }),
                )
                  .array()
                  .describe('Applications in this category'),
              }),
            )
              .array()
              .describe('Application categories'),
            'applications?': type(
              type({
                id: type('string').describe('Application ID'),
                'name?': type('string').describe('Application name'),
              }),
            )
              .array()
              .describe('Applications'),
            'policyObjects?': type(type({ id: type('string').describe('Policy object ID') }))
              .array()
              .describe('Policy objects'),
            'policyObjectGroups?': type(
              type({ id: type('string').describe('Policy object group ID') }),
            )
              .array()
              .describe('Policy object groups'),
            'adaptivePolicyGroups?': type(
              type({ id: type('string').describe('Adaptive policy group ID') }),
            )
              .array()
              .describe('Adaptive policy groups'),
            'applianceVlans?': type(type({ interfaceId: type('string').describe('Interface ID') }))
              .array()
              .describe('Appliance VLANs'),
            'countries?': type(
              type({
                code: type
                  .enumerated(
                    'AD',
                    'AE',
                    'AF',
                    'AG',
                    'AI',
                    'AL',
                    'AM',
                    'AN',
                    'AO',
                    'AQ',
                    'AR',
                    'AS',
                    'AT',
                    'AU',
                    'AW',
                    'AX',
                    'AZ',
                    'BA',
                    'BB',
                    'BD',
                    'BE',
                    'BF',
                    'BG',
                    'BH',
                    'BI',
                    'BJ',
                    'BL',
                    'BM',
                    'BN',
                    'BO',
                    'BR',
                    'BS',
                    'BT',
                    'BV',
                    'BW',
                    'BY',
                    'BZ',
                    'CA',
                    'CC',
                    'CD',
                    'CF',
                    'CG',
                    'CH',
                    'CI',
                    'CK',
                    'CL',
                    'CM',
                    'CN',
                    'CO',
                    'CR',
                    'CU',
                    'CV',
                    'CW',
                    'CX',
                    'CY',
                    'CZ',
                    'DE',
                    'DJ',
                    'DK',
                    'DM',
                    'DO',
                    'DZ',
                    'EC',
                    'EE',
                    'EG',
                    'EH',
                    'ER',
                    'ES',
                    'ET',
                    'FI',
                    'FJ',
                    'FK',
                    'FM',
                    'FO',
                    'FR',
                    'GA',
                    'GB',
                    'GD',
                    'GE',
                    'GF',
                    'GG',
                    'GH',
                    'GI',
                    'GL',
                    'GM',
                    'GN',
                    'GP',
                    'GQ',
                    'GR',
                    'GS',
                    'GT',
                    'GU',
                    'GW',
                    'GY',
                    'HK',
                    'HM',
                    'HN',
                    'HR',
                    'HT',
                    'HU',
                    'ID',
                    'IE',
                    'IL',
                    'IM',
                    'IN',
                    'IO',
                    'IQ',
                    'IR',
                    'IS',
                    'IT',
                    'JE',
                    'JM',
                    'JO',
                    'JP',
                    'KE',
                    'KG',
                    'KH',
                    'KI',
                    'KM',
                    'KN',
                    'KP',
                    'KR',
                    'KW',
                    'KY',
                    'KZ',
                    'LA',
                    'LB',
                    'LC',
                    'LI',
                    'LK',
                    'LR',
                    'LS',
                    'LT',
                    'LU',
                    'LV',
                    'LY',
                    'MA',
                    'MC',
                    'MD',
                    'ME',
                    'MF',
                    'MG',
                    'MH',
                    'MK',
                    'ML',
                    'MM',
                    'MN',
                    'MO',
                    'MP',
                    'MQ',
                    'MR',
                    'MS',
                    'MT',
                    'MU',
                    'MV',
                    'MW',
                    'MX',
                    'MY',
                    'MZ',
                    'NA',
                    'NC',
                    'NE',
                    'NF',
                    'NG',
                    'NI',
                    'NL',
                    'NO',
                    'NP',
                    'NR',
                    'NU',
                    'NZ',
                    'OM',
                    'PA',
                    'PE',
                    'PF',
                    'PG',
                    'PH',
                    'PK',
                    'PL',
                    'PM',
                    'PN',
                    'PR',
                    'PS',
                    'PT',
                    'PW',
                    'PY',
                    'QA',
                    'RE',
                    'RO',
                    'RS',
                    'RU',
                    'RW',
                    'SA',
                    'SB',
                    'SC',
                    'SD',
                    'SE',
                    'SG',
                    'SH',
                    'SI',
                    'SJ',
                    'SK',
                    'SL',
                    'SM',
                    'SN',
                    'SO',
                    'SR',
                    'SS',
                    'ST',
                    'SV',
                    'SY',
                    'SZ',
                    'TC',
                    'TD',
                    'TF',
                    'TG',
                    'TH',
                    'TJ',
                    'TK',
                    'TL',
                    'TM',
                    'TN',
                    'TO',
                    'TR',
                    'TT',
                    'TV',
                    'TW',
                    'TZ',
                    'UA',
                    'UG',
                    'UM',
                    'US',
                    'UY',
                    'UZ',
                    'VA',
                    'VC',
                    'VE',
                    'VG',
                    'VI',
                    'VN',
                    'VU',
                    'WF',
                    'WS',
                    'XK',
                    'YE',
                    'YT',
                    'ZA',
                    'ZM',
                    'ZW',
                  )
                  .describe('Country code (ISO 3166-1 alpha-2)'),
              }),
            )
              .array()
              .describe('Countries'),
            'fqdns?': type('string[]').describe(
              'Fully qualified domain names or wildcard patterns.',
            ),
            'siteSpecificVlans?': type(
              type({
                id: type('number.integer').describe('VLAN ID (1-4094)'),
                'address?': type({
                  'offsets?': type({
                    'ipv4?': type('number.integer').describe(
                      'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                    ),
                    'ipv6?': type('string').describe(
                      "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                    ),
                  }).describe(
                    "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                  ),
                }).describe(
                  "Address offsets added to the VLAN's base network address to form the target host address",
                ),
              }),
            )
              .array()
              .describe('Site-specific VLANs with address offset configuration.'),
          }).describe("Destination criteria values (not present if 'any' is in matchCriteria)"),
        }).describe(
          'Destination traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules/:ruleId',
    sValidator('param', type({ organizationId: 'string', ruleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/firewall/rulesets/:rulesetId',
    sValidator('param', type({ organizationId: 'string', rulesetId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of the firewall ruleset'),
        'description?': type('string').describe('Description of the firewall ruleset'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/firewall/rulesets/:rulesetId',
    sValidator('param', type({ organizationId: 'string', rulesetId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'name?': 'string',
        'policyIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the policy'),
        'description?': type('string').describe('Description of the policy'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/assign',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        policy: type({ id: type('string').describe('Policy ID') }).describe(
          'Policy to assign adaptive policy groups to',
        ),
        adaptivePolicyGroups: type(
          type({ id: type('string').describe('Adaptive policy group ID') }),
        )
          .array()
          .describe('Adaptive policy groups to assign'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/assignments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'assignmentIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'policyIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'adaptivePolicyGroupIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/remove',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        policy: type({ id: type('string').describe('Policy ID') }).describe(
          'Policy to remove adaptive policy groups from',
        ),
        adaptivePolicyGroups: type(
          type({ id: type('string').describe('Adaptive policy group ID') }),
        )
          .array()
          .describe('Adaptive policy groups to remove'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assign',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        policy: type({ id: type('string').describe('Policy ID') }).describe(
          'Policy to assign VLANs to',
        ),
        vlans: type(type({ interfaceId: type('string').describe('Interface ID of the VLAN') }))
          .array()
          .describe('VLANs to assign'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assignments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'assignmentIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'policyIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'interfaceIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assignments/byVlan',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'search?': 'string',
        'vlanIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'interfaceIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/remove',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        policy: type({ id: type('string').describe('Policy ID') }).describe(
          'Policy to remove VLANs from',
        ),
        vlans: type(type({ interfaceId: type('string').describe('Interface ID of the VLAN') }))
          .array()
          .describe('VLANs to remove'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'rulesetIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'policyIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'assignmentIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        rulesetId: type('string').describe('ID of the ruleset to assign'),
        policyId: type('string').describe('ID of the policy to assign the ruleset to'),
        'priority?': type('number.integer').describe(
          'Priority of the ruleset assignment (lower numbers = higher priority)',
        ),
        'staged?': type('boolean').describe(
          'Stage an assignment without applying it immediately to the policy',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/commit',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        policy: type({ id: type('string').describe('Policy ID') }).describe(
          'Policy in which all staged rulesets will be committed',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/:assignmentId',
    sValidator('param', type({ organizationId: 'string', assignmentId: 'string' })),
    sValidator(
      'json',
      type({
        'rulesetId?': type('string').describe('ID of the ruleset to assign'),
        'policyId?': type('string').describe('ID of the policy to assign the ruleset to'),
        'priority?': type('number.integer').describe(
          'Priority of the ruleset assignment (lower numbers = higher priority)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/:assignmentId',
    sValidator('param', type({ organizationId: 'string', assignmentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/networks',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'policyIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'firewallTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'vpnInbound'[]"),
        'name?': 'string',
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'assignmentIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'policyIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'firewallTypes?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'vpnInbound'[]"),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments/bulkAssign',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        policy: type({ id: type('string').describe('Policy ID') }).describe(
          'Policy to assign network enforcement targets to',
        ),
        targets: type(
          type({
            network: type({ id: type('string').describe('Network ID') }).describe(
              'Network to assign to the policy',
            ),
            firewall: type({
              type: type("'vpnInbound'").describe(
                "The type of network enforcement target that will determine where a policy's rules will be applied",
              ),
            }).describe('Firewall configurations for the network enforcement target'),
          }),
        )
          .array()
          .describe(
            'Network enforcement targets to assign to the specified policy. Maximum 1000 per request.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments/bulkDelete',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        policy: type({ id: type('string').describe('Policy ID') }).describe(
          'Policy to remove network enforcement targets from',
        ),
        targets: type(
          type({
            network: type({ id: type('string').describe('Network ID') }).describe(
              'Network to remove from the policy',
            ),
            firewall: type({
              type: type("'vpnInbound'").describe(
                "The type of network enforcement target that determines where a policy's rules will be applied",
              ),
            }).describe('Firewall to remove from the policy'),
          }),
        )
          .array()
          .describe(
            'Network enforcement targets to remove for the specified policy. Maximum 1000 per request.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/group/policies/:policyId',
    sValidator('param', type({ organizationId: 'string', policyId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of the policy'),
        'description?': type('string').describe('Description of the policy'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/group/policies/:policyId',
    sValidator('param', type({ organizationId: 'string', policyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policyObjects',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'Name of a policy object, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
        ),
        category: type('string').describe(
          'Category of a policy object (one of: adaptivePolicy, network)',
        ),
        type: type("'adaptivePolicyIpv4Cidr' | 'cidr' | 'fqdn'").describe(
          'Type of a policy object (one of: adaptivePolicyIpv4Cidr, cidr, fqdn). DEPRECATED: `ipAndMask` is deprecated and will be removed in a future release. Use `cidr` instead.',
        ),
        'cidr?': type('string').describe('CIDR Value of a policy object (e.g. 10.11.12.1/24")'),
        'fqdn?': type('string').describe(
          'Fully qualified domain name of policy object (e.g. "example.com")',
        ),
        'mask?': type('string').describe(
          'Mask of a policy object (e.g. "255.255.0.0"). Used only with deprecated `type=ipAndMask`.',
        ),
        'ip?': type('string').describe(
          'IP Address of a policy object (e.g. "1.2.3.4"). Used only with deprecated `type=ipAndMask`.',
        ),
        'groupIds?': type('string[]').describe(
          'The IDs of policy object groups the policy object belongs to',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects/groups',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policyObjects/groups',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe(
          'A name for the group of network addresses, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
        ),
        'category?': type('string').describe(
          'Category of a policy object group (one of: NetworkObjectGroup, GeoLocationGroup, PortObjectGroup, ApplicationGroup)',
        ),
        'objectIds?': type('string[]').describe(
          "A list of Policy Object ID's that this NetworkObjectGroup should be associated to (note: these ID's will replace the existing associated Policy Objects)",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    sValidator('param', type({ organizationId: 'string', policyObjectGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    sValidator('param', type({ organizationId: 'string', policyObjectGroupId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe(
          'A name for the group of network addresses, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
        ),
        'objectIds?': type('string[]').describe(
          "A list of Policy Object ID's that this NetworkObjectGroup should be associated to (note: these ID's will replace the existing associated Policy Objects)",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    sValidator('param', type({ organizationId: 'string', policyObjectGroupId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects/:policyObjectId',
    sValidator('param', type({ organizationId: 'string', policyObjectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policyObjects/:policyObjectId',
    sValidator('param', type({ organizationId: 'string', policyObjectId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe(
          'Name of a policy object, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
        ),
        'cidr?': type('string').describe('CIDR Value of a policy object (e.g. 10.11.12.1/24")'),
        'fqdn?': type('string').describe(
          'Fully qualified domain name of policy object (e.g. "example.com")',
        ),
        'mask?': type('string').describe(
          'Mask of a policy object (e.g. "255.255.0.0"). Used only with deprecated `type=ipAndMask`.',
        ),
        'ip?': type('string').describe(
          'IP Address of a policy object (e.g. "1.2.3.4"). Used only with deprecated `type=ipAndMask`.',
        ),
        'groupIds?': type('string[]').describe(
          'The IDs of policy object groups the policy object belongs to',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policyObjects/:policyObjectId',
    sValidator('param', type({ organizationId: 'string', policyObjectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/saml',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/saml',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'enabled?': type('boolean').describe('Boolean for updating SAML SSO enabled settings.'),
        'spInitiated?': type({
          'subdomain?': type('string').describe("Organization's unique SSO identifier"),
          'idpId?': type('string').describe('SAML IdP ID for SP-Initiated SSO Authentication'),
        }).describe('SP-Initiated SSO settings'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/saml/idps',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/saml/idps',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        x509certSha1Fingerprint: type('string').describe(
          'Fingerprint (SHA1) of the SAML certificate provided by your Identity Provider (IdP). This will be used for encryption / validation.',
        ),
        'ssoLoginUrl?': type('string').describe(
          'Dashboard will redirect users to this URL to log in again when their sessions expire.',
        ),
        'sloLogoutUrl?': type('string').describe(
          'Dashboard will redirect users to this URL when they sign out.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/saml/idps/:idpId',
    sValidator('param', type({ organizationId: 'string', idpId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/saml/idps/:idpId',
    sValidator('param', type({ organizationId: 'string', idpId: 'string' })),
    sValidator(
      'json',
      type({
        'x509certSha1Fingerprint?': type('string').describe(
          'Fingerprint (SHA1) of the SAML certificate provided by your Identity Provider (IdP). This will be used for encryption / validation.',
        ),
        'ssoLoginUrl?': type('string').describe(
          'Dashboard will redirect users to this URL to log in again when their sessions expire.',
        ),
        'sloLogoutUrl?': type('string').describe(
          'Dashboard will redirect users to this URL when they sign out.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/saml/idps/:idpId',
    sValidator('param', type({ organizationId: 'string', idpId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/samlRoles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        role: type('string').describe('The role of the SAML administrator'),
        orgAccess: type('string').describe(
          "The privilege of the SAML administrator on the organization. Can be one of 'none', 'read-only', 'full' or 'enterprise' or a custom role in the format custom-role:ID:NAME.",
        ),
        'tags?': type(
          type({
            tag: type('string').describe('The name of the tag'),
            access: type('string').describe(
              "The privilege of the SAML administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only' or a custom role in the format custom-role:ID.",
            ),
          }),
        )
          .array()
          .describe('The list of tags that the SAML administrator has privileges on'),
        'networks?': type(
          type({
            id: type('string').describe('The network ID'),
            access: type('string').describe(
              "The privilege of the SAML administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'ssid-admin', 'port-tags', 'switchport' or 'switch-port-manager' or a custom role in the format custom-role:ID.",
            ),
          }),
        )
          .array()
          .describe('The list of networks that the SAML administrator has privileges on'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator('param', type({ organizationId: 'string', samlRoleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator('param', type({ organizationId: 'string', samlRoleId: 'string' })),
    sValidator(
      'json',
      type({
        'role?': type('string').describe('The role of the SAML administrator'),
        'orgAccess?': type('string').describe(
          "The privilege of the SAML administrator on the organization. Can be one of 'none', 'read-only', 'full' or 'enterprise' or a custom role in the format custom-role:ID:NAME.",
        ),
        'tags?': type(
          type({
            tag: type('string').describe('The name of the tag'),
            access: type('string').describe(
              "The privilege of the SAML administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only' or a custom role in the format custom-role:ID.",
            ),
          }),
        )
          .array()
          .describe('The list of tags that the SAML administrator has privileges on'),
        'networks?': type(
          type({
            id: type('string').describe('The network ID'),
            access: type('string').describe(
              "The privilege of the SAML administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'ssid-admin', 'port-tags', 'switchport' or 'switch-port-manager' or a custom role in the format custom-role:ID.",
            ),
          }),
        )
          .array()
          .describe('The list of networks that the SAML administrator has privileges on'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator('param', type({ organizationId: 'string', samlRoleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/connectors',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/connectors/batchDelete',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'items?': type(type({ connectorId: type('string').describe('Connector ID to delete') }))
          .array()
          .describe('List of connectors to delete (maximum 20 items)'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/integrations',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        api: type({
          key: type('string').describe('The API key generated for the Secure Access org'),
          secret: type('string').describe('The API secret generated for the Secure Access org'),
        }).describe('API credentials'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/integrations/:integrationId',
    sValidator('param', type({ organizationId: 'string', integrationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/sase/integrations/:integrationId',
    sValidator('param', type({ organizationId: 'string', integrationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/networks/eligible',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/regions',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'search?': 'string',
        'status?':
          "'bad NAT' | 'bad tunnel' | 'dormant' | 'good' | 'many bad tunnels' | 'no registry' | 'offline'",
        'siteId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/sites/attach',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        items: type(
          type({
            network: type({
              id: type('string').describe('Network ID of the site to attach'),
            }).describe('Meraki SD-WAN Network to be attached.'),
            region: type({
              slug: type('string').describe(
                'Unique identifying slug for the region to attach the site in.',
              ),
            }).describe('Region metadata for the site.'),
          }),
        )
          .array()
          .describe('List of Meraki SD-WAN sites with the associated regions to be attached.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites/connectivity/history/bySite',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'siteIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'timespan?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites/connectivity/overview',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/sites/detach',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'items?': type(type({ siteId: type('string').describe('Site IDs of the sites to detach') }))
          .array()
          .describe('List of Secure Access sites to be detached.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sase/sites/:siteId',
    sValidator('param', type({ organizationId: 'string', siteId: 'string' })),
    sValidator(
      'json',
      type({
        'siteId?': type('string').describe('Site ID of the site to update'),
        'routing?': type({
          defaultRoute: type({
            enabled: type('boolean').describe('Whether the site has default route enabled'),
          }).describe('Default route configuration for the site'),
        }).describe('Routing configuration for the site'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/gateways/connections/latest',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'sensorSerials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/readings/history',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(604800),
          ),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metrics?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'apparentPower',
              'battery',
              'button',
              'co2',
              'current',
              'door',
              'downstreamPower',
              'frequency',
              'humidity',
              'indoorAirQuality',
              'noise',
              'pm25',
              'powerFactor',
              'realPower',
              'remoteLockoutSwitch',
              'temperature',
              'tvoc',
              'voltage',
              'water',
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/readings/latest',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'metrics?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type.enumerated(
              'apparentPower',
              'battery',
              'button',
              'co2',
              'current',
              'door',
              'downstreamPower',
              'frequency',
              'humidity',
              'indoorAirQuality',
              'noise',
              'pm25',
              'powerFactor',
              'rawTemperature',
              'realPower',
              'remoteLockoutSwitch',
              'temperature',
              'tvoc',
              'voltage',
              'water',
            ),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/admins/roles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sm/admins/roles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the Limited Access Role'),
        'scope?': type("'all_tags' | 'some' | 'without_all_tags' | 'without_some'").describe(
          'The scope of the Limited Access Role',
        ),
        'tags?': type('string[]').describe('The tags of the Limited Access Role'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    sValidator('param', type({ organizationId: 'string', roleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    sValidator('param', type({ organizationId: 'string', roleId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('The name of the Limited Access Role'),
        'scope?': type("'all_tags' | 'some' | 'without_all_tags' | 'without_some'").describe(
          'The scope of the Limited Access Role',
        ),
        'tags?': type('string[]').describe('The tags of the Limited Access Role'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    sValidator('param', type({ organizationId: 'string', roleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/apnsCert',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sm/sentry/policies/assignments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        items: type(
          type({
            networkId: type('string').describe('The Id of the Network'),
            'policies?': type(
              type({
                'policyId?': type('string').describe(
                  'The Sentry Policy Id, if updating an existing Sentry Policy',
                ),
                smNetworkId: type('string').describe('The Id of the Systems Manager Network'),
                scope: type(
                  "'all' | 'none' | 'withAll' | 'withAny' | 'withoutAll' | 'withoutAny'",
                ).describe('The scope of the Sentry Policy'),
                tags: type('string[]').describe('The tags for the Sentry Policy'),
                groupPolicyId: type('string').describe('The Group Policy Id'),
              }),
            )
              .array()
              .describe('Array of Sentry Group Policies for the Network'),
          }),
        )
          .array()
          .describe('Sentry Group Policies for the Organization keyed by Network Id'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/sentry/policies/assignments/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/vppAccounts',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/vppAccounts/:vppAccountId',
    sValidator('param', type({ organizationId: 'string', vppAccountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/snmp',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/snmp',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'v2cEnabled?': type('boolean').describe(
          'Boolean indicating whether SNMP version 2c is enabled for the organization.',
        ),
        'v3Enabled?': type('boolean').describe(
          'Boolean indicating whether SNMP version 3 is enabled for the organization.',
        ),
        'v3AuthMode?': type("'MD5' | 'SHA' | 'SHA256' | 'SHA384' | 'SHA512'").describe(
          "The SNMP version 3 authentication mode. Can be one of 'SHA', 'MD5', 'SHA256', 'SHA384', or 'SHA512'. MD5 is not supported in the Cisco Meraki US Government Region.",
        ),
        'v3AuthPass?': type('string').describe(
          'The SNMP version 3 authentication password. Must be at least 8 characters if specified.',
        ),
        'v3PrivMode?': type("'AES128' | 'DES'").describe(
          "The SNMP version 3 privacy mode. Can be either 'DES' or 'AES128'.",
        ),
        'v3PrivPass?': type('string').describe(
          'The SNMP version 3 privacy password. Must be at least 8 characters if specified.',
        ),
        'peerIps?': type('string[]').describe(
          'The list of IPv4 addresses that are allowed to access the SNMP server.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/spaces/integrate/status',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/spaces/integration/remove',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/splash/assets/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/splash/assets/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/splash/themes',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/splash/themes',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('theme name'),
        'baseTheme?': type('string').describe('base theme id '),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/splash/themes/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/splash/themes/:themeIdentifier/assets',
    sValidator('param', type({ organizationId: 'string', themeIdentifier: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('File name. Will overwrite files with same name.'),
        'content?': type('string').describe('a file containing the asset content'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/dailyConsumerMetrics/networks',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2764800),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/deviceCategories',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/deviceCategories/aggregated',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2764800),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/devices',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2764800),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/networks',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2764800),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/networks/aggregated',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2764800),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/switch/power/history',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(16070400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/appliances/byUtilization',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkTag?': 'string',
        'deviceTag?': 'string',
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ssidName?': 'string',
        'usageUplink?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(1500)
              .atMost(16070400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/applications/byUsage',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkTag?': 'string',
        'device?': 'string',
        'networkId?': 'string',
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ssidName?': 'string',
        'usageUplink?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(1500)
              .atMost(16070400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/applications/categories/byUsage',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkTag?': 'string',
        'deviceTag?': 'string',
        'networkId?': 'string',
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ssidName?': 'string',
        'usageUplink?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(1500)
              .atMost(16070400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/clients/byUsage',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkTag?': 'string',
        'deviceTag?': 'string',
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ssidName?': 'string',
        'usageUplink?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(28800)
              .atMost(16070400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/clients/manufacturers/byUsage',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkTag?': 'string',
        'deviceTag?': 'string',
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ssidName?': 'string',
        'usageUplink?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(16070400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/devices/byUsage',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkTag?': 'string',
        'deviceTag?': 'string',
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ssidName?': 'string',
        'usageUplink?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(28800)
              .atMost(16070400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/devices/models/byUsage',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkTag?': 'string',
        'deviceTag?': 'string',
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ssidName?': 'string',
        'usageUplink?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(28800)
              .atMost(16070400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/networks/byStatus',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkTag?': 'string',
        'deviceTag?': 'string',
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ssidName?': 'string',
        'usageUplink?': 'string',
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/ssids/byUsage',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkTag?': 'string',
        'deviceTag?': 'string',
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ssidName?': 'string',
        'usageUplink?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(28800)
              .atMost(16070400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/switches/byEnergyUsage',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkTag?': 'string',
        'deviceTag?': 'string',
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ssidName?': 'string',
        'usageUplink?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(1500)
              .atMost(16070400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/switch/devices/clone',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        sourceSerial: type('string').describe(
          'Serial number of the source switch (must be on a network not bound to a template)',
        ),
        targetSerials: type('string[]').describe(
          'Array of serial numbers of one or more target switches (must be on a network not bound to a template)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/bySwitch',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'configurationUpdatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'mac?': 'string',
        'macs?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'portProfileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serial?': 'string',
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/clients/overview/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'configurationUpdatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'mac?': 'string',
        'macs?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'portProfileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serial?': 'string',
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/overview',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(43200)
              .atMost(16070400),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/statuses/bySwitch',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'configurationUpdatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'mac?': 'string',
        'macs?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'portProfileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serial?': 'string',
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/topology/discovery/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'configurationUpdatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'mac?': 'string',
        'macs?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'portProfileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serial?': 'string',
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/usage/history/byDevice/byInterval',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'interval?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'configurationUpdatedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'mac?': 'string',
        'macs?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'portProfileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serial?': 'string',
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/uplinks/statuses',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'iccids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/alertTypes',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'productType?':
          "'appliance' | 'camera' | 'cellularGateway' | 'platform' | 'sensor' | 'sm' | 'switch' | 'wireless'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/callbacks/statuses/:callbackId',
    sValidator('param', type({ organizationId: 'string', callbackId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/logs',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2592000),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'url?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/airMarshal/rules',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/airMarshal/settings/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/connections/impacted/byNetwork/bySsid',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkGroupIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(300)
              .atMost(604800),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/overview/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'campusGatewayClusterIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(3600)
              .atMost(604800),
          ),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkGroupIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'gatewayNetworkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'usageUnits?': "'GB' | 'KB' | 'MB' | 'TB'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/byNetwork/bySsid',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(3600)
              .atMost(604800),
          ),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkGroupIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ssidIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ssidNames?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'gatewayNetworkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'usageUnits?': "'GB' | 'KB' | 'MB' | 'TB'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/bySsid',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(3600)
              .atMost(604800),
          ),
        'ssidNames?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkGroupIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'gatewayNetworkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'usageUnits?': "'GB' | 'KB' | 'MB' | 'TB'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(7776000),
          ),
        'interval?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(7776000),
          ),
        'interval?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/history/byDevice/byInterval',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'interval?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/history/byNetwork/byInterval',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'interval?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/ethernet/statuses',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byClient',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ssids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'bands?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'macs?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(300)
              .atMost(7776000),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ssids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'bands?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(300)
              .atMost(7776000),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ssids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'bands?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atLeast(300)
              .atMost(7776000),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/power/mode/history',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(86400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'search?': 'string',
        'sortBy?': "'afterAction' | 'createdAt' | 'deploymentId' | 'name' | 'status'",
        'sortOrder?': "'asc' | 'desc'",
        'deploymentType?': "'deploy' | 'replace'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        items: type(
          type({
            'deploymentId?': type('string').describe('zero touch deployment request identifier'),
            devices: type({
              'old?': type({
                'serial?': type('string').describe('Serial number of the old device'),
                'afterAction?': type('string').describe('Action to be taken on the old device'),
                'name?': type('string').describe('Name of the old device'),
                'model?': type('string').describe('Model of the old device'),
                'mac?': type('string').describe('MAC address of the old device'),
                'tags?': type('string[]').describe('Tag(s) of the old device'),
                'rfProfile?': type({
                  'id?': type('string').describe('ID of the RF profile'),
                  'name?': type('string').describe('Name of the RF profile'),
                }).describe('RF profile of the old device'),
              }).describe('Old device'),
              new: type({
                'serial?': type('string').describe('Serial number of the new device'),
                'name?': type('string').describe(
                  'Name of the new device or serial number if not named',
                ),
                'model?': type('string').describe('Model of the new device'),
                'mac?': type('string').describe('MAC address of the new device'),
                'tags?': type('string[]').describe('Tag(s) of the new device'),
                'rfProfile?': type({
                  'id?': type('string').describe('ID of RfProfile for new device'),
                  'name?': type('string').describe('Name of RfProfile for new device'),
                }).describe('RF profile of the new device'),
              }).describe('New device'),
            }).describe('An array composed of old and new devices'),
            status: type('string').describe(
              'Status of the zero touch deployment request. enum = [ready, in progress, completed, failed]',
            ),
            type: type('string').describe(
              'Type of the zero touch deployment request. enum = [deploy, replace]',
            ),
            'network?': type({
              'id?': type('string').describe('ID of the network the device is being added to'),
              'name?': type('string').describe('Name of the network the device is being added to'),
            }).describe('Network information'),
            'createdAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp of when the zero touch deployment request was created'),
            'requestedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp of when the zero touch deployment request was created'),
            'lastUpdatedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp of when the zero touch deployment request was last updated'),
            'completedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp of when the zero touch deployment request was completed'),
            'errors?': type('string[]').describe('Array of error message(s) if any'),
          }),
        )
          .array()
          .describe('List of zero touch deployments to create'),
        'meta?': type({
          'counts?': type({
            'items?': type({
              'total?': type('number.integer').describe('The total number of items in the dataset'),
              'remaining?': type('number.integer').describe(
                'The number of items in the dataset that are available on subsequent pages',
              ),
            }).describe('Counts relating to the paginated items'),
          }).describe('Counts relating to the paginated dataset'),
        }).describe('Metadata relevant to the paginated dataset'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        items: type(
          type({
            'deploymentId?': type('string').describe('zero touch deployment request identifier'),
            devices: type({
              'old?': type({
                'serial?': type('string').describe('Serial number of the old device'),
                'afterAction?': type('string').describe('Action to be taken on the old device'),
                'name?': type('string').describe('Name of the old device'),
                'model?': type('string').describe('Model of the old device'),
                'mac?': type('string').describe('MAC address of the old device'),
                'tags?': type('string[]').describe('Tag(s) of the old device'),
                'rfProfile?': type({
                  'id?': type('string').describe('ID of the RF profile'),
                  'name?': type('string').describe('Name of the RF profile'),
                }).describe('RF profile of the old device'),
              }).describe('Old device'),
              new: type({
                'serial?': type('string').describe('Serial number of the new device'),
                'name?': type('string').describe(
                  'Name of the new device or serial number if not named',
                ),
                'model?': type('string').describe('Model of the new device'),
                'mac?': type('string').describe('MAC address of the new device'),
                'tags?': type('string[]').describe('Tag(s) of the new device'),
                'rfProfile?': type({
                  'id?': type('string').describe('ID of RfProfile for new device'),
                  'name?': type('string').describe('Name of RfProfile for new device'),
                }).describe('RF profile of the new device'),
              }).describe('New device'),
            }).describe('An array composed of old and new devices'),
            status: type('string').describe(
              'Status of the zero touch deployment request. enum = [ready, in progress, completed, failed]',
            ),
            type: type('string').describe(
              'Type of the zero touch deployment request. enum = [deploy, replace]',
            ),
            'network?': type({
              'id?': type('string').describe('ID of the network the device is being added to'),
              'name?': type('string').describe('Name of the network the device is being added to'),
            }).describe('Network information'),
            'createdAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp of when the zero touch deployment request was created'),
            'requestedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp of when the zero touch deployment request was created'),
            'lastUpdatedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp of when the zero touch deployment request was last updated'),
            'completedAt?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe('Timestamp of when the zero touch deployment request was completed'),
            'errors?': type('string[]').describe('Array of error message(s) if any'),
          }),
        )
          .array()
          .describe('List of zero touch deployments to create'),
        'meta?': type({
          'counts?': type({
            'items?': type({
              'total?': type('number.integer').describe('The total number of items in the dataset'),
              'remaining?': type('number.integer').describe(
                'The number of items in the dataset that are available on subsequent pages',
              ),
            }).describe('Counts relating to the paginated items'),
          }).describe('Counts relating to the paginated dataset'),
        }).describe('Metadata relevant to the paginated dataset'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments/:deploymentId',
    sValidator('param', type({ organizationId: 'string', deploymentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'certificateAuthorityIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'status?': type('string').describe(
          'The "status" to update the Certificate Authority to. Only valid option is "trusted".',
        ),
        'certificateAuthorityId?': type('string').describe(
          'The ID of the Certificate Authority to update.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities/crls',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'certificateAuthorityIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities/crls/deltas',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'certificateAuthorityIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/system/cpu/load/history',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(86400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/wirelessControllers/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'controllerSerials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/location/scanning/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/location/scanning/receivers',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/location/scanning/receivers',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        network: type({ id: type('string').describe('Network ID') }).describe(
          'Add scanning API receiver for network',
        ),
        url: type('string').describe('Receiver Url'),
        version: type('string').describe('Scanning API Version'),
        radio: type({
          type: type('string').describe('Radio Type whether WiFi or Bluetooth'),
        }).describe('Add scanning API Radio'),
        sharedSecret: type('string').describe('Secret Value for Receiver'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/location/scanning/receivers/:receiverId',
    sValidator('param', type({ organizationId: 'string', receiverId: 'string' })),
    sValidator(
      'json',
      type({
        'url?': type('string').describe('Receiver Url'),
        'version?': type('string').describe('Scanning API Version'),
        'radio?': type({
          'type?': type('string').describe('Radio Type whether WiFi or Bluetooth'),
        }).describe('Add scanning API Radio'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/location/scanning/receivers/:receiverId',
    sValidator('param', type({ organizationId: 'string', receiverId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/mqtt/settings',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/mqtt/settings',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        network: type({ id: type('string').describe('Network ID') }).describe(
          'Add MQTT Settings for network',
        ),
        mqtt: type({
          enabled: type('boolean').describe('MQTT Enabled'),
          'topic?': type('string').describe('MQTT Topic'),
          'messageFields?': type('string[]').describe(
            'Select fields to populate in MQTT messages. Valid types are: RSSI, AP MAC address, Client MAC address, Timestamp, Radio, Network ID, Beacon type, Raw payload, Client UUID, Client major value, Client minor value, Signal power, Band, Slot ID',
          ),
          'publishing?': type({
            'frequency?': type('number.integer').describe(
              'MQTT Publishing Frequency in seconds. Will be between 1 and 2147483647. Default is 1 second',
            ),
            'qos?': type('0 | 1 | 2').describe('MQTT Publishing QoS. Valid types are: 0, 1, 2'),
          }).describe('MQTT Publishing Settings'),
          'broker?': type({ 'name?': type('string').describe('Broker Config Name') }).describe(
            'MQTT Broker Settings for network',
          ),
        }).describe('MQTT Settings for network'),
        'ble?': type({
          'enabled?': type('boolean').describe('BLE Enabled'),
          'type?': type("'all' | 'eddystone' | 'ibeacon' | 'unknown'").describe(
            'BLE type of clients to publish telemetry. Valid types are: all, ibeacon, eddystone, unknown',
          ),
          'flush?': type({
            'frequency?': type('number.integer').describe(
              'BLE Flush frequency in seconds. Will be between 1 and 2147483647. Default is 60 seconds',
            ),
          }).describe('BLE Flush frequency'),
          'allowLists?': type({
            'uuids?': type('string[]').describe('Allowed UUID List'),
            'macs?': type('string[]').describe('Allowed MAC List'),
          }).describe('Allowed List for MAC and UUID'),
          'hysteresis?': type({
            'enabled?': type('boolean').describe('BLE Hysteresis Enabled'),
            'threshold?': type('number.integer').describe(
              'BLE Threshold. Will be between 1 and 2147483647. Default is 1 second',
            ),
          }).describe('BLE Hysteresis Settings for network'),
        }).describe('MQTT BLE Settings for network'),
        'wifi?': type({
          'enabled?': type('boolean').describe('Wi-Fi Enabled'),
          'type?': type("'associated' | 'visible'").describe(
            'Wi-Fi client type. Valid types are: visible, associated',
          ),
          'flush?': type({
            'frequency?': type('number.integer').describe(
              'Wi-Fi Flush frequency in seconds. Will be between 1 and 2147483647. Default is 60 seconds',
            ),
          }).describe('BLE Flush frequency'),
          'allowLists?': type({ 'macs?': type('string[]').describe('Allowed MAC List') }).describe(
            'Allowed List for MAC and UUID',
          ),
          'hysteresis?': type({
            'enabled?': type('boolean').describe('Wi-Fi Hysteresis Enabled '),
            'threshold?': type('number.integer').describe(
              'Wi-Fi Threshold. Will be between 1 and 2147483647. Default is 1 second',
            ),
          }).describe('Wi-Fi Hysteresis Settings for network'),
        }).describe('MQTT Wi-Fi Settings for network'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/radio/autoRf/channels/recalculate',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({ networkIds: type('string[]').describe('A list of network ids (limit: 15).') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/radio/overrides/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/radio/rrm/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sortOrder?': "'ascending' | 'descending'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/rfProfiles/assignments/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'productTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'appliance' | 'camera' | 'campusGateway' | 'cellularGateway' | 'secureConnect' | 'sensor' | 'switch' | 'systemsManager' | 'wireless' | 'wirelessController'",
          ).array(),
        ),
        'name?': 'string',
        'mac?': 'string',
        'serial?': 'string',
        'model?': 'string',
        'macs?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'models?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ssids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .pipe(type.enumerated(0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14)),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'description?': type('string').describe('The description of mac address'),
        client: type({ mac: type('string').describe('L2 Isolation mac address') }).describe(
          'The client of allowlist',
        ),
        ssid: type({ number: type('number.integer').describe('The number of SSID') }).describe(
          'The SSID that allowlist belongs to',
        ),
        network: type({ id: type('string').describe('The ID of network') }).describe(
          'The Network that allowlist belongs to',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries/:entryId',
    sValidator('param', type({ organizationId: 'string', entryId: 'string' })),
    sValidator(
      'json',
      type({
        'description?': type('string').describe('The description of mac address'),
        'client?': type({ 'mac?': type('string').describe('L2 Isolation mac address') }).describe(
          'The client of allowlist',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries/:entryId',
    sValidator('param', type({ organizationId: 'string', entryId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/openRoaming/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeDisabledSsids?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/owe/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'name?': 'string',
        'sortBy?': "'name'",
        'sortOrder?': "'asc' | 'desc'",
        'profileIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/profiles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('Name of the SSID profile'),
        'precedence?': type({
          'radius?': type("'network' | 'profile'").describe(
            "Source of RADIUS configuration - 'profile' means profile-level config takes precedence, 'network' means SSID-level config takes precedence",
          ),
        }).describe('Precedence configuration for the SSID profile'),
        ssid: type({
          name: type('string').describe('SSID name'),
          'advertisement?': type({
            'enabled?': type('boolean').describe('Whether the SSID is advertised'),
          }).describe('SSID advertisement settings'),
          'security?': type({
            'mode?': type(
              "'8021x-entra' | '8021x-google' | '8021x-localradius' | '8021x-meraki' | '8021x-radius' | 'ipsk-with-radius' | 'ipsk-with-radius-easy-psk' | 'ipsk-without-radius' | 'open' | 'open-enhanced' | 'open-with-radius' | 'psk'",
            ).describe('Security mode of the SSID'),
            'protocol?': type(
              "'WPA1 and WPA2' | 'WPA2 only' | 'WPA3 192-bit Security' | 'WPA3 Transition Mode' | 'WPA3 only'",
            ).describe('Security protocol used by the SSID'),
            'encryption?': type({
              'ciphers?': type("'CCMP 128' | 'GCMP 256'")
                .array()
                .describe('Encryption ciphers used by the SSID (applicable for WPA3 only)'),
              'akms?': type("'SAE' | 'SAE-EXT'")
                .array()
                .describe(
                  'Authentication key management systems used by the SSID (applicable for WPA3 only)',
                ),
              'passphrase?': type('string').describe('Passphrase for the SSID'),
              'dot11w?': type({
                'enabled?': type('boolean').describe('Whether 802.11w is enabled'),
                'required?': type('boolean').describe('Whether 802.11w is required'),
              }).describe('802.11w settings'),
              'dot11r?': type({
                'enabled?': type('boolean').describe('Whether 802.11r is enabled'),
                'adaptive?': type('boolean').describe('Whether 802.11r is adaptive'),
              }).describe('802.11r settings'),
            }).describe('Encryption settings for the SSID'),
            'identityPassphrase?': type({
              'personalNetwork?': type({
                'enabled?': type('boolean').describe('Whether personal network is enabled'),
              }).describe('Personal network settings'),
            }).describe('Identity passphrase settings'),
          }).describe('Security settings for the SSID'),
          'radius?': type({
            'servers?': type(type({ 'id?': type('string').describe('RADIUS server ID') }))
              .array()
              .describe('Organization RADIUS servers, ordered by priority'),
            'accounting?': type({
              'enabled?': type('boolean').describe('Whether RADIUS accounting is enabled'),
              'updateInterval?': type('number.integer').describe(
                'Update interval for RADIUS accounting',
              ),
            }).describe('RADIUS accounting settings'),
            'policies?': type({
              'failover?': type({
                'mode?': type("'allow' | 'deny'").describe('Failover mode'),
              }).describe('Failover policy'),
              'loadBalancing?': type({
                'mode?': type("'priority' | 'round_robin'").describe('Load balancing mode'),
              }).describe('Load balancing policy'),
              'fallback?': type({
                'enabled?': type('boolean').describe('Whether fallback is enabled'),
              }).describe('Fallback policy'),
              'attribute?': type(
                "'Airespace-ACL-Name' | 'Aruba-User-Role' | 'Filter-Id' | 'Reply-Message'",
              ).describe('RADIUS attribute for policies'),
            }).describe('RADIUS policies'),
            'proxy?': type({
              'enabled?': type('boolean').describe('Whether RADIUS proxy is enabled'),
            }).describe('RADIUS proxy settings'),
            'testing?': type({
              'enabled?': type('boolean').describe('Whether RADIUS testing is enabled'),
            }).describe('RADIUS testing settings'),
            'identifiers?': type({
              'calledStation?': type('string').describe('Called station identifier'),
              'nas?': type('string').describe('NAS identifier'),
            }).describe('RADIUS identifiers'),
            'das?': type({
              'coa?': type({
                'enabled?': type('boolean').describe('Whether CoA is enabled'),
              }).describe('Change of Authorization settings'),
            }).describe('Direct Access Server settings'),
            'eapTimers?': type({
              'timeout?': type('number.integer').describe('General EAP timeout in seconds'),
              'identity?': type({
                'maxRetries?': type('number.integer').describe('Maximum number of EAP retries'),
                'timeout?': type('number.integer').describe('EAP timeout in seconds'),
              }).describe('EAP settings for identity requests'),
              'maxRetries?': type('number.integer').describe(
                'Maximum number of general EAP retries',
              ),
              'eapolKey?': type({
                'maxRetries?': type('number.integer').describe(
                  'Maximum number of EAPOL key retries.',
                ),
                'timeoutInMs?': type('number.integer').describe(
                  'EAPOL Key timeout in milliseconds.',
                ),
              }).describe('EAPOL Key settings'),
            }).describe('Update the EAP timers settings'),
          }).describe('RADIUS settings for the SSID'),
          'addressing?': type({
            'mode?': type('string').describe('Addressing mode'),
            'bonjourForwarding?': type({
              'enabled?': type('boolean').describe('Whether Bonjour forwarding is enabled'),
              'rules?': type(
                type({
                  'description?': type('string').describe('Description of the rule'),
                  vlan: type({ id: type('number.integer').describe('VLAN ID') }).describe(
                    'VLAN settings for the rule',
                  ),
                  'services?': type(
                    "'AFP' | 'AirPlay' | 'All Services' | 'Apple screen share' | 'BitTorrent' | 'Chromecast' | 'FTP' | 'Printers' | 'SSH' | 'Samba' | 'Scanners' | 'Spotify' | 'iChat' | 'iTunes'",
                  )
                    .array()
                    .describe('Services'),
                }),
              )
                .array()
                .describe('Bonjour forwarding rules'),
            }).describe('Bonjour forwarding settings'),
            'mdns?': type({
              'enabled?': type('boolean').describe(
                'If true, mDNS is enabled for the SSID or cluster',
              ),
              'rules?': type(
                type({
                  'services?': type('string[]').describe(
                    'Predefined or same-organization custom mDNS service keys',
                  ),
                }),
              )
                .array()
                .describe('List of mDNS forwarding rules'),
            }).describe('mDNS gateway settings and rules for an SSID and cluster'),
            'radius?': type({
              'guest?': type({
                'vlan?': type({
                  'enabled?': type('boolean').describe('Whether guest VLAN is enabled'),
                }).describe('VLAN settings for guest networks'),
              }).describe('Guest VLAN settings'),
              'overrideVlanTag?': type('boolean').describe('Whether to override VLAN tag'),
            }).describe('RADIUS addressing settings'),
          }).describe('Addressing settings for the SSID'),
          'splash?': type({
            'mode?': type(
              "'cisco-ise' | 'click-through' | 'custom-radius' | 'disabled' | 'google-oauth' | 'microsoft-entra-id'",
            ).describe('Splash mode'),
            'captivePortal?': type({
              'provider?': type("'external' | 'hosted'").describe(
                'Captive portal provider selection',
              ),
              'external?': type({
                'url?': type('string').describe('External captive portal URL'),
              }).describe('External captive portal configuration'),
              'hosted?': type({
                'theme?': type({
                  'id?': type('string').describe('Splash theme identifier'),
                }).describe('Hosted theme'),
                'language?': type({
                  'code?': type
                    .enumerated(
                      'DA',
                      'DE',
                      'EL',
                      'EN',
                      'ES',
                      'FI',
                      'FR',
                      'GL',
                      'IT',
                      'JA',
                      'KO',
                      'NL',
                      'NO',
                      'PL',
                      'PT',
                      'RU',
                      'SK',
                      'SV',
                      'UK',
                      'ZH',
                    )
                    .describe('Language code'),
                }).describe('Splash page language'),
                'consent?': type({
                  'required?': type('boolean').describe('Whether users must provide consent'),
                  'message?': type('string').describe('Consent message displayed to users'),
                }).describe('User consent settings'),
              }).describe('Hosted splash configuration'),
            }).describe('Captive portal configuration'),
            'redirect?': type({
              'override?': type({
                'enabled?': type('boolean').describe(
                  'Whether users will be redirected to a configured URL after completing the Splash or to the their originally requested URL ',
                ),
                'url?': type('string').describe(
                  'Custom URL where users will be redirected after completing the Splash',
                ),
              }).describe('Override settings for post-Splash redirection'),
            }).describe('Post-Splash redirect settings'),
            'timeout?': type
              .enumerated(
                30,
                60,
                120,
                240,
                480,
                720,
                1080,
                1440,
                2880,
                5760,
                7200,
                10080,
                20160,
                43200,
                86400,
                129600,
              )
              .describe('Splash timeout in minutes. How often users must complete the Splash'),
            'auth?': type({
              'simultaneousLogins?': type({
                'enabled?': type('boolean').describe(
                  'Allow the same credentials to be used on multiple devices simultaneously',
                ),
              }).describe('Simultaneous login settings'),
              'oauth?': type({
                'domains?': type('string[]').describe('Email domains allowed by OAuth'),
              }).describe('OAuth settings'),
            }).describe('Authentication-related splash settings'),
            'controllerUnreachable?': type({
              'mode?': type("'default' | 'open' | 'restricted'").describe(
                'How authentication attempts are handled when the controller is unreachable',
              ),
            }).describe('Behavior when the Meraki Cloud Splash controller is unreachable'),
            'preAccess?': type({
              'mode?': type("'allow-non-http' | 'block-all'").describe('Pre-access mode'),
              'walledGarden?': type({
                'enabled?': type('boolean').describe(
                  'Allow access to specific IP ranges and domains before Splash',
                ),
                'ranges?': type('string[]').describe(
                  'List of IP address ranges and domains accessible before Splash',
                ),
              }).describe('Walled garden settings'),
            }).describe('Pre-access settings before splash completion'),
          }).describe('Splash settings for the SSID'),
        }).describe('SSID configuration for the profile'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'ssidIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'profileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        profile: type({ id: type('string').describe('SSID profile ID') }).describe(
          'SSID profile to assign',
        ),
        ssid: type({
          'id?': type('string').describe('SSID ID'),
          'number?': type('number.integer').describe('SSID number'),
        }).describe('SSID to assign the SSID profile to'),
        'network?': type({ 'id?': type('string').describe('Network ID') }).describe(
          'Network containing the SSID (required if SSID number is used)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        ssid: type({
          'id?': type('string').describe('SSID ID'),
          'number?': type('number.integer').describe('SSID number'),
        }).describe('SSID to delete the SSID profile assignment of'),
        'network?': type({ 'id?': type('string').describe('Network ID') }).describe(
          'Network containing the SSID (required if SSID number is used)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'profileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'networkGroupIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeAllNetworks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'excludeProfileIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'sortBy?': "'group' | 'network'",
        'sortOrder?': "'asc' | 'desc'",
        'search?': 'string',
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/overviews',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'name?': 'string',
        'sortBy?': "'attached' | 'name'",
        'sortOrder?': "'asc' | 'desc'",
        'profileIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'networkIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').and(type('unknown[] <= 1')),
        ),
        'ssidNumbers?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              }),
            ).array(),
          ).and(type('unknown[] <= 1')),
        ),
        'attachable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/ssids/profiles/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('Name of the SSID profile'),
        'ssid?': type({
          'name?': type('string').describe('SSID name'),
          'advertisement?': type({
            'enabled?': type('boolean').describe('Whether the SSID is advertised'),
          }).describe('SSID advertisement settings'),
          'security?': type({
            'mode?': type(
              "'8021x-entra' | '8021x-google' | '8021x-localradius' | '8021x-meraki' | '8021x-radius' | 'ipsk-with-radius' | 'ipsk-with-radius-easy-psk' | 'ipsk-without-radius' | 'open' | 'open-enhanced' | 'open-with-radius' | 'psk'",
            ).describe('Security mode of the SSID'),
            'protocol?': type(
              "'WPA1 and WPA2' | 'WPA2 only' | 'WPA3 192-bit Security' | 'WPA3 Transition Mode' | 'WPA3 only'",
            ).describe('Security protocol used by the SSID'),
            'encryption?': type({
              'ciphers?': type("'CCMP 128' | 'GCMP 256'")
                .array()
                .describe('Encryption ciphers used by the SSID (applicable for WPA3 only)'),
              'akms?': type("'SAE' | 'SAE-EXT'")
                .array()
                .describe(
                  'Authentication key management systems used by the SSID (applicable for WPA3 only)',
                ),
              'passphrase?': type('string').describe('Passphrase for the SSID'),
              'dot11w?': type({
                'enabled?': type('boolean').describe('Whether 802.11w is enabled'),
                'required?': type('boolean').describe('Whether 802.11w is required'),
              }).describe('802.11w settings'),
              'dot11r?': type({
                'enabled?': type('boolean').describe('Whether 802.11r is enabled'),
                'adaptive?': type('boolean').describe('Whether 802.11r is adaptive'),
              }).describe('802.11r settings'),
            }).describe('Encryption settings for the SSID'),
            'identityPassphrase?': type({
              'personalNetwork?': type({
                'enabled?': type('boolean').describe('Whether personal network is enabled'),
              }).describe('Personal network settings'),
            }).describe('Identity passphrase settings'),
          }).describe('Security settings for the SSID'),
          'radius?': type({
            'servers?': type(type({ 'id?': type('string').describe('RADIUS server ID') }))
              .array()
              .describe('Organization RADIUS servers, ordered by priority'),
            'accounting?': type({
              'enabled?': type('boolean').describe('Whether RADIUS accounting is enabled'),
              'updateInterval?': type('number.integer').describe(
                'Update interval for RADIUS accounting',
              ),
            }).describe('RADIUS accounting settings'),
            'policies?': type({
              'failover?': type({
                'mode?': type("'allow' | 'deny'").describe('Failover mode'),
              }).describe('Failover policy'),
              'loadBalancing?': type({
                'mode?': type("'priority' | 'round_robin'").describe('Load balancing mode'),
              }).describe('Load balancing policy'),
              'fallback?': type({
                'enabled?': type('boolean').describe('Whether fallback is enabled'),
              }).describe('Fallback policy'),
              'attribute?': type(
                "'Airespace-ACL-Name' | 'Aruba-User-Role' | 'Filter-Id' | 'Reply-Message'",
              ).describe('RADIUS attribute for policies'),
            }).describe('RADIUS policies'),
            'proxy?': type({
              'enabled?': type('boolean').describe('Whether RADIUS proxy is enabled'),
            }).describe('RADIUS proxy settings'),
            'testing?': type({
              'enabled?': type('boolean').describe('Whether RADIUS testing is enabled'),
            }).describe('RADIUS testing settings'),
            'identifiers?': type({
              'calledStation?': type('string').describe('Called station identifier'),
              'nas?': type('string').describe('NAS identifier'),
            }).describe('RADIUS identifiers'),
            'das?': type({
              'coa?': type({
                'enabled?': type('boolean').describe('Whether CoA is enabled'),
              }).describe('Change of Authorization settings'),
            }).describe('Direct Access Server settings'),
            'eapTimers?': type({
              'timeout?': type('number.integer').describe('General EAP timeout in seconds'),
              'identity?': type({
                'maxRetries?': type('number.integer').describe('Maximum number of EAP retries'),
                'timeout?': type('number.integer').describe('EAP timeout in seconds'),
              }).describe('EAP settings for identity requests'),
              'maxRetries?': type('number.integer').describe(
                'Maximum number of general EAP retries',
              ),
              'eapolKey?': type({
                'maxRetries?': type('number.integer').describe(
                  'Maximum number of EAPOL key retries.',
                ),
                'timeoutInMs?': type('number.integer').describe(
                  'EAPOL Key timeout in milliseconds.',
                ),
              }).describe('EAPOL Key settings'),
            }).describe('Update the EAP timers settings'),
          }).describe('RADIUS settings for the SSID'),
          'addressing?': type({
            'bonjourForwarding?': type({
              'enabled?': type('boolean').describe('Whether Bonjour forwarding is enabled'),
              'rules?': type(
                type({
                  'description?': type('string').describe('Description of the rule'),
                  vlan: type({ id: type('number.integer').describe('VLAN ID') }).describe(
                    'VLAN settings for the rule',
                  ),
                  'services?': type(
                    "'AFP' | 'AirPlay' | 'All Services' | 'Apple screen share' | 'BitTorrent' | 'Chromecast' | 'FTP' | 'Printers' | 'SSH' | 'Samba' | 'Scanners' | 'Spotify' | 'iChat' | 'iTunes'",
                  )
                    .array()
                    .describe('Services'),
                }),
              )
                .array()
                .describe('Bonjour forwarding rules'),
            }).describe('Bonjour forwarding settings'),
            'mdns?': type({
              'enabled?': type('boolean').describe(
                'If true, mDNS is enabled for the SSID or cluster',
              ),
              'rules?': type(
                type({
                  'services?': type('string[]').describe(
                    'Predefined or same-organization custom mDNS service keys',
                  ),
                }),
              )
                .array()
                .describe('List of mDNS forwarding rules'),
            }).describe('mDNS gateway settings and rules for an SSID and cluster'),
            'radius?': type({
              'guest?': type({
                'vlan?': type({
                  'enabled?': type('boolean').describe('Whether guest VLAN is enabled'),
                }).describe('VLAN settings for guest networks'),
              }).describe('Guest VLAN settings'),
              'overrideVlanTag?': type('boolean').describe('Whether to override VLAN tag'),
            }).describe('RADIUS addressing settings'),
          }).describe('Addressing settings for the SSID'),
          'splash?': type({
            'mode?': type(
              "'cisco-ise' | 'click-through' | 'custom-radius' | 'disabled' | 'google-oauth' | 'microsoft-entra-id'",
            ).describe('Splash mode'),
            'captivePortal?': type({
              'provider?': type("'external' | 'hosted'").describe(
                'Captive portal provider selection',
              ),
              'external?': type({
                'url?': type('string').describe('External captive portal URL'),
              }).describe('External captive portal configuration'),
              'hosted?': type({
                'theme?': type({
                  'id?': type('string').describe('Splash theme identifier'),
                }).describe('Hosted theme'),
                'language?': type({
                  'code?': type
                    .enumerated(
                      'DA',
                      'DE',
                      'EL',
                      'EN',
                      'ES',
                      'FI',
                      'FR',
                      'GL',
                      'IT',
                      'JA',
                      'KO',
                      'NL',
                      'NO',
                      'PL',
                      'PT',
                      'RU',
                      'SK',
                      'SV',
                      'UK',
                      'ZH',
                    )
                    .describe('Language code'),
                }).describe('Splash page language'),
                'consent?': type({
                  'required?': type('boolean').describe('Whether users must provide consent'),
                  'message?': type('string').describe('Consent message displayed to users'),
                }).describe('User consent settings'),
              }).describe('Hosted splash configuration'),
            }).describe('Captive portal configuration'),
            'redirect?': type({
              'override?': type({
                'enabled?': type('boolean').describe(
                  'Whether users will be redirected to a configured URL after completing the Splash or to the their originally requested URL ',
                ),
                'url?': type('string').describe(
                  'Custom URL where users will be redirected after completing the Splash',
                ),
              }).describe('Override settings for post-Splash redirection'),
            }).describe('Post-Splash redirect settings'),
            'timeout?': type
              .enumerated(
                30,
                60,
                120,
                240,
                480,
                720,
                1080,
                1440,
                2880,
                5760,
                7200,
                10080,
                20160,
                43200,
                86400,
                129600,
              )
              .describe('Splash timeout in minutes. How often users must complete the Splash'),
            'auth?': type({
              'simultaneousLogins?': type({
                'enabled?': type('boolean').describe(
                  'Allow the same credentials to be used on multiple devices simultaneously',
                ),
              }).describe('Simultaneous login settings'),
              'oauth?': type({
                'domains?': type('string[]').describe('Email domains allowed by OAuth'),
              }).describe('OAuth settings'),
            }).describe('Authentication-related splash settings'),
            'controllerUnreachable?': type({
              'mode?': type("'default' | 'open' | 'restricted'").describe(
                'How authentication attempts are handled when the controller is unreachable',
              ),
            }).describe('Behavior when the Meraki Cloud Splash controller is unreachable'),
            'preAccess?': type({
              'mode?': type("'allow-non-http' | 'block-all'").describe('Pre-access mode'),
              'walledGarden?': type({
                'enabled?': type('boolean').describe(
                  'Allow access to specific IP ranges and domains before Splash',
                ),
                'ranges?': type('string[]').describe(
                  'List of IP address ranges and domains accessible before Splash',
                ),
              }).describe('Walled garden settings'),
            }).describe('Pre-access settings before splash completion'),
          }).describe('Splash settings for the SSID'),
        }).describe('SSID configuration for the profile'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/profiles/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/statuses/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'bssids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'hideDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/byNetwork',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/devices',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'isEnrolled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/zigbee/devices/:id',
    sValidator('param', type({ organizationId: 'string', id: 'string' })),
    sValidator(
      'json',
      type({
        enrolled: type('boolean').describe('Parameter to enroll or unenroll the zigbee devices'),
        'channel?': type('string').describe('The new channel for the zigbee device'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/zigbee/disenrollments',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'json',
      type({
        'doorLockIds?': type('string[]').describe(
          'A list of Meraki door lock ids to disenroll from the device',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/disenrollments/:disenrollmentId',
    sValidator('param', type({ organizationId: 'string', disenrollmentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/doorLocks',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serial?': 'string',
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/zigbee/doorLocks/:doorLockId',
    sValidator('param', type({ organizationId: 'string', doorLockId: 'string' })),
    sValidator('json', type({ 'name?': type('string').describe('Door lock name to update') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/availabilities/changeHistory',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/clients/overview/history/byDevice/byInterval',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
        'resolution?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/connections',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'controllerSerials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/statuses/changeHistory/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeInterfacesWithoutChanges?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/usage/history/byInterval',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/statuses/changeHistory/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'includeInterfacesWithoutChanges?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/usage/history/byInterval',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/packets/overview/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'names?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(86400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/usage/history/byInterval',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'names?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/redundancy/failover/history',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/redundancy/statuses',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/system/utilization/history/byInterval',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        't0?': 'string',
        't1?': 'string',
        'timespan?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .pipe(
            type('number')
              .atLeast(-3.4028234663852886e38)
              .atMost(3.4028234663852886e38)
              .atMost(2678400),
          ),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/overview/byDevice',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator(
      'query',
      type({
        'networkIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'serials?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'perPage?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'startingAfter?': 'string',
        'endingBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
