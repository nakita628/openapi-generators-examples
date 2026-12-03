import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the organization' }),
          management: z
            .object({
              details: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ description: 'Name of management data' })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({ description: 'Value of management data' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Details related to organization management, possibly empty' })
                .exactOptional(),
            })
            .meta({ description: "Information about the organization's management system" })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My organization',
              management: { details: [{ name: 'MSP ID', value: '123456' }] },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the organization' }).exactOptional(),
          management: z
            .object({
              details: z
                .array(
                  z.object({
                    name: z
                      .string()
                      .meta({ description: 'Name of management data' })
                      .exactOptional(),
                    value: z
                      .string()
                      .meta({ description: 'Value of management data' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Details related to organization management, possibly empty' })
                .exactOptional(),
            })
            .meta({ description: "Information about the organization's management system" })
            .exactOptional(),
          api: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description: 'If true, enable the access to the Cisco Meraki Dashboard API',
                })
                .exactOptional(),
            })
            .meta({ description: 'API-specific settings' })
            .exactOptional(),
          privacy: z
            .object({})
            .meta({ description: 'Privacy-related settings for the organization.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My organization',
              management: { details: [{ name: 'MSP ID', value: '123456' }] },
              api: { enabled: true },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/actionBatches',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
        status: z.enum(['completed', 'failed', 'pending']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/actionBatches',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          confirmed: z
            .boolean()
            .meta({
              description:
                'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
            })
            .exactOptional(),
          synchronous: z
            .boolean()
            .meta({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
            })
            .exactOptional(),
          actions: z
            .array(
              z.object({
                resource: z
                  .string()
                  .meta({ description: 'Unique identifier for the resource to be acted on' }),
                operation: z.string().meta({ description: 'The operation to be used' }),
                body: z
                  .object({})
                  .default({})
                  .meta({ description: 'The body of the action' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
            }),
          callback: z
            .object({
              url: z
                .string()
                .meta({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                })
                .exactOptional(),
              sharedSecret: z
                .string()
                .meta({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                })
                .exactOptional(),
              httpServer: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The webhook receiver used for the callback webhook.' })
                .exactOptional(),
              payloadTemplate: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'The payload template of the webhook used for the callback' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              confirmed: true,
              synchronous: true,
              actions: [
                { resource: '/devices/QXXX-XXXX-XXXX/switch/ports/3', operation: 'create' },
              ],
              callback: {
                url: 'https://webhook.site/28efa24e-f830-4d9f-a12b-fbb9e5035031',
                sharedSecret: 'secret',
                httpServer: { id: 'aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vd2ViaG9va3M=' },
                payloadTemplate: { id: 'wpt_2100' },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator('param', z.object({ organizationId: z.string(), actionBatchId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator('param', z.object({ organizationId: z.string(), actionBatchId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          confirmed: z
            .boolean()
            .meta({
              description:
                'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
            })
            .exactOptional(),
          synchronous: z
            .boolean()
            .meta({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ confirmed: true, synchronous: false }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator('param', z.object({ organizationId: z.string(), actionBatchId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/acls',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/acls',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the adaptive policy ACL' }),
          description: z
            .string()
            .default('')
            .meta({ description: 'Description of the adaptive policy ACL' })
            .exactOptional(),
          rules: z
            .array(
              z.object({
                policy: z
                  .enum(['allow', 'deny'])
                  .meta({ description: "'allow' or 'deny' traffic specified by this rule." }),
                protocol: z
                  .enum(['any', 'icmp', 'tcp', 'udp'])
                  .meta({
                    description: "The type of protocol (must be 'tcp', 'udp', 'icmp' or 'any').",
                  }),
                srcPort: z
                  .string()
                  .meta({
                    description:
                      "Source port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                  })
                  .exactOptional(),
                dstPort: z
                  .string()
                  .meta({
                    description:
                      "Destination port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                  })
                  .exactOptional(),
                log: z
                  .boolean()
                  .meta({
                    description:
                      'If enabled, when this rule is hit an entry will be logged to the event log\n',
                  })
                  .exactOptional(),
                tcpEstablished: z
                  .boolean()
                  .meta({
                    description:
                      "If enabled, means TCP connection with this node must be established.\nCan only be enabled when policy protocol is 'allow tcp'\n",
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'An ordered array of the adaptive policy ACL rules.' }),
          ipVersion: z
            .enum(['any', 'ipv4', 'ipv6'])
            .meta({
              description: "IP version of adpative policy ACL. One of: 'any', 'ipv4' or 'ipv6'",
            }),
        })
        .meta({
          examples: [
            {
              name: 'Block sensitive web traffic',
              description: 'Blocks sensitive web traffic',
              rules: [
                {
                  policy: 'deny',
                  protocol: 'tcp',
                  srcPort: '1,33',
                  dstPort: '22-30',
                  log: true,
                  tcpEstablished: true,
                },
              ],
              ipVersion: 'ipv6',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/acls/:aclId',
    sValidator('param', z.object({ organizationId: z.string(), aclId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/acls/:aclId',
    sValidator('param', z.object({ organizationId: z.string(), aclId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the adaptive policy ACL' }).exactOptional(),
          description: z
            .string()
            .meta({ description: 'Description of the adaptive policy ACL' })
            .exactOptional(),
          rules: z
            .array(
              z.object({
                policy: z
                  .enum(['allow', 'deny'])
                  .meta({ description: "'allow' or 'deny' traffic specified by this rule." }),
                protocol: z
                  .enum(['any', 'icmp', 'tcp', 'udp'])
                  .meta({
                    description: "The type of protocol (must be 'tcp', 'udp', 'icmp' or 'any').",
                  }),
                srcPort: z
                  .string()
                  .meta({
                    description:
                      "Source port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                  })
                  .exactOptional(),
                dstPort: z
                  .string()
                  .meta({
                    description:
                      "Destination port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                  })
                  .exactOptional(),
                log: z
                  .boolean()
                  .meta({
                    description:
                      'If enabled, when this rule is hit an entry will be logged to the event log\n',
                  })
                  .exactOptional(),
                tcpEstablished: z
                  .boolean()
                  .meta({
                    description:
                      "If enabled, means TCP connection with this node must be established.\nCan only be enabled when policy protocol is 'allow tcp'\n",
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'An ordered array of the adaptive policy ACL rules. An empty array will clear the rules.',
            })
            .exactOptional(),
          ipVersion: z
            .enum(['any', 'ipv4', 'ipv6'])
            .meta({
              description: "IP version of adpative policy ACL. One of: 'any', 'ipv4' or 'ipv6'",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Block sensitive web traffic',
              description: 'Blocks sensitive web traffic',
              rules: [
                {
                  policy: 'deny',
                  protocol: 'tcp',
                  srcPort: '1,33',
                  dstPort: '22-30',
                  log: true,
                  tcpEstablished: true,
                },
              ],
              ipVersion: 'ipv6',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/adaptivePolicy/acls/:aclId',
    sValidator('param', z.object({ organizationId: z.string(), aclId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/groups',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/groups',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the group' }),
          sgt: z.int().meta({ description: 'SGT value of the group' }),
          description: z
            .string()
            .meta({ description: 'Description of the group (default: "")' })
            .exactOptional(),
          policyObjects: z
            .array(
              z.object({
                id: z.string().meta({ description: 'The ID of the policy object' }).exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'The name of the policy object' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                "The policy objects that belong to this group; traffic from addresses specified by these policy objects will be tagged with this group's SGT value if no other tagging scheme is being used (each requires one unique attribute) (default: [])",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Employee Group',
              sgt: 1000,
              description: 'Group of XYZ Corp Employees',
              policyObjects: [{ id: '2345', name: 'Example Policy Object' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/groups/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/groups/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the group' }).exactOptional(),
          sgt: z.int().meta({ description: 'SGT value of the group' }).exactOptional(),
          description: z.string().meta({ description: 'Description of the group' }).exactOptional(),
          policyObjects: z
            .array(
              z.object({
                id: z.string().meta({ description: 'The ID of the policy object' }).exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'The name of the policy object' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                "The policy objects that belong to this group; traffic from addresses specified by these policy objects will be tagged with this group's SGT value if no other tagging scheme is being used (each requires one unique attribute)",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Employee Group',
              sgt: 1000,
              description: 'Group of XYZ Corp Employees',
              policyObjects: [{ id: '2345', name: 'Example Policy Object' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/adaptivePolicy/groups/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/overview',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/policies',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/policies',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          sourceGroup: z
            .object({
              id: z
                .string()
                .meta({ description: 'The ID of the source adaptive policy group' })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the source adaptive policy group' })
                .exactOptional(),
              sgt: z
                .int()
                .meta({ description: 'The SGT of the source adaptive policy group' })
                .exactOptional(),
            })
            .meta({
              description: 'The source adaptive policy group (requires one unique attribute)',
            }),
          destinationGroup: z
            .object({
              id: z
                .string()
                .meta({ description: 'The ID of the destination adaptive policy group' })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the destination adaptive policy group' })
                .exactOptional(),
              sgt: z
                .int()
                .meta({ description: 'The SGT of the destination adaptive policy group' })
                .exactOptional(),
            })
            .meta({
              description: 'The destination adaptive policy group (requires one unique attribute)',
            }),
          acls: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ description: 'The ID of the adaptive policy ACL' })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'The name of the adaptive policy ACL' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'An ordered array of adaptive policy ACLs (each requires one unique attribute) that apply to this policy (default: [])',
            })
            .exactOptional(),
          lastEntryRule: z
            .enum(['allow', 'default', 'deny'])
            .meta({
              description: 'The rule to apply if there is no matching ACL (default: "default")',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              sourceGroup: { id: '222', name: 'IoT Devices', sgt: 50 },
              destinationGroup: { id: '333', name: 'IoT Servers', sgt: 51 },
              acls: [{ id: '444', name: 'Block web' }],
              lastEntryRule: 'allow',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/policies/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/policies/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          sourceGroup: z
            .object({
              id: z
                .string()
                .meta({ description: 'The ID of the source adaptive policy group' })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the source adaptive policy group' })
                .exactOptional(),
              sgt: z
                .int()
                .meta({ description: 'The SGT of the source adaptive policy group' })
                .exactOptional(),
            })
            .meta({
              description: 'The source adaptive policy group (requires one unique attribute)',
            })
            .exactOptional(),
          destinationGroup: z
            .object({
              id: z
                .string()
                .meta({ description: 'The ID of the destination adaptive policy group' })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'The name of the destination adaptive policy group' })
                .exactOptional(),
              sgt: z
                .int()
                .meta({ description: 'The SGT of the destination adaptive policy group' })
                .exactOptional(),
            })
            .meta({
              description: 'The destination adaptive policy group (requires one unique attribute)',
            })
            .exactOptional(),
          acls: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({ description: 'The ID of the adaptive policy ACL' })
                  .exactOptional(),
                name: z
                  .string()
                  .meta({ description: 'The name of the adaptive policy ACL' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'An ordered array of adaptive policy ACLs (each requires one unique attribute) that apply to this policy',
            })
            .exactOptional(),
          lastEntryRule: z
            .enum(['allow', 'default', 'deny'])
            .meta({ description: 'The rule to apply if there is no matching ACL' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              sourceGroup: { id: '222', name: 'IoT Devices', sgt: 50 },
              destinationGroup: { id: '333', name: 'IoT Servers', sgt: 51 },
              acls: [{ id: '444', name: 'Block web' }],
              lastEntryRule: 'allow',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/adaptivePolicy/policies/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/settings',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/settings',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabledNetworks: z
            .array(z.string())
            .meta({ description: 'List of network IDs with adaptive policy enabled' })
            .exactOptional(),
        })
        .meta({
          examples: [{ enabledNetworks: ['L_11111111', 'L_22222222', 'N_33333333', 'L_44444444'] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/admins',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/admins',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          email: z
            .string()
            .meta({
              description:
                'The email of the dashboard administrator. This attribute can not be updated.',
            }),
          name: z.string().meta({ description: 'The name of the dashboard administrator' }),
          orgAccess: z
            .enum(['enterprise', 'full', 'none', 'read-only'])
            .meta({
              description:
                "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
            }),
          tags: z
            .array(
              z.object({
                tag: z.string().meta({ description: 'The name of the tag' }),
                access: z
                  .enum(['full', 'guest-ambassador', 'monitor-only', 'read-only'])
                  .meta({
                    description:
                      "The privilege of the dashboard administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only'",
                  }),
              }),
            )
            .meta({
              description: 'The list of tags that the dashboard administrator has privileges on',
            })
            .exactOptional(),
          networks: z
            .array(
              z.object({
                id: z.string().meta({ description: 'The network ID' }),
                access: z
                  .string()
                  .meta({
                    description:
                      "The privilege of the dashboard administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'switchport' or 'switch-port-manager'",
                  }),
                packetCaptureAllowed: z
                  .boolean()
                  .meta({
                    description:
                      'True if admin has access to the packet capture utility. Only allowed if switch-port-manager or switchport is the access value',
                  })
                  .exactOptional(),
                switchPortTags: z
                  .array(z.string())
                  .meta({
                    description:
                      'Switch port tags the admin will have access to. Only allowed if switch-port-manager or switchport is the access value',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'The list of networks that the dashboard administrator has privileges on',
            })
            .exactOptional(),
          authenticationMethod: z
            .literal('Email')
            .meta({
              description:
                "No longer used as of Cisco SecureX end-of-life. Can be one of 'Email'. The default is Email authentication.",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              email: 'miles@meraki.com',
              name: 'Miles Meraki',
              orgAccess: 'none',
              tags: [{ tag: 'west', access: 'read-only' }],
              networks: [
                {
                  id: 'N_24329156',
                  access: 'full',
                  packetCaptureAllowed: true,
                  switchPortTags: ['meraki-test', 'cisco-test'],
                },
              ],
              authenticationMethod: 'Email',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/admins/:adminId',
    sValidator('param', z.object({ organizationId: z.string(), adminId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the dashboard administrator' })
            .exactOptional(),
          orgAccess: z
            .enum(['enterprise', 'full', 'none', 'read-only'])
            .meta({
              description:
                "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
            })
            .exactOptional(),
          tags: z
            .array(
              z.object({
                tag: z.string().meta({ description: 'The name of the tag' }),
                access: z
                  .enum(['full', 'guest-ambassador', 'monitor-only', 'read-only'])
                  .meta({
                    description:
                      "The privilege of the dashboard administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only'",
                  }),
              }),
            )
            .meta({
              description: 'The list of tags that the dashboard administrator has privileges on',
            })
            .exactOptional(),
          networks: z
            .array(
              z.object({
                id: z.string().meta({ description: 'The network ID' }),
                access: z
                  .string()
                  .meta({
                    description:
                      "The privilege of the dashboard administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'switchport' or 'switch-port-manager'",
                  }),
                packetCaptureAllowed: z
                  .boolean()
                  .meta({
                    description:
                      'True if admin has access to the packet capture utility. Only allowed if switch-port-manager or switchport is the access value',
                  })
                  .exactOptional(),
                switchPortTags: z
                  .array(z.string())
                  .meta({
                    description:
                      'Switch port tags the admin will have access to. Only allowed if switch-port-manager or switchport is the access value',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'The list of networks that the dashboard administrator has privileges on',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Miles Meraki',
              orgAccess: 'none',
              tags: [{ tag: 'west', access: 'read-only' }],
              networks: [
                {
                  id: 'N_24329156',
                  access: 'full',
                  packetCaptureAllowed: true,
                  switchPortTags: ['meraki-test', 'cisco-test'],
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/admins/:adminId',
    sValidator('param', z.object({ organizationId: z.string(), adminId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/alerts/profiles',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/alerts/profiles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          type: z
            .enum([
              'appOutage',
              'voipJitter',
              'voipMos',
              'voipPacketLoss',
              'wanLatency',
              'wanPacketLoss',
              'wanStatus',
              'wanUtilization',
            ])
            .meta({ description: 'The alert type' }),
          alertCondition: z
            .object({
              duration: z
                .int()
                .meta({
                  description:
                    'The total duration in seconds that the threshold should be crossed before alerting',
                })
                .exactOptional(),
              window: z
                .int()
                .meta({ description: 'The look back period in seconds for sensing the alert' })
                .exactOptional(),
              bit_rate_bps: z
                .int()
                .meta({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for WAN Utilization alerts.',
                })
                .exactOptional(),
              loss_ratio: z
                .float32()
                .meta({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for Packet Loss alerts.',
                })
                .exactOptional(),
              latency_ms: z
                .int()
                .meta({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for WAN Latency alerts.',
                })
                .exactOptional(),
              jitter_ms: z
                .int()
                .meta({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for VoIP Jitter alerts.',
                })
                .exactOptional(),
              mos: z
                .float32()
                .meta({
                  description:
                    'The threshold the metric must drop below to be valid for alerting. Used only for VoIP MOS alerts.',
                })
                .exactOptional(),
              interface: z
                .enum(['cellular', 'wan1', 'wan2', 'wan3', 'wan4'])
                .meta({
                  description:
                    'The uplink observed for the alert.  interface must be one of the following: wan1, wan2, wan3, cellular, wan4',
                })
                .exactOptional(),
            })
            .meta({ description: 'The conditions that determine if the alert triggers' }),
          recipients: z
            .object({
              emails: z
                .array(z.string())
                .meta({
                  description: 'A list of emails that will receive information about the alert',
                })
                .exactOptional(),
              httpServerIds: z
                .array(z.string())
                .meta({
                  description:
                    'A list base64 encoded urls of webhook endpoints that will receive information about the alert',
                })
                .exactOptional(),
            })
            .meta({ description: 'List of recipients that will recieve the alert.' }),
          networkTags: z
            .array(z.string())
            .meta({ description: 'Networks with these tags will be monitored for the alert' }),
          description: z
            .string()
            .meta({ description: 'User supplied description of the alert' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              type: 'wanUtilization',
              alertCondition: {
                duration: 60,
                window: 600,
                bit_rate_bps: 10000,
                loss_ratio: 0.1,
                latency_ms: 100,
                jitter_ms: 100,
                mos: 3.5,
                interface: 'wan1',
              },
              recipients: {
                emails: ['admin@example.org'],
                httpServerIds: ['aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vcGF0aA=='],
              },
              networkTags: ['tag1', 'tag2'],
              description: 'WAN 1 high utilization',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/alerts/profiles/:alertConfigId',
    sValidator('param', z.object({ organizationId: z.string(), alertConfigId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z.boolean().meta({ description: 'Is the alert config enabled' }).exactOptional(),
          type: z
            .enum([
              'appOutage',
              'voipJitter',
              'voipMos',
              'voipPacketLoss',
              'wanLatency',
              'wanPacketLoss',
              'wanStatus',
              'wanUtilization',
            ])
            .meta({ description: 'The alert type' })
            .exactOptional(),
          alertCondition: z
            .object({
              duration: z
                .int()
                .meta({
                  description:
                    'The total duration in seconds that the threshold should be crossed before alerting',
                })
                .exactOptional(),
              window: z
                .int()
                .meta({ description: 'The look back period in seconds for sensing the alert' })
                .exactOptional(),
              bit_rate_bps: z
                .int()
                .meta({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for WAN Utilization alerts.',
                })
                .exactOptional(),
              loss_ratio: z
                .float32()
                .meta({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for Packet Loss alerts.',
                })
                .exactOptional(),
              latency_ms: z
                .int()
                .meta({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for WAN Latency alerts.',
                })
                .exactOptional(),
              jitter_ms: z
                .int()
                .meta({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for VoIP Jitter alerts.',
                })
                .exactOptional(),
              mos: z
                .float32()
                .meta({
                  description:
                    'The threshold the metric must drop below to be valid for alerting. Used only for VoIP MOS alerts.',
                })
                .exactOptional(),
              interface: z
                .enum(['cellular', 'wan1', 'wan2', 'wan3', 'wan4'])
                .meta({
                  description:
                    'The uplink observed for the alert.  interface must be one of the following: wan1, wan2, wan3, cellular, wan4',
                })
                .exactOptional(),
            })
            .meta({ description: 'The conditions that determine if the alert triggers' })
            .exactOptional(),
          recipients: z
            .object({
              emails: z
                .array(z.string())
                .meta({
                  description: 'A list of emails that will receive information about the alert',
                })
                .exactOptional(),
              httpServerIds: z
                .array(z.string())
                .meta({
                  description:
                    'A list base64 encoded urls of webhook endpoints that will receive information about the alert',
                })
                .exactOptional(),
            })
            .meta({ description: 'List of recipients that will recieve the alert.' })
            .exactOptional(),
          networkTags: z
            .array(z.string())
            .meta({ description: 'Networks with these tags will be monitored for the alert' })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'User supplied description of the alert' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: true,
              type: 'wanUtilization',
              alertCondition: {
                duration: 60,
                window: 600,
                bit_rate_bps: 10000,
                loss_ratio: 0.1,
                latency_ms: 100,
                jitter_ms: 100,
                mos: 3.5,
                interface: 'wan1',
              },
              recipients: {
                emails: ['admin@example.org'],
                httpServerIds: ['aHR0cHM6Ly93d3cuZXhhbXBsZS5jb20vcGF0aA=='],
              },
              networkTags: ['tag1', 'tag2'],
              description: 'WAN 1 high utilization',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/alerts/profiles/:alertConfigId',
    sValidator('param', z.object({ organizationId: z.string(), alertConfigId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
        status: z.enum(['active', 'error', 'pending', 'success']).exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2592000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines/jobs',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        pipelineIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status: z
          .enum(['complete', 'deferred', 'failed', 'new', 'ready', 'running', 'scheduled'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines/jobs/overviews/byPipeline',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        pipelineIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        adminId: z.string().exactOptional(),
        path: z.string().exactOptional(),
        method: z.enum(['DELETE', 'GET', 'POST', 'PUT']).exactOptional(),
        responseCode: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sourceIp: z.string().exactOptional(),
        userAgent: z.string().exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        operationIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview/responseCodes/byInterval',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        interval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(0), z.literal(1)]),
          )
          .exactOptional(),
        operationIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sourceIps: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        adminIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        userAgent: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/l3',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/ports/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        interfaces: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                name: z
                  .string()
                  .meta({ description: 'The interface name of the port' })
                  .exactOptional(),
                slot: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable()
                      .meta({ description: 'The slot of the port' }),
                  )
                  .exactOptional(),
                subslot: z
                  .preprocess(
                    (val) => (val === 'null' ? null : val),
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      )
                      .nullable()
                      .meta({ description: 'The subslot of the port' }),
                  )
                  .exactOptional(),
                number: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
                  .meta({ description: 'The number of the port' })
                  .exactOptional(),
              }),
            ),
          )
          .exactOptional(),
        numbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/ports/profiles/assignments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/ports/transceivers/readings/history/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2592000),
          )
          .exactOptional(),
        interval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        portIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/redundancy/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/profiles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        profileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({ name: z.string().meta({ description: 'Name of profile' }) })
        .meta({ examples: [{ name: 'Default profile' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        profileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments/bulkCreate',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          items: z
            .array(
              z.object({
                network: z
                  .object({
                    id: z.string().meta({ description: 'ID of the network' }).exactOptional(),
                  })
                  .meta({ description: 'The network attached to the profile' })
                  .exactOptional(),
                profile: z
                  .object({
                    id: z.string().meta({ description: 'ID of the profile' }).exactOptional(),
                  })
                  .meta({ description: 'The profile the network is attached to' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List containing the network ID and Profile ID' }),
        })
        .meta({
          examples: [{ items: [{ network: { id: 'N_123456' }, profile: { id: '1234' } }] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments/bulkDelete',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          items: z
            .array(
              z.object({
                assignmentId: z
                  .string()
                  .meta({ description: 'ID of the assignment' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List containing the assignment ID' }),
        })
        .meta({ examples: [{ items: [{ assignmentId: '123456' }] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/local/profiles/:profileId',
    sValidator('param', z.object({ organizationId: z.string(), profileId: z.string() })),
    sValidator(
      'json',
      z
        .object({ name: z.string().meta({ description: 'Name of profile' }) })
        .meta({ examples: [{ name: 'Default profile' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/local/profiles/:profileId',
    sValidator('param', z.object({ organizationId: z.string(), profileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/records',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        profileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/records',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          hostname: z.string().meta({ description: 'Hostname for the DNS record' }),
          address: z.string().meta({ description: 'IP for the DNS record' }),
          profile: z
            .object({ id: z.string().meta({ description: 'Profile ID' }) })
            .meta({ description: 'The profile the DNS record is associated with' }),
        })
        .meta({
          examples: [{ hostname: 'www.test.com', address: '10.1.1.0', profile: { id: '1' } }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/local/records/:recordId',
    sValidator('param', z.object({ organizationId: z.string(), recordId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          hostname: z.string().meta({ description: 'Hostname for the DNS record' }).exactOptional(),
          address: z.string().meta({ description: 'IP for the DNS record' }).exactOptional(),
          profile: z
            .object({ id: z.string().meta({ description: 'Profile ID' }).exactOptional() })
            .meta({ description: 'The profile the DNS record is associated with' })
            .exactOptional(),
        })
        .meta({
          examples: [{ hostname: 'www.test.com', address: '10.1.1.0', profile: { id: '1' } }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/local/records/:recordId',
    sValidator('param', z.object({ organizationId: z.string(), recordId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/split/profiles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        profileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of profile' }),
          hostnames: z
            .array(z.string())
            .meta({
              description:
                'The hostname patterns to match for redirection. For more information on Split DNS hostname pattern formatting, please consult the Split DNS KB.',
            }),
          nameservers: z
            .object({
              addresses: z
                .array(z.string())
                .meta({
                  description:
                    'The nameserver address(es) to use for redirection. A maximum of one address is supported.',
                }),
            })
            .meta({ description: 'Contains the nameserver information for redirection.' }),
        })
        .meta({
          examples: [
            {
              name: 'Default profile',
              hostnames: ['*.test1.com', '*.test2.com'],
              nameservers: { addresses: ['12.1.10.1'] },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        profileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments/bulkCreate',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          items: z
            .array(
              z.object({
                network: z
                  .object({
                    id: z.string().meta({ description: 'ID of the network' }).exactOptional(),
                  })
                  .meta({ description: 'The network attached to the profile' })
                  .exactOptional(),
                profile: z
                  .object({
                    id: z.string().meta({ description: 'ID of the profile' }).exactOptional(),
                  })
                  .meta({ description: 'The profile the network is attached to' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List containing the network ID and Profile ID' }),
        })
        .meta({
          examples: [{ items: [{ network: { id: 'N_123456' }, profile: { id: '1234' } }] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments/bulkDelete',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          items: z
            .array(
              z.object({
                assignmentId: z
                  .string()
                  .meta({ description: 'ID of the assignment' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List containing the assignment ID' }),
        })
        .meta({ examples: [{ items: [{ assignmentId: '123456' }] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/split/profiles/:profileId',
    sValidator('param', z.object({ organizationId: z.string(), profileId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of profile' }).exactOptional(),
          hostnames: z
            .array(z.string())
            .meta({
              description:
                'The hostname patterns to match for redirection. For more information on Split DNS hostname pattern formatting, please consult the Split DNS KB.',
            })
            .exactOptional(),
          nameservers: z
            .object({
              addresses: z
                .array(z.string())
                .meta({
                  description:
                    'The nameserver address(es) to use for redirection. A maximum of one address is supported.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Contains the nameserver information for redirection.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Default profile',
              hostnames: ['*.test1.com', '*.test2.com'],
              nameservers: { addresses: ['12.1.10.1'] },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/split/profiles/:profileId',
    sValidator('param', z.object({ organizationId: z.string(), profileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/firewall/multicastForwarding/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/interfaces/packets/overviews/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(1209600),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/routing/vrfs/settings',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/routing/vrfs/settings',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({
              description: 'Boolean indicating whether VRFs are enabled for the organization.',
            }),
        })
        .meta({ examples: [{ enabled: false }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/events',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(31536000),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/httpsInspection/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/httpsi',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/httpsi/certificates',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          contents: z
            .string()
            .meta({
              description:
                'The private key and certificate used to inspect HTTPS traffic. The certificate must be in .pem format.',
            }),
          serials: z
            .array(z.string())
            .meta({
              description:
                'Serial numbers of the security appliances that will receive the new HTTPS certificate for HTTPS Inspection',
            }),
        })
        .meta({
          examples: [
            {
              contents:
                '---BEGIN PRIVATE KEY---\nhello world\n---END PRIVATE KEY---\n---BEGIN CERTIFICATE---\nhello world\n---END CERTIFICATE---\n',
              serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          allowedRules: z
            .array(
              z.object({
                ruleId: z
                  .string()
                  .meta({
                    description:
                      'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
                  }),
                message: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Sets a list of specific SNORT signatures to allow' }),
        })
        .meta({
          examples: [
            {
              allowedRules: [
                { ruleId: 'meraki:intrusion/snort/GID/01/SID/688', message: 'SQL sa login failed' },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/policies',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        mode: z.enum(['base', 'intrusion']).exactOptional(),
        policyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          policy: z
            .object({
              name: z.string().meta({ description: 'Display name for the policy' }),
              description: z
                .string()
                .nullable()
                .meta({ description: 'Description of the policy' })
                .exactOptional(),
              basePolicy: z
                .object({
                  id: z
                    .string()
                    .meta({
                      description: 'Identifier of the base policy the intrusion rules extend',
                    }),
                })
                .meta({ description: 'Base policy metadata' }),
            })
            .meta({ description: 'Attributes for the intrusion policy' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              policy: {
                name: 'Custom Strict',
                description: 'Custom strict policy',
                basePolicy: { id: 'eb508df4-58a2-59c3-a610-500d9a9e4423' },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/policies/overviews',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        policyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId',
    sValidator('param', z.object({ organizationId: z.string(), policyId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          policy: z
            .object({
              name: z.string().meta({ description: 'Display name for the policy' }).exactOptional(),
              description: z
                .string()
                .nullable()
                .meta({ description: 'Description of the policy' })
                .exactOptional(),
              basePolicy: z
                .object({
                  id: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Identifier for the base policy the intrusion rules extend.',
                    })
                    .exactOptional(),
                })
                .nullable()
                .meta({ description: 'Base policy metadata' })
                .exactOptional(),
            })
            .meta({ description: 'Attributes for the intrusion policy' }),
        })
        .meta({
          examples: [
            {
              policy: {
                name: 'Updated Strict',
                description: 'Updated description',
                basePolicy: { id: 'eb508df4-58a2-59c3-a610-500d9a9e4423' },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId',
    sValidator('param', z.object({ organizationId: z.string(), policyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/overrides/declare',
    sValidator('param', z.object({ organizationId: z.string(), policyId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          mode: z
            .enum(['complete', 'partial'])
            .meta({
              description:
                'Controls how the configuration payload in the request body is applied to the resource. This parameter dictates the declarative mode:\n\n* **`complete`**: The request body represents the entire desired configuration for this resource. Any existing configurations that are not included in the payload will be removed.\n* **`partial` (default)**: The request body contains only the configurations to be created or modified. Existing configurations that are not specified in the payload will be preserved.\n',
            })
            .exactOptional(),
          recursive: z
            .boolean()
            .meta({
              description:
                'Controls how the configuration payload in the request body applies to the rule group hierarchy. When true, the API applies each declared override to the rule group itself and its descendants unless the payload explicitly sets a descendant override. When false (default), the API applies overrides only to the rule groups listed in the payload.\n',
            })
            .exactOptional(),
          items: z
            .array(
              z.object({
                group: z
                  .object({ id: z.string().meta({ description: 'Identifier of the rule group' }) })
                  .meta({ description: 'Rule group reference' }),
                security: z
                  .object({ level: z.int().meta({ description: 'Security level override' }) })
                  .meta({ description: 'Security metadata' }),
              }),
            )
            .meta({ description: 'Desired overrides state' }),
        })
        .meta({
          examples: [
            {
              mode: 'partial',
              recursive: false,
              items: [
                { group: { id: '9c7645bf-1b92-43d9-b4bb-8b4d5af731e1' }, security: { level: 3 } },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/:ruleGroupId/override',
    sValidator(
      'param',
      z.object({ organizationId: z.string(), policyId: z.string(), ruleGroupId: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          override: z
            .object({
              security: z
                .object({ level: z.int().meta({ description: 'Security level override' }) })
                .meta({ description: 'Security metadata' }),
            })
            .meta({
              description: 'Attributes for the override for a rule group in a intrusion policy',
            }),
        })
        .meta({ examples: [{ override: { security: { level: 3 } } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/:ruleGroupId/override',
    sValidator(
      'param',
      z.object({ organizationId: z.string(), policyId: z.string(), ruleGroupId: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          override: z
            .object({
              security: z
                .object({ level: z.int().meta({ description: 'Security level override' }) })
                .meta({ description: 'Security metadata' }),
            })
            .meta({
              description: 'Attributes for the override for a rule group in a intrusion policy',
            }),
        })
        .meta({ examples: [{ override: { security: { level: 3 } } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/overrides/declare',
    sValidator('param', z.object({ organizationId: z.string(), policyId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          mode: z
            .enum(['complete', 'partial'])
            .meta({
              description:
                "Controls how the configuration payload in the request body is applied to the resource. This parameter dictates the declarative mode:\n\n* **`complete`**: The request body represents the entire desired configuration for this resource. Any existing configurations that are not included in the payload will be removed. This effectively performs a full replacement or overwrite of the resource's configuration.\n* **`partial` (default)**: The request body contains only the configurations to be created or modified. Existing configurations that are not specified in the payload will be preserved. This performs a merge or partial update, applying only the changes specified.\n",
            })
            .exactOptional(),
          items: z
            .array(
              z.object({
                rule: z
                  .object({ id: z.string().meta({ description: 'Identifier of the IPS rule' }) })
                  .meta({ description: 'IPS rule reference' }),
                action: z
                  .enum(['alert', 'block', 'disable', 'drop', 'log', 'pass', 'reset'])
                  .meta({ description: 'Override action' }),
              }),
            )
            .meta({ description: 'Desired overrides state' }),
        })
        .meta({
          examples: [
            { mode: 'partial', items: [{ rule: { id: 'ntd-ips-rule-123' }, action: 'disable' }] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/:ruleId/override',
    sValidator(
      'param',
      z.object({ organizationId: z.string(), policyId: z.string(), ruleId: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          override: z
            .object({
              action: z
                .enum(['alert', 'block', 'disable', 'drop', 'log', 'pass', 'reset'])
                .meta({ description: 'Override action' }),
            })
            .meta({ description: 'Override attributes' }),
        })
        .meta({ examples: [{ override: { action: 'disable' } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/:ruleId/override',
    sValidator(
      'param',
      z.object({ organizationId: z.string(), policyId: z.string(), ruleId: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          override: z
            .object({
              action: z
                .enum(['alert', 'block', 'disable', 'drop', 'log', 'pass', 'reset'])
                .meta({ description: 'Override action for the rule' }),
            })
            .meta({ description: 'Rule override to create' }),
        })
        .meta({ examples: [{ override: { action: 'disable' } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        policyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        parentRuleGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overrides',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        policyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overrides/:overrideId',
    sValidator('param', z.object({ organizationId: z.string(), overrideId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overviews',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        policyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        parentRuleGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/rules',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        policyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        parentRuleGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/rules/overrides',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        policyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/rules/overrides/:overrideId',
    sValidator('param', z.object({ organizationId: z.string(), overrideId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/trafficShaping/vpnExclusions/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplink/statuses',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        iccids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/nat/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        interfaces: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/statuses/overview',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/usage/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(1209600),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/siteToSite/ipsec/peers/slas',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/siteToSite/ipsec/peers/slas',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          items: z
            .array(
              z.object({
                name: z.string().meta({ description: 'SLA policy name' }).exactOptional(),
                uri: z.string().meta({ description: 'Endpoint for testing SLA' }).exactOptional(),
              }),
            )
            .meta({ description: 'List of IPsec SLA policies' })
            .exactOptional(),
        })
        .meta({
          examples: [{ items: [{ name: 'sla policy', uri: 'http://checkthisendpoint.com' }] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/stats',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/statuses',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/thirdPartyVPNPeers',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/thirdPartyVPNPeers',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          peers: z
            .array(
              z.object({
                peerId: z
                  .string()
                  .meta({ description: 'The ID of the IPsec peer' })
                  .exactOptional(),
                name: z.string().meta({ description: 'The name of the VPN peer' }),
                publicIp: z
                  .string()
                  .meta({ description: '[optional] The public IP of the VPN peer' })
                  .exactOptional(),
                publicHostname: z
                  .string()
                  .meta({ description: '[optional] The public hostname of the VPN peer' })
                  .exactOptional(),
                privateSubnets: z
                  .array(z.string())
                  .meta({ description: 'The list of the private subnets of the VPN peer' }),
                localId: z
                  .string()
                  .meta({
                    description:
                      '[optional] The local ID is used to identify the MX to the peer. This will apply to all MXs this peer applies to.',
                  })
                  .exactOptional(),
                remoteId: z
                  .string()
                  .meta({
                    description:
                      '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
                  })
                  .exactOptional(),
                ipsecPolicies: z
                  .object({
                    ikeCipherAlgo: z
                      .array(z.enum(['aes128', 'aes192', 'aes256', 'des', 'tripledes']))
                      .meta({
                        description:
                          "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                      })
                      .exactOptional(),
                    ikeAuthAlgo: z
                      .array(z.enum(['md5', 'sha1', 'sha256']))
                      .meta({
                        description:
                          "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                      })
                      .exactOptional(),
                    ikePrfAlgo: z
                      .array(z.enum(['default', 'prfmd5', 'prfsha1', 'prfsha256']))
                      .meta({
                        description:
                          "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                      })
                      .exactOptional(),
                    ikeDiffieHellmanGroup: z
                      .array(z.string())
                      .meta({
                        description:
                          "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                      })
                      .exactOptional(),
                    ikeLifetime: z
                      .int()
                      .meta({ description: 'The lifetime of the Phase 1 SA in seconds.' })
                      .exactOptional(),
                    childCipherAlgo: z
                      .array(z.enum(['aes128', 'aes192', 'aes256', 'des', 'null', 'tripledes']))
                      .meta({
                        description:
                          "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                      })
                      .exactOptional(),
                    childAuthAlgo: z
                      .array(z.enum(['md5', 'sha1', 'sha256']))
                      .meta({
                        description:
                          "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                      })
                      .exactOptional(),
                    childPfsGroup: z
                      .array(z.string())
                      .meta({
                        description:
                          "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                      })
                      .exactOptional(),
                    childLifetime: z
                      .int()
                      .meta({ description: 'The lifetime of the Phase 2 SA in seconds.' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
                  })
                  .exactOptional(),
                ipsecPoliciesPreset: z
                  .enum([
                    'aws (insecure)',
                    'aws_v2',
                    'azure (insecure)',
                    'azure_v2',
                    'default (insecure)',
                    'secure',
                    'umbrella (deprecated)',
                    'umbrella (insecure)',
                    'umbrella_v2',
                    'zscaler (insecure)',
                    'zscaler_v2',
                  ])
                  .meta({
                    description:
                      "One of the following available presets: 'default (insecure)', 'secure', 'aws (insecure)', 'aws_v2', 'azure (insecure)', 'azure_v2', 'umbrella (insecure)', 'umbrella_v2', 'umbrella (deprecated)', 'zscaler (insecure)', 'zscaler_v2'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
                  })
                  .exactOptional(),
                slaPolicy: z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'The ID of the SLA policy' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      '[optional] Information about the SLA policy to be applied to the peer',
                  })
                  .exactOptional(),
                secret: z.string().meta({ description: 'The shared secret with the VPN peer' }),
                ikeVersion: z
                  .enum(['1', '2'])
                  .default('1')
                  .meta({
                    description:
                      "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
                  })
                  .exactOptional(),
                networkTags: z
                  .array(z.string())
                  .meta({
                    description:
                      "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
                  })
                  .exactOptional(),
                network: z
                  .object({
                    ids: z
                      .array(z.string())
                      .meta({ description: '[optional] A list of network IDs.' })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      '[optional] A list of network Names and IDs that will connect with this peer. Supported only for MX 19.1 and above.',
                  })
                  .exactOptional(),
                isRouteBased: z
                  .boolean()
                  .meta({
                    description:
                      '[optional] If true, the VPN peer is route-based. If not included, the default is false. Supported only for MX 19.1 and above.',
                  })
                  .exactOptional(),
                ebgpNeighbor: z
                  .object({
                    neighborIp: z
                      .string()
                      .meta({ description: 'IPv4/IPv6 address of the neighbor' })
                      .exactOptional(),
                    ipVersion: z
                      .union([z.literal(4), z.literal(6)])
                      .meta({ description: 'The IP version of the neighbor' })
                      .exactOptional(),
                    remoteAsNumber: z
                      .int()
                      .meta({
                        description:
                          'Remote ASN of the neighbor. The remote ASN must be an integer between 1 and 4294967295.',
                      })
                      .exactOptional(),
                    ebgpHoldTimer: z
                      .int()
                      .meta({
                        description:
                          'The eBGP hold timer in seconds for each neighbor. The eBGP hold timer must be an integer between 12 and 240.',
                      })
                      .exactOptional(),
                    ebgpMultihop: z
                      .int()
                      .meta({
                        description:
                          'Configure this if the neighbor is not adjacent. The eBGP multi-hop must be an integer between 1 and 255.',
                      })
                      .exactOptional(),
                    sourceIp: z
                      .string()
                      .meta({ description: 'Source IP of eBGP neighbor' })
                      .exactOptional(),
                    vrf: z
                      .object({
                        id: z
                          .string()
                          .meta({
                            description:
                              'VRF ID for the Catalyst BGP neighbor. Use 0 for the default VRF.',
                          }),
                        name: z
                          .string()
                          .meta({ description: 'VRF name for the Catalyst BGP neighbor.' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'The VRF associated with the BGP neighbor. Required for Catalyst BGP peers, including an explicit default VRF (id 0); optional for existing MX peers, which use the default VRF when omitted.',
                      })
                      .exactOptional(),
                    pathPrepend: z
                      .array(z.int())
                      .meta({
                        description:
                          'Prepends the AS_PATH BGP Attribute associated with routes received from the remote peer. Configurable value of ASNs to prepend. Length of the array may not exceed 10, and each ASN in the array must be an integer between 1 and 4294967295. AS_PATH is 4th in the decision tree when identical routes from multiple peers exist.',
                      })
                      .exactOptional(),
                    multiExitDiscriminator: z
                      .int()
                      .meta({
                        description:
                          'Configures the local metric associated with routes received from the remote peer. Routes from peers with lower metrics are will be preferred. Must be an integer between 0 and 4294967295. MED is 6th in the decision tree when identical routes from multiple peers exist.',
                      })
                      .exactOptional(),
                    weight: z
                      .int()
                      .meta({
                        description:
                          'Configures the local metric associated with routes received from the remote peer. Routes from peers with lower metrics are will be preferred. Must be an integer between 0 and 4294967295. MED is 6th in the decision tree when identical routes from multiple peers exist.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      '[optional] The BGP neighbor configuration for the VPN peer. Supported only for MX 19.1 and above.',
                  })
                  .exactOptional(),
                ecmpUplinkConfigs: z
                  .array(
                    z.object({
                      id: z
                        .string()
                        .meta({ description: 'ID of the ECMP uplink configuration' })
                        .exactOptional(),
                      wan: z
                        .enum(['WAN 1', 'WAN 2', 'WAN 3', 'WAN 4'])
                        .meta({
                          description: 'The WAN uplink associated with this ECMP configuration.',
                        })
                        .exactOptional(),
                      privateSubnets: z
                        .array(z.string())
                        .meta({ description: 'The list of the private subnets of the VPN peer' })
                        .exactOptional(),
                      ebgpNeighbor: z
                        .object({
                          neighborIp: z
                            .string()
                            .meta({ description: 'IPv4/IPv6 address of the neighbor' })
                            .exactOptional(),
                          sourceIp: z
                            .string()
                            .meta({ description: 'Source IP of eBGP neighbor' })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            '[optional] The BGP neighbor configuration for the VPN peer. Supported only for MX 19.1 and above.',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      '[optional] The ECMP per-uplink BGP-over-IPsec configuration for the VPN peer.',
                  })
                  .exactOptional(),
                priorityInGroup: z
                  .int()
                  .meta({
                    description:
                      '[optional] Represents the order of peer inside a group. If you submit a request with the numbers [1, 9, 999], these numbers will be automatically adjusted to a sequential order starting from 1. So, they will be changed to [1, 2, 3] to reflect their positions in the sequence.',
                  })
                  .exactOptional(),
                group: z
                  .object({
                    number: z
                      .int()
                      .meta({
                        description:
                          '[optional] Represents the ordering of primary and backup tunnels group. primary and backup tunnels are grouped by this number. If you submit a request with the numbers [1, 9, 999], these numbers will be automatically adjusted to a sequential order starting from 1. So, they will be changed to [1, 2, 3] to reflect their positions in the sequence.',
                      })
                      .exactOptional(),
                    failover: z
                      .object({
                        directToInternet: z
                          .boolean()
                          .meta({
                            description:
                              '[optional] When both primary and backup tunnels are down, direct traffic to the internet. Traffic will be routed via the WAN',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          '[optional] Contains the failover configuration for the group.',
                      })
                      .exactOptional(),
                    activeActiveTunnel: z
                      .boolean()
                      .meta({
                        description: '[optional] Both primary and backup tunnels are active.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      '[optional] Contains the mapping between primary tunnel and backup tunnels.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'The list of VPN peers' }),
        })
        .meta({
          examples: [
            {
              peers: [
                {
                  peerId: '1234',
                  name: 'Peer Name',
                  publicIp: '123.123.123.1',
                  publicHostname: 'example.com',
                  privateSubnets: ['192.168.1.0/24', '192.168.128.0/24'],
                  localId: 'myMXId@meraki.com',
                  remoteId: 'miles@meraki.com',
                  ipsecPolicies: {
                    ikeCipherAlgo: ['tripledes'],
                    ikeAuthAlgo: ['sha1'],
                    ikePrfAlgo: ['prfsha1'],
                    ikeDiffieHellmanGroup: ['group2'],
                    ikeLifetime: 28800,
                    childCipherAlgo: ['aes128'],
                    childAuthAlgo: ['sha1'],
                    childPfsGroup: ['disabled'],
                    childLifetime: 28800,
                  },
                  ipsecPoliciesPreset: 'default (insecure)',
                  slaPolicy: { id: '1234' },
                  secret: 'Sample Password',
                  ikeVersion: '2',
                  networkTags: ['none'],
                  network: { ids: ['N_1', 'L_2', 'N_3'] },
                  isRouteBased: true,
                  ebgpNeighbor: {
                    neighborIp: '10.10.10.22',
                    ipVersion: 4,
                    remoteAsNumber: 64343,
                    ebgpHoldTimer: 180,
                    ebgpMultihop: 2,
                    sourceIp: '10.10.10.22',
                    vrf: { id: '12345', name: 'VRF Blue' },
                    pathPrepend: [1, 2],
                    multiExitDiscriminator: 1,
                    weight: 10,
                  },
                  ecmpUplinkConfigs: [
                    {
                      id: '7890',
                      wan: 'WAN 1',
                      privateSubnets: ['169.254.10.0/30'],
                      ebgpNeighbor: { neighborIp: '169.254.10.2', sourceIp: '169.254.10.1' },
                    },
                  ],
                  priorityInGroup: 1,
                  group: {
                    number: 1,
                    failover: { directToInternet: true },
                    activeActiveTunnel: true,
                  },
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/vpnFirewallRules',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/vpnFirewallRules',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rules: z
            .array(
              z.object({
                comment: z
                  .string()
                  .meta({ description: 'Description of the rule (optional)' })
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
                srcPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                srcCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
                  }),
                destPort: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  })
                  .exactOptional(),
                destCidr: z
                  .string()
                  .meta({
                    description:
                      "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
                  }),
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
                  policy: 'allow',
                  protocol: 'tcp',
                  srcPort: 'Any',
                  srcCidr: 'Any',
                  destPort: '443',
                  destCidr: '192.168.1.0/24',
                  syslogEnabled: false,
                },
              ],
              syslogDefaultRule: false,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
        networkId: z.string().exactOptional(),
        severity: z.string().exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
        tsStart: z.iso.datetime({ offset: true }).exactOptional(),
        tsEnd: z.iso.datetime({ offset: true }).exactOptional(),
        category: z
          .enum([
            'configuration',
            'connectivity',
            'device_health',
            'experience_metrics',
            'insights',
          ])
          .exactOptional(),
        sortBy: z
          .enum(['category', 'dismissedAt', 'resolvedAt', 'severity', 'startedAt'])
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'Campus Gateway',
                'Catalyst AP',
                'Catalyst Controller',
                'Catalyst Switch',
                'MCG',
                'MG',
                'MR',
                'MS',
                'MT',
                'MV',
                'MX',
                'VMX',
                'WLC',
                'Z',
              ]),
            ),
          )
          .exactOptional(),
        deviceTags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        active: z.stringbool().exactOptional(),
        dismissed: z.stringbool().exactOptional(),
        resolved: z.stringbool().exactOptional(),
        suppressAlertsForOfflineNodes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/dismiss',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          alertIds: z
            .array(z.string())
            .meta({
              description:
                'Array of alert IDs in this organization to dismiss. Missing or inaccessible alert IDs return 404.',
            }),
        })
        .meta({ examples: [{ alertIds: ['1234', '4567'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkId: z.string().exactOptional(),
        severity: z.string().exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
        tsStart: z.iso.datetime({ offset: true }).exactOptional(),
        tsEnd: z.iso.datetime({ offset: true }).exactOptional(),
        category: z
          .enum([
            'configuration',
            'connectivity',
            'device_health',
            'experience_metrics',
            'insights',
          ])
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'Campus Gateway',
                'Catalyst AP',
                'Catalyst Controller',
                'Catalyst Switch',
                'MCG',
                'MG',
                'MR',
                'MS',
                'MT',
                'MV',
                'MX',
                'VMX',
                'WLC',
                'Z',
              ]),
            ),
          )
          .exactOptional(),
        deviceTags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        active: z.stringbool().exactOptional(),
        dismissed: z.stringbool().exactOptional(),
        resolved: z.stringbool().exactOptional(),
        suppressAlertsForOfflineNodes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
        networkId: z.string().exactOptional(),
        severity: z.string().exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
        tsStart: z.iso.datetime({ offset: true }).exactOptional(),
        tsEnd: z.iso.datetime({ offset: true }).exactOptional(),
        category: z
          .enum([
            'configuration',
            'connectivity',
            'device_health',
            'experience_metrics',
            'insights',
          ])
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'Campus Gateway',
                'Catalyst AP',
                'Catalyst Controller',
                'Catalyst Switch',
                'MCG',
                'MG',
                'MR',
                'MS',
                'MT',
                'MV',
                'MX',
                'VMX',
                'WLC',
                'Z',
              ]),
            ),
          )
          .exactOptional(),
        deviceTags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        active: z.stringbool().exactOptional(),
        dismissed: z.stringbool().exactOptional(),
        resolved: z.stringbool().exactOptional(),
        suppressAlertsForOfflineNodes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/byType',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
        networkId: z.string().exactOptional(),
        severity: z.string().exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
        tsStart: z.iso.datetime({ offset: true }).exactOptional(),
        tsEnd: z.iso.datetime({ offset: true }).exactOptional(),
        category: z
          .enum([
            'configuration',
            'connectivity',
            'device_health',
            'experience_metrics',
            'insights',
          ])
          .exactOptional(),
        sortBy: z
          .enum(['count', 'lastAlertedAt', 'networkCount', 'severity', 'startedAt'])
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'Campus Gateway',
                'Catalyst AP',
                'Catalyst Controller',
                'Catalyst Switch',
                'MCG',
                'MG',
                'MR',
                'MS',
                'MT',
                'MV',
                'MX',
                'VMX',
                'WLC',
                'Z',
              ]),
            ),
          )
          .exactOptional(),
        deviceTags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        active: z.stringbool().exactOptional(),
        dismissed: z.stringbool().exactOptional(),
        resolved: z.stringbool().exactOptional(),
        includeDeviceTags: z.stringbool().exactOptional(),
        includeNetworks: z.stringbool().exactOptional(),
        suppressAlertsForOfflineNodes: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/historical',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        segmentDuration: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        networkId: z.string().exactOptional(),
        severity: z.string().exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
        tsStart: z.iso.datetime({ offset: true }),
        tsEnd: z.iso.datetime({ offset: true }).exactOptional(),
        category: z
          .enum([
            'configuration',
            'connectivity',
            'device_health',
            'experience_metrics',
            'insights',
          ])
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'Campus Gateway',
                'Catalyst AP',
                'Catalyst Controller',
                'Catalyst Switch',
                'MCG',
                'MG',
                'MR',
                'MS',
                'MT',
                'MV',
                'MX',
                'VMX',
                'WLC',
                'Z',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/profiles',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/profiles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the alert profile' }),
          networkIds: z
            .array(z.string())
            .meta({ description: 'Networks associated with this alert profile' }),
          alertTypes: z
            .array(z.string())
            .meta({ description: 'Alert types associated with this alert profile' }),
          alertScheduleId: z
            .string()
            .nullable()
            .meta({ description: 'ID of the alert schedule associated with this profile' })
            .exactOptional(),
          configuration: z
            .object({
              enabled: z.boolean().meta({ description: 'Whether the alerts are enabled' }),
              maintenance: z
                .object({
                  silencing: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether silencing is enabled in maintenance mode' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Silencing configuration for maintenance' })
                    .exactOptional(),
                })
                .meta({ description: 'Maintenance configuration for this profile' })
                .exactOptional(),
              alertDestinations: z
                .object({
                  email: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not the email channel is enabled for this alert type',
                        }),
                      recipients: z
                        .array(z.string())
                        .meta({
                          description: 'List of email addresses to receive the notifications',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Email channel configuration' }),
                  sms: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not the sms channel is enabled for this alert type',
                        }),
                      recipients: z
                        .array(z.string())
                        .meta({
                          description:
                            'List of sms recipient phone numbers to receive the notifications',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'SMS channel configuration' })
                    .exactOptional(),
                  webhook: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not the webhook channel is enabled for this alert type',
                        }),
                      recipients: z
                        .array(z.string())
                        .meta({ description: 'List of webhook recipient ids' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Webhook channel configuration' }),
                })
                .meta({
                  description: 'List of alert channels and destinations for the alert type',
                }),
            })
            .meta({ description: 'Alert configuration for this profile' }),
        })
        .meta({
          examples: [
            {
              name: 'alert_profile_1',
              networkIds: ['N_123657123', 'N_9876143'],
              alertTypes: ['unreachable', 'vlan_mismatch'],
              alertScheduleId: '9876543210',
              configuration: {
                enabled: true,
                maintenance: { silencing: { enabled: true } },
                alertDestinations: {
                  email: { enabled: true, recipients: ['miles@meraki.net'] },
                  sms: { enabled: true, recipients: ['+1 (999) 999-1111'] },
                  webhook: { enabled: true, recipients: ['aHR0cHM6Ly9nb29nbGUuY29tL2Zha2U='] },
                },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/assurance/alerts/profiles/:profileId',
    sValidator('param', z.object({ organizationId: z.string(), profileId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the alert profile' }),
          networkIds: z
            .array(z.string())
            .meta({ description: 'Networks associated with this alert profile' }),
          alertTypes: z
            .array(z.string())
            .meta({ description: 'Alert types associated with this alert profile' }),
          alertScheduleId: z
            .string()
            .nullable()
            .meta({ description: 'ID of the alert schedule associated with this profile' })
            .exactOptional(),
          configuration: z
            .object({
              enabled: z.boolean().meta({ description: 'Whether the alerts are enabled' }),
              maintenance: z
                .object({
                  silencing: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether silencing is enabled in maintenance mode' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Silencing configuration for maintenance' })
                    .exactOptional(),
                })
                .meta({ description: 'Maintenance configuration for this profile' })
                .exactOptional(),
              alertDestinations: z
                .object({
                  email: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not the email channel is enabled for this alert type',
                        }),
                      recipients: z
                        .array(z.string())
                        .meta({
                          description: 'List of email addresses to receive the notifications',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Email channel configuration' }),
                  sms: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not the sms channel is enabled for this alert type',
                        }),
                      recipients: z
                        .array(z.string())
                        .meta({
                          description:
                            'List of sms recipient phone numbers to receive the notifications',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'SMS channel configuration' })
                    .exactOptional(),
                  webhook: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description:
                            'Whether or not the webhook channel is enabled for this alert type',
                        }),
                      recipients: z
                        .array(z.string())
                        .meta({ description: 'List of webhook recipient ids' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Webhook channel configuration' }),
                })
                .meta({
                  description: 'List of alert channels and destinations for the alert type',
                }),
            })
            .meta({ description: 'Alert configuration for this profile' }),
        })
        .meta({
          examples: [
            {
              name: 'alert_profile_1',
              networkIds: ['N_123657123', 'N_9876143'],
              alertTypes: ['unreachable', 'vlan_mismatch'],
              alertScheduleId: '9876543210',
              configuration: {
                enabled: true,
                maintenance: { silencing: { enabled: true } },
                alertDestinations: {
                  email: { enabled: true, recipients: ['miles@meraki.net'] },
                  sms: { enabled: true, recipients: ['+1 (999) 999-1111'] },
                  webhook: { enabled: true, recipients: ['aHR0cHM6Ly9nb29nbGUuY29tL2Zha2U='] },
                },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/assurance/alerts/profiles/:profileId',
    sValidator('param', z.object({ organizationId: z.string(), profileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/restore',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          alertIds: z
            .array(z.string())
            .meta({
              description:
                'Array of alert IDs in this organization to restore. Missing or inaccessible alert IDs return 404.',
            }),
        })
        .meta({ examples: [{ alertIds: ['1234', '4567'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/taxonomy/categories',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/taxonomy/types',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/impactedDevice/wireless/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(7200).max(1209600),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/wireless/experience/successfulConnections/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(100),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(100),
          )
          .exactOptional(),
        ssidNumbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.union([
                    z.literal(0),
                    z.literal(1),
                    z.literal(2),
                    z.literal(3),
                    z.literal(4),
                    z.literal(5),
                    z.literal(6),
                    z.literal(7),
                    z.literal(8),
                    z.literal(9),
                    z.literal(10),
                    z.literal(11),
                    z.literal(12),
                    z.literal(13),
                    z.literal(14),
                  ]),
                ),
              )
              .max(100),
          )
          .exactOptional(),
        bands: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['2.4', '5', '6'])).max(3),
          )
          .exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(900).max(1209600),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/brandingPolicies',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/brandingPolicies',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the Dashboard branding policy.' }),
          enabled: z
            .boolean()
            .meta({ description: 'Boolean indicating whether this policy is enabled.' })
            .exactOptional(),
          appearance: z
            .object({
              dashboardMenuTheme: z
                .enum(['dark', 'light'])
                .meta({ description: 'Dashboard menu theme.' })
                .exactOptional(),
            })
            .meta({ description: 'Dashboard appearance settings.' })
            .exactOptional(),
          adminSettings: z
            .object({
              appliesTo: z
                .enum([
                  'All SAML admins',
                  'All admins',
                  'All admins of networks tagged...',
                  'All admins of networks...',
                  'All enterprise admins',
                  'All network admins',
                  'All organization admins',
                  'Specific admins...',
                ])
                .meta({
                  description:
                    "Which kinds of admins this policy applies to. Can be one of 'All organization admins', 'All enterprise admins', 'All network admins', 'All admins of networks...', 'All admins of networks tagged...', 'Specific admins...', 'All admins' or 'All SAML admins'.",
                })
                .exactOptional(),
              values: z
                .array(z.string())
                .meta({
                  description:
                    "      If 'appliesTo' is set to one of 'Specific admins...', 'All admins of networks...' or 'All admins of networks tagged...', then you must specify this 'values' property to provide the set of\n      entities to apply the branding policy to. For 'Specific admins...', specify an array of admin IDs. For 'All admins of\n      networks...', specify an array of network IDs and/or configuration template IDs. For 'All admins of networks tagged...',\n      specify an array of tag names.\n",
                })
                .exactOptional(),
            })
            .meta({
              description: 'Settings for describing which kinds of admins this policy applies to.',
            })
            .exactOptional(),
          helpSettings: z
            .object({
              helpTab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The Help tab, under which all support information resides. If this tab is hidden, no other 'Help' branding\n      customizations will be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              getHelpSubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> Get Help' subtab on which Cisco Meraki KB, Product Manuals, and Support/Case Information are displayed. Note\n      that if this subtab is hidden, branding customizations for the KB on 'Get help', Cisco Meraki product documentation,\n      and support contact info will not be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              communitySubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> Community' subtab which provides a link to Meraki Community. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              casesSubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> Cases' Dashboard subtab on which Cisco Meraki support cases for this organization can be managed. Can be one\n      of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              dataProtectionRequestsSubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> Data protection requests' Dashboard subtab on which requests to delete, restrict, or export end-user data can\n      be audited. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              getHelpSubtabKnowledgeBaseSearch: z
                .string()
                .meta({
                  description:
                    "      The KB search box which appears on the Help page. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                })
                .exactOptional(),
              universalSearchKnowledgeBaseSearch: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The universal search box always visible on Dashboard will, by default, present results from the Meraki KB. This configures\n      whether these Meraki KB results should be returned. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              ciscoMerakiProductDocumentation: z
                .string()
                .meta({
                  description:
                    "      The 'Product Manuals' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                })
                .exactOptional(),
              supportContactInfo: z
                .string()
                .meta({
                  description:
                    "      The 'Contact Meraki Support' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                })
                .exactOptional(),
              newFeaturesSubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> New features' subtab where new Dashboard features are detailed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              firewallInfoSubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> Firewall info' subtab where necessary upstream firewall rules for communication to the Cisco Meraki cloud are\n      listed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              apiDocsSubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> API docs' subtab where a detailed description of the Dashboard API is listed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              hardwareReplacementsSubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> Replacement info' subtab where important information regarding device replacements is detailed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              smForums: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'SM Forums' subtab which links to community-based support for Cisco Meraki Systems Manager. Only configurable for\n      organizations that contain Systems Manager networks. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              helpWidget: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help Widget' is a support widget which provides access to live chat, documentation links, Sales contact info,\n      and other contact avenues to reach Meraki Support. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "      Settings for describing the modifications to various Help page features. Each property in this object accepts one of\n      'default or inherit' (do not modify functionality), 'hide' (remove the section from Dashboard), or 'show' (always show\n      the section on Dashboard). Some properties in this object also accept custom HTML used to replace the section on\n      Dashboard; see the documentation for each property to see the allowed values.\n Each property defaults to 'default or inherit' when not provided.",
            })
            .exactOptional(),
          customLogo: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Whether or not there is a custom logo enabled.' })
                .exactOptional(),
              image: z
                .object({
                  contents: z
                    .string()
                    .meta({
                      description: 'The file contents (a base 64 encoded string) of your new logo.',
                    })
                    .exactOptional(),
                  format: z
                    .enum(['gif', 'jpg', 'png'])
                    .meta({
                      description:
                        "The format of the encoded contents.  Supported formats are 'png', 'gif', and jpg'.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Properties for setting the image.' })
                .exactOptional(),
            })
            .meta({
              description: 'Properties describing the custom logo attached to the branding policy.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My Branding Policy',
              enabled: true,
              appearance: { dashboardMenuTheme: 'light' },
              adminSettings: {
                appliesTo: 'All admins of networks...',
                values: ['N_1234', 'L_5678'],
              },
              helpSettings: {
                helpTab: 'show',
                getHelpSubtab: 'default or inherit',
                communitySubtab: 'show',
                casesSubtab: 'hide',
                dataProtectionRequestsSubtab: 'default or inherit',
                getHelpSubtabKnowledgeBaseSearch: '<h1>Some custom HTML content</h1>',
                universalSearchKnowledgeBaseSearch: 'hide',
                ciscoMerakiProductDocumentation: 'show',
                supportContactInfo: 'show',
                newFeaturesSubtab: 'show',
                firewallInfoSubtab: 'hide',
                apiDocsSubtab: 'default or inherit',
                hardwareReplacementsSubtab: 'hide',
                smForums: 'hide',
                helpWidget: 'hide',
              },
              customLogo: {
                enabled: true,
                image: { contents: 'Hyperg26C8F4h8CvcoUqpA==', format: 'jpg' },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/brandingPolicies/priorities',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/brandingPolicies/priorities',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          brandingPolicyIds: z
            .array(z.string())
            .meta({
              description:
                '      An ordered list of branding policy IDs that determines the priority order of how to apply the policies\n',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ brandingPolicyIds: ['123', '456', '789'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    sValidator('param', z.object({ organizationId: z.string(), brandingPolicyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    sValidator('param', z.object({ organizationId: z.string(), brandingPolicyId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the Dashboard branding policy.' }),
          enabled: z
            .boolean()
            .meta({ description: 'Boolean indicating whether this policy is enabled.' })
            .exactOptional(),
          appearance: z
            .object({
              dashboardMenuTheme: z
                .enum(['dark', 'light'])
                .meta({ description: 'Dashboard menu theme.' })
                .exactOptional(),
            })
            .meta({ description: 'Dashboard appearance settings.' })
            .exactOptional(),
          adminSettings: z
            .object({
              appliesTo: z
                .enum([
                  'All SAML admins',
                  'All admins',
                  'All admins of networks tagged...',
                  'All admins of networks...',
                  'All enterprise admins',
                  'All network admins',
                  'All organization admins',
                  'Specific admins...',
                ])
                .meta({
                  description:
                    "Which kinds of admins this policy applies to. Can be one of 'All organization admins', 'All enterprise admins', 'All network admins', 'All admins of networks...', 'All admins of networks tagged...', 'Specific admins...', 'All admins' or 'All SAML admins'.",
                })
                .exactOptional(),
              values: z
                .array(z.string())
                .meta({
                  description:
                    "      If 'appliesTo' is set to one of 'Specific admins...', 'All admins of networks...' or 'All admins of networks tagged...', then you must specify this 'values' property to provide the set of\n      entities to apply the branding policy to. For 'Specific admins...', specify an array of admin IDs. For 'All admins of\n      networks...', specify an array of network IDs and/or configuration template IDs. For 'All admins of networks tagged...',\n      specify an array of tag names.\n",
                })
                .exactOptional(),
            })
            .meta({
              description: 'Settings for describing which kinds of admins this policy applies to.',
            })
            .exactOptional(),
          helpSettings: z
            .object({
              helpTab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The Help tab, under which all support information resides. If this tab is hidden, no other 'Help' branding\n      customizations will be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              getHelpSubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> Get Help' subtab on which Cisco Meraki KB, Product Manuals, and Support/Case Information are displayed. Note\n      that if this subtab is hidden, branding customizations for the KB on 'Get help', Cisco Meraki product documentation,\n      and support contact info will not be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              communitySubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> Community' subtab which provides a link to Meraki Community. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              casesSubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> Cases' Dashboard subtab on which Cisco Meraki support cases for this organization can be managed. Can be one\n      of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              dataProtectionRequestsSubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> Data protection requests' Dashboard subtab on which requests to delete, restrict, or export end-user data can\n      be audited. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              getHelpSubtabKnowledgeBaseSearch: z
                .string()
                .meta({
                  description:
                    "      The KB search box which appears on the Help page. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                })
                .exactOptional(),
              universalSearchKnowledgeBaseSearch: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The universal search box always visible on Dashboard will, by default, present results from the Meraki KB. This configures\n      whether these Meraki KB results should be returned. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              ciscoMerakiProductDocumentation: z
                .string()
                .meta({
                  description:
                    "      The 'Product Manuals' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                })
                .exactOptional(),
              supportContactInfo: z
                .string()
                .meta({
                  description:
                    "      The 'Contact Meraki Support' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                })
                .exactOptional(),
              newFeaturesSubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> New features' subtab where new Dashboard features are detailed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              firewallInfoSubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> Firewall info' subtab where necessary upstream firewall rules for communication to the Cisco Meraki cloud are\n      listed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              apiDocsSubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> API docs' subtab where a detailed description of the Dashboard API is listed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              hardwareReplacementsSubtab: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help -> Replacement info' subtab where important information regarding device replacements is detailed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              smForums: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'SM Forums' subtab which links to community-based support for Cisco Meraki Systems Manager. Only configurable for\n      organizations that contain Systems Manager networks. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
              helpWidget: z
                .enum(['default or inherit', 'hide', 'show'])
                .meta({
                  description:
                    "      The 'Help Widget' is a support widget which provides access to live chat, documentation links, Sales contact info,\n      and other contact avenues to reach Meraki Support. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                })
                .exactOptional(),
            })
            .meta({
              description:
                "      Settings for describing the modifications to various Help page features. Each property in this object accepts one of\n      'default or inherit' (do not modify functionality), 'hide' (remove the section from Dashboard), or 'show' (always show\n      the section on Dashboard). Some properties in this object also accept custom HTML used to replace the section on\n      Dashboard; see the documentation for each property to see the allowed values.\n",
            })
            .exactOptional(),
          customLogo: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Whether or not there is a custom logo enabled.' })
                .exactOptional(),
              image: z
                .object({
                  contents: z
                    .string()
                    .meta({
                      description: 'The file contents (a base 64 encoded string) of your new logo.',
                    })
                    .exactOptional(),
                  format: z
                    .enum(['gif', 'jpg', 'png'])
                    .meta({
                      description:
                        "The format of the encoded contents.  Supported formats are 'png', 'gif', and jpg'.",
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Properties for setting the image.' })
                .exactOptional(),
            })
            .meta({
              description: 'Properties describing the custom logo attached to the branding policy.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My Branding Policy',
              enabled: true,
              appearance: { dashboardMenuTheme: 'light' },
              adminSettings: {
                appliesTo: 'All admins of networks...',
                values: ['N_1234', 'L_5678'],
              },
              helpSettings: {
                helpTab: 'show',
                getHelpSubtab: 'default or inherit',
                communitySubtab: 'show',
                casesSubtab: 'hide',
                dataProtectionRequestsSubtab: 'default or inherit',
                getHelpSubtabKnowledgeBaseSearch: '<h1>Some custom HTML content</h1>',
                universalSearchKnowledgeBaseSearch: 'hide',
                ciscoMerakiProductDocumentation: 'show',
                supportContactInfo: 'show',
                newFeaturesSubtab: 'show',
                firewallInfoSubtab: 'hide',
                apiDocsSubtab: 'default or inherit',
                hardwareReplacementsSubtab: 'hide',
                smForums: 'hide',
                helpWidget: 'hide',
              },
              customLogo: {
                enabled: true,
                image: { contents: 'Hyperg26C8F4h8CvcoUqpA==', format: 'jpg' },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    sValidator('param', z.object({ organizationId: z.string(), brandingPolicyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/boundaries/areas/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/boundaries/lines/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/customAnalytics/artifacts',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/camera/customAnalytics/artifacts',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Unique name of the artifact' }).exactOptional(),
        })
        .meta({ examples: [{ name: 'example' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/customAnalytics/artifacts/:artifactId',
    sValidator('param', z.object({ organizationId: z.string(), artifactId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/camera/customAnalytics/artifacts/:artifactId',
    sValidator('param', z.object({ organizationId: z.string(), artifactId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/detections/history/byBoundary/byInterval',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        boundaryIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        ranges: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              startTime: z.string().meta({ description: 'The range start time' }),
              endTime: z.string().meta({ description: 'The range end time' }),
              interval: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ description: 'The range interval in seconds' }),
            }),
          ),
        ),
        duration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        boundaryTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['person', 'vehicle'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/onboarding/statuses',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/camera/onboarding/statuses',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          serial: z.string().meta({ description: 'Serial of camera' }).exactOptional(),
          wirelessCredentialsSent: z
            .boolean()
            .meta({ description: 'Note whether credentials were sent successfully' })
            .exactOptional(),
        })
        .meta({ examples: [{ serial: 'Q234-ABCD-5678', wirelessCredentialsSent: true }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/permissions',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/permissions/:permissionScopeId',
    sValidator('param', z.object({ organizationId: z.string(), permissionScopeId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/roles',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/camera/roles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description: 'The name of the new role. Must be unique. This parameter is required.',
            }),
          appliedOnDevices: z
            .array(
              z.object({
                tag: z.string().meta({ description: 'Device tag.' }).exactOptional(),
                id: z.string().meta({ description: 'Device id.' }).exactOptional(),
                inNetworksWithTag: z
                  .string()
                  .meta({ description: 'Network tag scope' })
                  .exactOptional(),
                inNetworksWithId: z
                  .string()
                  .meta({ description: 'Network ID scope. Legacy numeric IDs are also accepted.' })
                  .exactOptional(),
                permissionScopeId: z.string().meta({ description: 'Permission scope id' }),
              }),
            )
            .meta({ description: 'Device tag on which this specified permission is applied.' })
            .exactOptional(),
          appliedOnNetworks: z
            .array(
              z.object({
                tag: z.string().meta({ description: 'Network tag' }).exactOptional(),
                id: z
                  .string()
                  .meta({ description: 'Network ID. Legacy numeric IDs are also accepted.' })
                  .exactOptional(),
                permissionScopeId: z.string().meta({ description: 'Permission scope id' }),
              }),
            )
            .meta({ description: 'Network tag on which this specified permission is applied.' })
            .exactOptional(),
          appliedOrgWide: z
            .array(
              z.object({
                permissionScopeId: z.string().meta({ description: 'Permission scope id' }),
              }),
            )
            .meta({ description: 'Permissions to be applied org wide.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Security_Guard',
              appliedOnDevices: [
                {
                  tag: 'reception-desk',
                  id: '',
                  inNetworksWithId: 'L_2568',
                  permissionScopeId: '1',
                },
              ],
              appliedOnNetworks: [
                { tag: 'building-a', id: '', permissionScopeId: '2' },
                { tag: '', id: 'N_2568', permissionScopeId: '2' },
              ],
              appliedOrgWide: [{ tag: 'building-a', id: '', permissionScopeId: '2' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/roles/:roleId',
    sValidator('param', z.object({ organizationId: z.string(), roleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/camera/roles/:roleId',
    sValidator('param', z.object({ organizationId: z.string(), roleId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the new role. Must be unique.' })
            .exactOptional(),
          appliedOnDevices: z
            .array(
              z.object({
                tag: z.string().meta({ description: 'Device tag.' }).exactOptional(),
                id: z.string().meta({ description: 'Device id.' }).exactOptional(),
                inNetworksWithTag: z
                  .string()
                  .meta({ description: 'Network tag scope' })
                  .exactOptional(),
                inNetworksWithId: z
                  .string()
                  .meta({ description: 'Network ID scope. Legacy numeric IDs are also accepted.' })
                  .exactOptional(),
                permissionScopeId: z.string().meta({ description: 'Permission scope id' }),
              }),
            )
            .meta({ description: 'Device tag on which this specified permission is applied.' })
            .exactOptional(),
          appliedOnNetworks: z
            .array(
              z.object({
                tag: z.string().meta({ description: 'Network tag' }).exactOptional(),
                id: z
                  .string()
                  .meta({ description: 'Network ID. Legacy numeric IDs are also accepted.' })
                  .exactOptional(),
                permissionScopeId: z.string().meta({ description: 'Permission scope id' }),
              }),
            )
            .meta({ description: 'Network tag on which this specified permission is applied.' })
            .exactOptional(),
          appliedOrgWide: z
            .array(
              z.object({
                permissionScopeId: z.string().meta({ description: 'Permission scope id' }),
              }),
            )
            .meta({ description: 'Permissions to be applied org wide.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Security_Guard',
              appliedOnDevices: [
                {
                  tag: 'reception-desk',
                  id: '',
                  inNetworksWithId: 'L_2568',
                  permissionScopeId: '1',
                },
              ],
              appliedOnNetworks: [
                { tag: 'building-a', id: '', permissionScopeId: '2' },
                { tag: '', id: 'N_2568', permissionScopeId: '2' },
              ],
              appliedOrgWide: [{ tag: 'building-a', id: '', permissionScopeId: '2' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/camera/roles/:roleId',
    sValidator('param', z.object({ organizationId: z.string(), roleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clients/usage/byNetwork/byCluster',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(3600).max(604800),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        clusterIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        usageUnits: z.enum(['GB', 'KB', 'MB', 'TB']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/failover/targets',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        clusterIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/failover/targets/byCluster',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        clusterIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/networks/overviews',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        clusterIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        siteIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tunnelingSources: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['configured', 'roaming'])),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sortBy: z
          .enum(['clients', 'clusterId', 'connections', 'name', 'networkId', 'siteName', 'ssids'])
          .exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/campusGateway/clusters/provision',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          clusterId: z.string().meta({ description: 'ID of the cluster to be provisioned' }),
          network: z
            .object({ id: z.string().meta({ description: 'ID of the network to be provisioned' }) })
            .meta({ description: 'Network to be provisioned' }),
          name: z.string().meta({ description: 'Name of the new cluster' }),
          uplinks: z
            .array(
              z.object({
                interface: z
                  .string()
                  .meta({ description: 'Interface identifier, should be set to man1' }),
                vlan: z.int().meta({ description: 'VLAN ID of the interface' }),
                addresses: z
                  .array(
                    z.object({
                      assignmentMode: z
                        .enum(['dynamic', 'static'])
                        .meta({ description: 'Assignment mode of the interface' }),
                      protocol: z
                        .literal('ipv4')
                        .meta({
                          description: 'Protocol of the interface when assignment mode is static',
                        })
                        .exactOptional(),
                      gateway: z
                        .string()
                        .meta({
                          description: 'Gateway of the interface when assignment mode is static',
                        })
                        .exactOptional(),
                      subnetMask: z
                        .string()
                        .meta({
                          description:
                            'Subnet mask of the interface when assignment mode is static',
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Addresses of the interface' }),
              }),
            )
            .meta({ description: 'Uplink interface settings of the cluster' }),
          tunnels: z
            .array(
              z.object({
                uplink: z
                  .object({
                    interface: z.string().meta({ description: 'Uplink interface identifier' }),
                  })
                  .meta({ description: 'Uplink interface details if uplink is reused as tunnel' })
                  .exactOptional(),
                interface: z
                  .string()
                  .meta({
                    description:
                      "Interface identifier, should be set to tun1. Specify this interface only if uplink isn't reused as tunnel",
                  })
                  .exactOptional(),
                vlan: z.int().meta({ description: 'VLAN ID of the interface' }).exactOptional(),
                addresses: z
                  .array(
                    z.object({
                      protocol: z
                        .literal('ipv4')
                        .meta({ description: 'Protocol of the interface' }),
                      gateway: z.string().meta({ description: 'Gateway of the interface' }),
                      subnetMask: z.string().meta({ description: 'Subnet mask of the interface' }),
                    }),
                  )
                  .meta({ description: 'Addresses of the interface' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Tunnel interface settings of the cluster: Reuse uplink or specify tunnel interface',
            }),
          nameservers: z
            .object({
              addresses: z.array(z.string()).meta({ description: 'Addresses of the nameservers' }),
            })
            .meta({ description: 'Nameservers of the cluster' }),
          portChannels: z
            .array(
              z.object({
                id: z
                  .string()
                  .meta({
                    description:
                      'ID of the port channel(If not specified, system will create Port Channel)',
                  })
                  .exactOptional(),
                name: z.string().meta({ description: 'Name of the port channel' }),
                vlan: z.int().meta({ description: 'VLAN ID of the port channel' }),
                allowedVlans: z.string().meta({ description: 'Allowed VLANs of the port channel' }),
              }),
            )
            .meta({ description: 'Port channel settings of the cluster' }),
          devices: z
            .array(
              z.object({
                serial: z.string().meta({ description: 'Serial of the device' }),
                uplinks: z
                  .array(
                    z.object({
                      interface: z.string().meta({ description: 'Uplink interface name' }),
                      addresses: z
                        .array(
                          z.object({
                            protocol: z
                              .literal('ipv4')
                              .meta({ description: 'Protocol of the interface' }),
                            address: z
                              .string()
                              .meta({ description: 'IP address of the interface' }),
                          }),
                        )
                        .meta({ description: 'Uplink IP addresses of the device' }),
                    }),
                  )
                  .meta({
                    description:
                      'Uplink settings of the device when uplink assignment mode of cluster is static',
                  })
                  .exactOptional(),
                tunnels: z
                  .array(
                    z.object({
                      interface: z.string().meta({ description: 'Tunnel interface name' }),
                      addresses: z
                        .array(
                          z.object({
                            protocol: z
                              .literal('ipv4')
                              .meta({ description: 'Protocol of the interface' }),
                            address: z
                              .string()
                              .meta({ description: 'IP address of the interface' }),
                          }),
                        )
                        .meta({ description: 'Tunnel IP addresses of the device' }),
                    }),
                  )
                  .meta({
                    description:
                      'Tunnel settings of the device when tunnel interface of cluster is specified',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Devices to be added to the cluster' })
            .exactOptional(),
          failover: z
            .object({
              targets: z
                .array(
                  z.object({
                    clusterId: z
                      .string()
                      .meta({ description: 'ID of the failover target cluster' }),
                    priority: z
                      .literal(1)
                      .meta({ description: 'Priority of the failover target cluster' })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Failover targets for the cluster' })
                .exactOptional(),
            })
            .meta({ description: 'Failover targets for the cluster' })
            .exactOptional(),
          notes: z
            .string()
            .meta({ description: 'Notes about cluster with max size of 511 characters allowed' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              clusterId: '1284392014818',
              network: { id: 'N_1234' },
              name: 'North Campus',
              uplinks: [
                {
                  interface: 'man1',
                  vlan: 5,
                  addresses: [
                    {
                      assignmentMode: 'static',
                      protocol: 'ipv4',
                      gateway: '1.2.3.5',
                      subnetMask: '255.255.255.0',
                    },
                  ],
                },
              ],
              tunnels: [
                {
                  uplink: { interface: 'man1' },
                  interface: 'tun1',
                  vlan: 6,
                  addresses: [
                    { protocol: 'ipv4', gateway: '2.3.5.6', subnetMask: '255.255.255.0' },
                  ],
                },
              ],
              nameservers: { addresses: ['8.8.8.8', '8.8.4.4'] },
              portChannels: [
                { id: '1284392014830', name: 'Port-channel1', vlan: 25, allowedVlans: '10-20' },
              ],
              devices: [
                {
                  serial: 'Q234-ABCD-0001',
                  uplinks: [
                    { interface: 'man1', addresses: [{ protocol: 'ipv4', address: '5.1.2.3' }] },
                  ],
                  tunnels: [
                    { interface: 'tun1', addresses: [{ protocol: 'ipv4', address: '6.2.6.7' }] },
                  ],
                },
              ],
              failover: { targets: [{ clusterId: '1284392014819', priority: 1 }] },
              notes: 'This cluster is for New York Office',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/ssids',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        clusterIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        sortBy: z.enum(['clusterId', 'name', 'networkId', 'ssidId']).exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/tunnelable',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        fromNetworkIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        excludeSsidNumbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/campusGateway/clusters/tunneling/batchUpdate',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          items: z
            .array(
              z.object({
                cluster: z
                  .object({ id: z.string().meta({ description: 'Cluster ID' }) })
                  .meta({ description: 'MCG cluster information' }),
                network: z
                  .object({ id: z.string().meta({ description: 'Network ID' }) })
                  .meta({ description: 'Network information' }),
                data: z
                  .object({
                    encryption: z
                      .object({
                        enabled: z
                          .boolean()
                          .meta({
                            description: 'Whether or not tunnel traffic should be encrypted',
                          }),
                      })
                      .meta({
                        description: 'Encryption settings of the data plane to be configured',
                      }),
                  })
                  .meta({ description: 'Attributes related to the data plane' }),
              }),
            )
            .meta({ description: 'MCG cluster-network tunnel settings' }),
        })
        .meta({
          examples: [
            {
              items: [
                {
                  cluster: { id: '10' },
                  network: { id: 'N_1' },
                  data: { encryption: { enabled: true } },
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/tunneling/byCluster/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        clusterIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        dataEncryptionEnabled: z.stringbool().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/connections',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        campusGatewaySerials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        campusGatewayClusterIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        campusGatewayTunnelStatuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        campusGatewayPriorities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1)]),
              ),
            ),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        models: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        dataEncryptionStatuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['down', 'up'])),
          )
          .exactOptional(),
        sortBy: z
          .enum([
            'clients',
            'dataEncryption',
            'interfaces',
            'name',
            'networkName',
            'serial',
            'status',
          ])
          .exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/connections/overview',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        campusGatewaySerials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        campusGatewayClusterIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        campusGatewayTunnelStatuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        campusGatewayPriorities: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([z.literal(0), z.literal(1)]),
              ),
            ),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        models: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        dataEncryptionStatuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['down', 'up'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/devices/system/cpu/load',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/devices/uplinks/localOverrides/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/inventory',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        eids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/inventory/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          status: z
            .string()
            .meta({ description: 'Status the eSIM will be updated to' })
            .exactOptional(),
        })
        .meta({ examples: [{ status: 'activated' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        accountIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          accountId: z.string().meta({ description: 'Service provider account ID' }),
          apiKey: z.string().meta({ description: 'Service provider account API key' }),
          serviceProvider: z
            .object({ name: z.string().meta({ description: 'Service provider name' }) })
            .meta({ description: 'Service Provider information' }),
          title: z.string().meta({ description: 'Service provider account name' }),
          username: z.string().meta({ description: 'Service provider account username' }),
        })
        .meta({
          examples: [
            {
              accountId: '0987654321',
              apiKey: 'foobarfoobarfoobarfoobarfoobarfoobar',
              serviceProvider: { name: 'ATT' },
              title: 'My AT&T account',
              username: 'MerakiUser',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/communicationPlans',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        accountIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/ratePlans',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        accountIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/:accountId',
    sValidator('param', z.object({ organizationId: z.string(), accountId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          title: z
            .string()
            .meta({ description: 'Service provider account name used on the Meraki UI' })
            .exactOptional(),
          apiKey: z
            .string()
            .meta({ description: 'Service provider account API key' })
            .exactOptional(),
        })
        .meta({
          examples: [{ title: 'My AT&T account', apiKey: 'foobarfoobarfoobarfoobarfoobarfoobar' }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/:accountId',
    sValidator('param', z.object({ organizationId: z.string(), accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/cellularGateway/esims/swap',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          swaps: z
            .array(
              z.object({
                eid: z.string().meta({ description: 'eSIM EID' }),
                target: z
                  .object({
                    accountId: z
                      .string()
                      .meta({
                        description:
                          'ID of the target account; can be the account currently tied to the eSIM',
                      }),
                    communicationPlan: z
                      .string()
                      .meta({ description: 'Name of the target communication plan' }),
                    ratePlan: z.string().meta({ description: 'Name of the target rate plan' }),
                  })
                  .meta({ description: 'Target Profile attributes' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Each object represents a swap for one eSIM' }),
        })
        .meta({
          examples: [
            {
              swaps: [
                {
                  eid: '1234567890',
                  target: {
                    accountId: '456',
                    communicationPlan: 'A comm plan',
                    ratePlan: 'A rate plan',
                  },
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/swap/:id',
    sValidator('param', z.object({ id: z.string(), organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/uplink/statuses',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        iccids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/authorities',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        authorityIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortBy: z.enum(['authorityId', 'featureType', 'status']).exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        includeChain: z.stringbool().exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/certificates/authorities',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          authorityId: z
            .string()
            .meta({
              description:
                'ID of the certificate authority to trust. The CA must currently be untrusted.',
            }),
        })
        .meta({ examples: [{ authorityId: '5409' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/certificates/authorities',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          featureType: z
            .string()
            .meta({ description: 'Feature this CA serves (e.g., radsec, openroaming, zigbee)' }),
        })
        .meta({ examples: [{ featureType: 'radsec' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/certificates/authorities',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          authorityId: z
            .string()
            .meta({ description: 'ID of the certificate authority to delete' }),
          name: z.string().meta({ description: 'Certificate authority name' }),
        })
        .meta({ examples: [{ authorityId: '5409', name: 'radsec-123' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/authorities/jobs/:jobId',
    sValidator('param', z.object({ organizationId: z.string(), jobId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/certificates/authorities/revoke',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          authorityId: z
            .string()
            .meta({ description: 'ID of the feature certificate authority to revoke' }),
        })
        .meta({ examples: [{ authorityId: '5409' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/revocationLists',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        certificateAuthorityIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/claim',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          orders: z
            .array(z.string())
            .meta({ description: 'The numbers of the orders that should be claimed' })
            .exactOptional(),
          serials: z
            .array(z.string())
            .meta({ description: 'The serials of the devices that should be claimed' })
            .exactOptional(),
          licenses: z
            .array(
              z.object({
                key: z.string().meta({ description: 'The key of the license' }),
                mode: z
                  .enum(['addDevices', 'renew'])
                  .meta({
                    description:
                      "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'The licenses that should be claimed' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              orders: ['4CXXXXXXX'],
              serials: ['Q234-ABCD-5678'],
              licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/clients/bandwidthUsageHistory',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkTag: z.string().exactOptional(),
        deviceTag: z.string().exactOptional(),
        ssidName: z.string().exactOptional(),
        usageUplink: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(16070400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/clients/overview',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/clients/search',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        mac: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/clone',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({ name: z.string().meta({ description: 'The name of the new organization' }) })
        .meta({ examples: [{ name: 'My organization' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/configTemplates',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the configuration template' }),
          timeZone: z
            .string()
            .meta({
              description:
                "The timezone of the configuration template. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article</a>. Not applicable if copying from existing network or template",
            })
            .exactOptional(),
          copyFromNetworkId: z
            .string()
            .meta({
              description: 'The ID of the network or config template to copy configuration from',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My config template',
              timeZone: 'America/Los_Angeles',
              copyFromNetworkId: 'N_24329156',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    sValidator('param', z.object({ organizationId: z.string(), configTemplateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    sValidator('param', z.object({ organizationId: z.string(), configTemplateId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the configuration template' })
            .exactOptional(),
          timeZone: z
            .string()
            .meta({
              description:
                "The timezone of the configuration template. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            })
            .exactOptional(),
        })
        .meta({ examples: [{ name: 'My config template', timeZone: 'America/Los_Angeles' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    sValidator('param', z.object({ organizationId: z.string(), configTemplateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles',
    sValidator('param', z.object({ organizationId: z.string(), configTemplateId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports',
    sValidator(
      'param',
      z.object({ organizationId: z.string(), configTemplateId: z.string(), profileId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports/:portId',
    sValidator(
      'param',
      z.object({
        organizationId: z.string(),
        configTemplateId: z.string(),
        profileId: z.string(),
        portId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports/:portId',
    sValidator(
      'param',
      z.object({
        organizationId: z.string(),
        configTemplateId: z.string(),
        profileId: z.string(),
        portId: z.string(),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .nullable()
            .meta({
              description:
                'The name of the switch template port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
            })
            .exactOptional(),
          tags: z
            .array(z.string())
            .meta({ description: 'The list of tags of the switch template port.' })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'The status of the switch template port.' })
            .exactOptional(),
          poeEnabled: z
            .boolean()
            .meta({ description: 'The PoE status of the switch template port.' })
            .exactOptional(),
          perpetualPoe: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Whether Perpetual PoE is enabled on the switch template port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Perpetual PoE settings for the switch template port.' })
            .exactOptional(),
          fastPoe: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    'Whether Fast PoE is enabled on the switch template port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                })
                .exactOptional(),
            })
            .meta({ description: 'Fast PoE settings for the switch template port.' })
            .exactOptional(),
          type: z
            .enum(['access', 'dad', 'routed', 'stack', 'svl', 'trunk'])
            .meta({
              description:
                "The type of the switch template port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
            })
            .exactOptional(),
          vlan: z
            .int()
            .nullable()
            .meta({
              description:
                'The VLAN of the switch template port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
            })
            .exactOptional(),
          voiceVlan: z
            .int()
            .nullable()
            .meta({
              description:
                'The voice VLAN of the switch template port. Only applicable to access ports.',
            })
            .exactOptional(),
          allowedVlans: z
            .string()
            .meta({
              description:
                'The VLANs allowed on the switch template port. Only applicable to trunk ports.',
            })
            .exactOptional(),
          isolationEnabled: z
            .boolean()
            .meta({ description: 'The isolation status of the switch template port.' })
            .exactOptional(),
          rstpEnabled: z
            .boolean()
            .meta({ description: 'The rapid spanning tree protocol status.' })
            .exactOptional(),
          stpGuard: z
            .enum(['bpdu guard', 'disabled', 'loop guard', 'root guard'])
            .meta({
              description:
                "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
            })
            .exactOptional(),
          stpPortFastTrunk: z
            .boolean()
            .meta({ description: 'The state of STP PortFast Trunk on the switch template port.' })
            .exactOptional(),
          linkNegotiation: z
            .string()
            .meta({ description: 'The link speed for the switch template port.' })
            .exactOptional(),
          portScheduleId: z
            .string()
            .nullable()
            .meta({
              description:
                'The ID of the port schedule. A value of null will clear the port schedule.',
            })
            .exactOptional(),
          udld: z
            .enum(['Alert only', 'Enforce'])
            .meta({
              description:
                'The action to take when Unidirectional Link is detected (Alert only, Enforce). Default configuration is Alert only.',
            })
            .exactOptional(),
          accessPolicyType: z
            .enum(['Custom access policy', 'MAC allow list', 'Open', 'Sticky MAC allow list'])
            .meta({
              description:
                "The type of the access policy of the switch template port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
            })
            .exactOptional(),
          accessPolicyNumber: z
            .int()
            .meta({
              description:
                "The number of a custom access policy to configure on the switch template port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
            })
            .exactOptional(),
          macAllowList: z
            .array(z.string())
            .meta({
              description:
                "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
            })
            .exactOptional(),
          macWhitelistLimit: z
            .int()
            .nullable()
            .meta({
              description:
                "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
            })
            .exactOptional(),
          stickyMacAllowList: z
            .array(z.string())
            .meta({
              description:
                "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            })
            .exactOptional(),
          stickyMacAllowListLimit: z
            .int()
            .meta({
              description:
                "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            })
            .exactOptional(),
          stormControlEnabled: z
            .boolean()
            .meta({ description: 'The storm control status of the switch template port.' })
            .exactOptional(),
          flexibleStackingEnabled: z
            .boolean()
            .meta({
              description:
                'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
            })
            .exactOptional(),
          daiTrusted: z
            .boolean()
            .meta({
              description:
                'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
            })
            .exactOptional(),
          profile: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description:
                    "When enabled, override this port's configuration with a port profile.",
                })
                .exactOptional(),
              id: z
                .string()
                .nullable()
                .meta({
                  description:
                    "When enabled, the ID of the port profile used to override the port's configuration.",
                })
                .exactOptional(),
              iname: z
                .string()
                .nullable()
                .meta({ description: 'When enabled, the IName of the profile.' })
                .exactOptional(),
            })
            .meta({ description: 'Profile attributes' })
            .exactOptional(),
          dot3az: z
            .object({
              enabled: z
                .boolean()
                .meta({
                  description: 'The Energy Efficient Ethernet status of the switch template port.',
                })
                .exactOptional(),
            })
            .meta({ description: 'dot3az settings for the port' })
            .exactOptional(),
          highSpeed: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Whether the high-speed logical port is enabled.' })
                .exactOptional(),
            })
            .meta({
              description: 'High speed port enablement settings for a high-speed logical port.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'My switch port',
              tags: ['tag1', 'tag2'],
              enabled: true,
              poeEnabled: true,
              perpetualPoe: { enabled: true },
              fastPoe: { enabled: true },
              type: 'access',
              vlan: 10,
              voiceVlan: 20,
              allowedVlans: '1,3,5-10',
              isolationEnabled: false,
              rstpEnabled: true,
              stpGuard: 'disabled',
              stpPortFastTrunk: false,
              linkNegotiation: 'Auto negotiate',
              portScheduleId: '1234',
              udld: 'Alert only',
              accessPolicyType: 'Sticky MAC allow list',
              accessPolicyNumber: 2,
              macAllowList: ['34:56:fe:ce:8e:a0', '34:56:fe:ce:8e:a1'],
              macWhitelistLimit: 10,
              stickyMacAllowList: ['34:56:fe:ce:8e:b0', '34:56:fe:ce:8e:b1'],
              stickyMacAllowListLimit: 5,
              stormControlEnabled: true,
              flexibleStackingEnabled: true,
              daiTrusted: false,
              profile: { enabled: false, id: '1284392014819', iname: 'iname' },
              dot3az: { enabled: false },
              highSpeed: { enabled: false },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configurationChanges',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(31536000),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkId: z.string().exactOptional(),
        adminId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        configurationUpdatedAfter: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appliance',
                'camera',
                'campusGateway',
                'cellularGateway',
                'secureConnect',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
                'wirelessController',
              ]),
            ),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tagsFilterType: z.enum(['withAllTags', 'withAnyTags']).exactOptional(),
        name: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        model: z.string().exactOptional(),
        macs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sensorMetrics: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
        sensorAlertProfileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        models: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/availabilities',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tagsFilterType: z.enum(['withAllTags', 'withAnyTags']).exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['alerting', 'dormant', 'offline', 'online'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/availabilities/changeHistory',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['alerting', 'dormant', 'offline', 'online'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/devices',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        includeAssigned: z.stringbool().exactOptional(),
        includedSerials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        excludedSerials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includedProfileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        excludedProfileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deviceTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        slots: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['esim', 'sim1', 'sim2'])),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/profiles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        profileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'Name of the profile to be added. This must be unique.' }),
          description: z.string().meta({ description: 'Description of the profile to be added.' }),
          rules: z
            .array(
              z.object({
                slot: z
                  .enum(['esim', 'sim1', 'sim2'])
                  .meta({
                    description:
                      "The logical SIM identifier that the rule is applied to. One of: 'sim1', 'sim2', or 'esim'. Devices included in this group must have an active card/profile with the defined SIM slot in order to use this rule.",
                  }),
                uplink: z
                  .object({
                    priority: z
                      .union([z.literal(1), z.literal(2)])
                      .meta({
                        description:
                          'The uplink priority for this rule. One of: 1 or 2, where 1 is the highest priority.',
                      }),
                    isPreferred: z
                      .boolean()
                      .meta({
                        description:
                          'Whether this uplink is the preferred one to use once all rules have been exhausted.',
                      }),
                  })
                  .meta({ description: 'Configuration for the uplink governed by this rule.' }),
                cap: z
                  .object({
                    value: z
                      .int()
                      .min(1)
                      .max(1024000)
                      .meta({
                        description:
                          'The total bandwidth available for the specified term in megabytes.',
                      }),
                    threshold: z
                      .float32()
                      .min(0.01)
                      .max(1)
                      .meta({
                        description:
                          'The data usage threshold at which the rule should be triggered. This is expressed as a float between 0.01 and 1.0 (where 0.01 is equal to 1% of total and 1.0 is equal to 100%). By default this will be 1.0.',
                      })
                      .exactOptional(),
                    term: z
                      .object({
                        resets: z
                          .enum(['daily', 'monthly', 'weekly'])
                          .meta({
                            description:
                              "How often the device resets the aggregated data count. One of: 'daily', 'weekly', or 'monthly'.",
                          }),
                        starts: z
                          .object({
                            hourOfDay: z
                              .int()
                              .min(0)
                              .max(23)
                              .meta({
                                description:
                                  'When the data usage term is to be reset daily, the hour the accounted bandwidth usage for the term should be reset. This can be between 0 and 23 (where 0 is 0:00 GMT and 23 is 23:00 GMT).',
                              })
                              .exactOptional(),
                            dayOfWeek: z
                              .enum(['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed'])
                              .meta({
                                description:
                                  "When the data usage term resets weekly, the day of week that the accounted bandwidth usage should reset. Uses the lowercase three-letter weekday abbreviation: 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', or 'sun'. Requests are normalized case-insensitively to this form.",
                              })
                              .exactOptional(),
                            dayOfMonth: z
                              .int()
                              .min(1)
                              .max(31)
                              .meta({
                                description:
                                  'When the data usage term is to be reset monthly, the day of month that the accounted bandwidth usage for the term should be reset. This can be between 1 and 31 (months that have a number of days less than the value for dayOfMonth will begin on the last day of the month).',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "The reset point for the selected term. Exactly one of the nested values must be set depending on the selected reset frequency. Use 'hourOfDay' for a daily reset, 'dayOfWeek' for a weekly reset, and 'dayOfMonth' for a monthly reset.",
                          }),
                      })
                      .meta({
                        description:
                          'The data usage term configuration that determines when the aggregated data count resets on the device.',
                      }),
                  })
                  .meta({ description: 'The data cap values to be set with this rule.' }),
                actions: z
                  .array(
                    z.object({
                      type: z
                        .enum(['failover', 'send_message'])
                        .meta({
                          description:
                            "The type of action to be undertaken. One of: 'send_message' or 'failover'.",
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'The defined actions that will occur when the profile rule is triggered. No more than two actions may be defined for a rule.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'The rules associated with this profile. At least one rule and no more than two rules may be defined for a profile.',
            }),
        })
        .meta({
          examples: [
            {
              name: 'some unique profile name',
              description: 'some description',
              rules: [
                {
                  slot: 'sim1',
                  uplink: { priority: 1, isPreferred: true },
                  cap: {
                    value: 42,
                    threshold: 0.9,
                    term: {
                      resets: 'daily',
                      starts: { hourOfDay: 12, dayOfWeek: 'mon', dayOfMonth: 2 },
                    },
                  },
                  actions: [{ type: 'failover' }],
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        profileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(1000),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(1000),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments/batchCreate',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          items: z
            .array(
              z.object({
                profile: z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'ID of the profile to be assigned to the device' }),
                  })
                  .meta({ description: 'Profile to assign to the device' }),
                device: z
                  .object({
                    serial: z
                      .string()
                      .meta({ description: 'Serial of the device to be assigned to the profile' }),
                  })
                  .meta({ description: 'Device to assign to the profile' }),
              }),
            )
            .max(100)
            .meta({ description: 'List of device-to-profile assignments to create.' }),
        })
        .meta({
          examples: [{ items: [{ profile: { id: '42' }, device: { serial: 'Q234-ABCD-5678' } }] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments/bulkDelete',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          items: z
            .array(
              z.object({
                profile: z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'ID of the profile to be unassigned from the device' }),
                  })
                  .meta({ description: 'Profile to unassign from the device' }),
                device: z
                  .object({
                    serial: z
                      .string()
                      .meta({
                        description: 'Serial of the device to be unassigned from the profile',
                      }),
                  })
                  .meta({ description: 'Device to unassign from the profile' }),
              }),
            )
            .max(100)
            .meta({ description: 'List of device-to-profile assignments to remove.' }),
        })
        .meta({
          examples: [{ items: [{ profile: { id: '42' }, device: { serial: 'Q234-ABCD-5678' } }] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/devices/cellular/data/profiles/:profileId',
    sValidator('param', z.object({ organizationId: z.string(), profileId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          profileId: z.string().meta({ description: 'ID of the profile.' }).exactOptional(),
          description: z
            .string()
            .meta({ description: 'New description of the profile.' })
            .exactOptional(),
          rules: z
            .array(
              z.object({
                slot: z
                  .enum(['esim', 'sim1', 'sim2'])
                  .meta({
                    description:
                      "The logical SIM identifier that the rule is applied to. One of: 'sim1', 'sim2', or 'esim'. Devices included in this group must have an active card/profile with the defined SIM slot in order to use this rule.",
                  }),
                uplink: z
                  .object({
                    priority: z
                      .union([z.literal(1), z.literal(2)])
                      .meta({
                        description:
                          'The uplink priority for this rule. One of: 1 or 2, where 1 is the highest priority.',
                      }),
                    isPreferred: z
                      .boolean()
                      .meta({
                        description:
                          'Whether this uplink is the preferred one to use once all rules have been exhausted.',
                      }),
                  })
                  .meta({ description: 'Configuration for the uplink governed by this rule.' }),
                cap: z
                  .object({
                    value: z
                      .int()
                      .min(1)
                      .max(1024000)
                      .meta({
                        description:
                          'The total bandwidth available for the specified term in megabytes.',
                      }),
                    threshold: z
                      .float32()
                      .min(0.01)
                      .max(1)
                      .meta({
                        description:
                          'The data usage threshold at which the rule should be triggered. This is expressed as a float between 0.01 and 1.0 (where 0.01 is equal to 1% of total and 1.0 is equal to 100%). By default this will be 1.0.',
                      })
                      .exactOptional(),
                    term: z
                      .object({
                        resets: z
                          .enum(['daily', 'monthly', 'weekly'])
                          .meta({
                            description:
                              "How often the device resets the aggregated data count. One of: 'daily', 'weekly', or 'monthly'.",
                          }),
                        starts: z
                          .object({
                            hourOfDay: z
                              .int()
                              .min(0)
                              .max(23)
                              .meta({
                                description:
                                  'When the data usage term is to be reset daily, the hour the accounted bandwidth usage for the term should be reset. This can be between 0 and 23 (where 0 is 0:00 GMT and 23 is 23:00 GMT).',
                              })
                              .exactOptional(),
                            dayOfWeek: z
                              .enum(['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed'])
                              .meta({
                                description:
                                  "When the data usage term resets weekly, the day of week that the accounted bandwidth usage should reset. Uses the lowercase three-letter weekday abbreviation: 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', or 'sun'. Requests are normalized case-insensitively to this form.",
                              })
                              .exactOptional(),
                            dayOfMonth: z
                              .int()
                              .min(1)
                              .max(31)
                              .meta({
                                description:
                                  'When the data usage term is to be reset monthly, the day of month that the accounted bandwidth usage for the term should be reset. This can be between 1 and 31 (months that have a number of days less than the value for dayOfMonth will begin on the last day of the month).',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "The reset point for the selected term. Exactly one of the nested values must be set depending on the selected reset frequency. Use 'hourOfDay' for a daily reset, 'dayOfWeek' for a weekly reset, and 'dayOfMonth' for a monthly reset.",
                          }),
                      })
                      .meta({
                        description:
                          'The data usage term configuration that determines when the aggregated data count resets on the device.',
                      }),
                  })
                  .meta({ description: 'The data cap values to be set with this rule.' }),
                actions: z
                  .array(
                    z.object({
                      type: z
                        .enum(['failover', 'send_message'])
                        .meta({
                          description:
                            "The type of action to be undertaken. One of: 'send_message' or 'failover'.",
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'The defined actions that will occur when the profile rule is triggered. No more than two actions may be defined for a rule.',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'The rules associated with this profile. At least one rule and no more than two rules may be defined for a profile.',
            }),
        })
        .meta({
          examples: [
            {
              profileId: '42',
              description: 'some description',
              rules: [
                {
                  slot: 'sim1',
                  uplink: { priority: 1, isPreferred: true },
                  cap: {
                    value: 42,
                    threshold: 0.9,
                    term: {
                      resets: 'daily',
                      starts: { hourOfDay: 12, dayOfWeek: 'mon', dayOfMonth: 2 },
                    },
                  },
                  actions: [{ type: 'failover' }],
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/devices/cellular/data/profiles/:profileId',
    sValidator('param', z.object({ organizationId: z.string(), profileId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/usage/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(1000),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/usage/history/byDevice/byInterval',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).max(10),
        ),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        interval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/geolocations',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/uplinks/bands/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/uplinks/towers/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/certificates',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        featureTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['openroaming', 'radsec', 'zigbee'])),
          )
          .exactOptional(),
        sortBy: z.enum(['authorityId', 'featureType', 'status']).exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/controller/migrations',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        target: z.literal('wirelessController').exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/controller/migrations',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          serials: z.array(z.string()).meta({ description: 'A list of Meraki Serials to migrate' }),
          target: z
            .literal('wirelessController')
            .meta({
              description:
                'The controller or management mode to which the devices will be migrated',
            }),
        })
        .meta({ examples: [{ serials: ['QABC-DEFG-HIJK'], target: 'wirelessController' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/details/bulkUpdate',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          serials: z
            .array(z.string())
            .meta({ description: 'A list of serials of devices to update' }),
          details: z
            .array(
              z.object({
                name: z.string().meta({ description: 'Name of device detail' }),
                value: z.string().meta({ description: 'Value of device detail' }).exactOptional(),
              }),
            )
            .meta({ description: 'An array of details' }),
        })
        .meta({
          examples: [
            {
              serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
              details: [
                { name: 'username', value: 'ABC' },
                { name: 'password', value: 'ABC123' },
                { name: 'enable password', value: 'ABC123' },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/overview/byModel',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        models: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appliance',
                'camera',
                'campusGateway',
                'cellularGateway',
                'secureConnect',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
                'wirelessController',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/packetCapture/captures',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        captureIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        process: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        captureStatus: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        clientMac: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        notes: z.string().exactOptional(),
        deviceName: z.string().exactOptional(),
        adminName: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(31536000),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          serials: z.array(z.string()).meta({ description: 'The serial(s) of the device(s)' }),
          name: z.string().meta({ description: 'Name of packet capture file' }),
          outputType: z
            .string()
            .meta({
              description:
                'Output type of packet capture file. Possible values: text, pcap, cloudshark, or upload_to_cloud',
            })
            .exactOptional(),
          destination: z
            .string()
            .meta({
              description: 'Destination of packet capture file. Possible values: [upload_to_cloud]',
            })
            .exactOptional(),
          ports: z
            .string()
            .meta({ description: 'Ports of packet capture file, comma-separated' })
            .exactOptional(),
          notes: z
            .string()
            .meta({ description: 'Reason for taking the packet capture' })
            .exactOptional(),
          duration: z
            .int()
            .meta({ description: 'Duration in seconds of packet capture' })
            .exactOptional(),
          filterExpression: z
            .string()
            .meta({ description: 'Filter expression for packet capture' })
            .exactOptional(),
          interface: z.string().meta({ description: 'Interface of the device' }).exactOptional(),
          advanced: z
            .object({
              physicalInterfaceDirection: z
                .enum(['both', 'in', 'out'])
                .meta({ description: 'Direction for physical interface capture' })
                .exactOptional(),
              controlPlaneDirection: z
                .enum(['both', 'in', 'out'])
                .meta({ description: 'Direction for control plane capture' })
                .exactOptional(),
              innerFilterMacs: z
                .array(z.string())
                .meta({
                  description:
                    'Inner MAC address filter for tunneled traffic (up to 5 MAC addresses for Campus Gateway devices)',
                })
                .exactOptional(),
              bufferFiles: z
                .int()
                .meta({
                  description:
                    'Number of buffer files for circular buffer capture (1-5 for Campus Gateway devices)',
                })
                .exactOptional(),
              maxFilesize: z
                .int()
                .meta({
                  description:
                    'Maximum file size in megabytes (MB). Range: 1-100 MB when bufferFiles=1, 1-500 MB when bufferFiles=2-5',
                })
                .exactOptional(),
              captureType: z
                .string()
                .meta({
                  description: 'Type of capture. Possible values: linear (default), circular',
                })
                .exactOptional(),
              packetsPerSecond: z
                .int()
                .meta({
                  description: 'Packets per second limit for Campus Gateway devices (1-1000000).',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Advanced filters for IOSXE devices (supported for Campus Gateway devices only)',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              serials: ['Q234-ABCD-5678'],
              name: 'Capture no. 3',
              outputType: 'upload_to_cloud',
              destination: 'upload_to_cloud',
              ports: '1, 3',
              notes: 'Debugging connectivity issue...',
              duration: 3,
              filterExpression: 'host 10.1.27.253',
              interface: 'wireless',
              advanced: {
                physicalInterfaceDirection: 'both',
                controlPlaneDirection: 'both',
                innerFilterMacs: ['aa:bb:cc:dd:ee:ff', '11:22:33:44:55:66'],
                bufferFiles: 5,
                maxFilesize: 10,
                captureType: 'circular',
                packetsPerSecond: 10000,
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/bulkCreate',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          devices: z
            .array(
              z.object({
                serial: z
                  .string()
                  .meta({ description: 'Serial of the devices to schedule packet capture' })
                  .exactOptional(),
                switchports: z
                  .string()
                  .meta({ description: 'switchports to capture' })
                  .exactOptional(),
                interface: z
                  .string()
                  .meta({ description: 'interfaces to capture' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Device details (maximum of 20 devices allowed)' }),
          notes: z.string().meta({ description: 'Reason for capture' }).exactOptional(),
          duration: z
            .int()
            .meta({ description: 'Duration of the capture in seconds' })
            .exactOptional(),
          filterExpression: z
            .string()
            .meta({ description: 'Filter expression for the capture' })
            .exactOptional(),
          name: z.string().meta({ description: 'Name of packet capture file' }),
          advanced: z
            .object({
              physicalInterfaceDirection: z
                .enum(['both', 'in', 'out'])
                .meta({ description: 'Direction for physical interface capture' })
                .exactOptional(),
              controlPlaneDirection: z
                .enum(['both', 'in', 'out'])
                .meta({ description: 'Direction for control plane capture' })
                .exactOptional(),
              innerFilterMac: z
                .array(z.string())
                .meta({
                  description:
                    'Inner MAC address filter for tunneled traffic (up to 5 MAC addresses for Campus Gateway devices)',
                })
                .exactOptional(),
              bufferFiles: z
                .int()
                .meta({
                  description:
                    'Number of buffer files for circular buffer capture (1-5 for Campus Gateway devices)',
                })
                .exactOptional(),
              maxFilesize: z
                .int()
                .meta({
                  description:
                    'Maximum file size in megabytes (MB). Range: 1-100 MB when bufferFiles=1, 1-500 MB when bufferFiles=2-5',
                })
                .exactOptional(),
              captureType: z
                .string()
                .meta({
                  description: 'Type of capture. Possible values: linear (default), circular',
                })
                .exactOptional(),
            })
            .meta({ description: 'Advanced capture options (optional)' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              devices: [
                {
                  serial: 'Q234-ABCD-5678',
                  switchports: '1, 2',
                  interface: 'TenGigabitEthernet0/0/0',
                },
              ],
              notes: 'Debugging persistent issue on device',
              duration: 60,
              filterExpression: '(icmp)',
              name: 'Capture no. 3',
              advanced: {
                physicalInterfaceDirection: 'both',
                controlPlaneDirection: 'both',
                innerFilterMac: ['aa:bb:cc:dd:ee:ff', '11:22:33:44:55:66'],
                bufferFiles: 5,
                maxFilesize: 10,
                captureType: 'circular',
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/bulkDelete',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          captureIds: z
            .array(z.string())
            .meta({ description: 'Delete the packet captures of the specified capture ids' }),
        })
        .meta({ examples: [{ captureIds: ['1234', '4567'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId',
    sValidator('param', z.object({ organizationId: z.string(), captureId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId/downloadUrl/generate',
    sValidator('param', z.object({ organizationId: z.string(), captureId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId/stop',
    sValidator('param', z.object({ organizationId: z.string(), captureId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          serials: z
            .array(z.string())
            .meta({ description: 'The serial(s) of the device(s) to stop the capture on' }),
        })
        .meta({ examples: [{ serials: ['Q234-ABCD-5678'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/packetCapture/schedules',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        scheduleIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deviceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/schedules',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          devices: z
            .array(
              z.object({
                serial: z
                  .string()
                  .meta({ description: 'Serial of the devices to schedule packet capture' })
                  .exactOptional(),
                switchports: z
                  .string()
                  .meta({ description: 'switchports to capture' })
                  .exactOptional(),
                interface: z.string().meta({ description: 'interface to capture' }).exactOptional(),
              }),
            )
            .meta({ description: 'device details' }),
          name: z.string().meta({ description: 'Name of the packet capture file' }).exactOptional(),
          notes: z.string().meta({ description: 'Reason for capture' }).exactOptional(),
          duration: z
            .int()
            .meta({ description: 'Duration of the capture in seconds' })
            .exactOptional(),
          filterExpression: z
            .string()
            .meta({ description: 'Filter expression for the capture' })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Enable or disable the schedule' })
            .exactOptional(),
          schedule: z
            .object({
              name: z.string().meta({ description: 'Name of the schedule' }).exactOptional(),
              startTs: z
                .string()
                .meta({ description: 'Start date and time of the recurring schedule entry' })
                .exactOptional(),
              endTs: z
                .string()
                .meta({ description: 'End date and time of the recurring schedule entry' })
                .exactOptional(),
              frequency: z
                .string()
                .meta({
                  description:
                    'Frequency of the recurring schedule entry (hour, week, month, day, minute)',
                })
                .exactOptional(),
              weekdays: z
                .array(z.string())
                .meta({
                  description:
                    'Weekdays for the schedule: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday',
                })
                .exactOptional(),
              recurrence: z
                .int()
                .meta({
                  description:
                    'Cardinality of the schedule frequency, ex. 1 = every day, 2 = every other day (when frequency = day)',
                })
                .exactOptional(),
            })
            .meta({ description: 'Schedule details' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              devices: [
                {
                  serial: 'Q234-ABCD-5678',
                  switchports: '1, 2',
                  interface: 'TenGigabitEthernet0/0/0',
                },
              ],
              name: 'daily_capture_for_debugging',
              notes: 'Debugging persistent issue on device',
              duration: 60,
              filterExpression: '(icmp)',
              enabled: true,
              schedule: {
                name: 'Daily at 1pm',
                startTs: '2021-01-01T13:00:00Z',
                endTs: '2021-01-01T14:00:00Z',
                frequency: 'daily',
                weekdays: ['Monday', 'Wednesday', 'Friday'],
                recurrence: 1,
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/schedules/reorder',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          order: z
            .array(
              z.object({
                scheduleId: z
                  .string()
                  .meta({ description: 'ID of the schedule to update to the specified priority' })
                  .exactOptional(),
                priority: z
                  .int()
                  .meta({ description: 'The priority of the schedule' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array of schedule IDs and their priorities to reorder.' }),
        })
        .meta({ examples: [{ order: [{ scheduleId: '1234', priority: 1 }] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/devices/packetCapture/schedules/:scheduleId',
    sValidator('param', z.object({ organizationId: z.string(), scheduleId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          devices: z
            .array(
              z.object({
                serial: z
                  .string()
                  .meta({ description: 'Serial of the devices to schedule packet capture' })
                  .exactOptional(),
                switchports: z
                  .string()
                  .meta({ description: 'switchports to capture' })
                  .exactOptional(),
                interface: z.string().meta({ description: 'interface to capture' }).exactOptional(),
              }),
            )
            .meta({ description: 'device details' }),
          name: z.string().meta({ description: 'Name of the packet capture file' }).exactOptional(),
          notes: z.string().meta({ description: 'Reason for capture' }).exactOptional(),
          duration: z
            .int()
            .meta({ description: 'Duration of the capture in seconds' })
            .exactOptional(),
          filterExpression: z
            .string()
            .meta({ description: 'Filter expression for the capture' })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Enable or disable the schedule' })
            .exactOptional(),
          schedule: z
            .object({
              name: z.string().meta({ description: 'Name of the schedule' }).exactOptional(),
              startTs: z
                .string()
                .meta({ description: 'Start date and time of the recurring schedule entry' })
                .exactOptional(),
              endTs: z
                .string()
                .meta({ description: 'End date and time of the recurring schedule entry' })
                .exactOptional(),
              frequency: z
                .string()
                .meta({
                  description:
                    'Frequency of the recurring schedule entry (hour, week, month, day, minute)',
                })
                .exactOptional(),
              weekdays: z
                .array(z.string())
                .meta({
                  description:
                    'Weekdays for the schedule: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday',
                })
                .exactOptional(),
              recurrence: z
                .int()
                .meta({
                  description:
                    'Cardinality of the schedule frequency, ex. 1 = every day, 2 = every other day (when frequency = day)',
                })
                .exactOptional(),
            })
            .meta({ description: 'Schedule details' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              devices: [
                {
                  serial: 'Q234-ABCD-5678',
                  switchports: '1, 2',
                  interface: 'TenGigabitEthernet0/0/0',
                },
              ],
              name: 'daily_capture_for_debugging',
              notes: 'Debugging persistent issue on device',
              duration: 60,
              filterExpression: '(icmp)',
              enabled: true,
              schedule: {
                name: 'Daily at 1pm',
                startTs: '2021-01-01T13:00:00Z',
                endTs: '2021-01-01T14:00:00Z',
                frequency: 'daily',
                weekdays: ['Monday', 'Wednesday', 'Friday'],
                recurrence: 1,
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/devices/packetCapture/schedules/:scheduleId',
    sValidator('param', z.object({ organizationId: z.string(), scheduleId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          scheduleId: z
            .string()
            .meta({
              description: 'Delete the capture schedules of the specified capture schedule id',
            }),
        })
        .meta({ examples: [{ scheduleId: '1234' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/powerModules/statuses/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tagsFilterType: z.enum(['withAllTags', 'withAnyTags']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/provisioning/statuses',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status: z.enum(['complete', 'incomplete', 'unprovisioned']).exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tagsFilterType: z.enum(['withAllTags', 'withAnyTags']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/statuses',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        statuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['alerting', 'dormant', 'offline', 'online'])),
          )
          .exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appliance',
                'camera',
                'campusGateway',
                'cellularGateway',
                'secureConnect',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
                'wirelessController',
              ]),
            ),
          )
          .exactOptional(),
        models: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tagsFilterType: z.enum(['withAllTags', 'withAnyTags']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/statuses/overview',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appliance',
                'camera',
                'campusGateway',
                'cellularGateway',
                'secureConnect',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
                'wirelessController',
              ]),
            ),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/syslog/servers/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/syslog/servers/roles/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/system/memory/usage/history/byInterval',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        interval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appliance',
                'camera',
                'campusGateway',
                'cellularGateway',
                'secureConnect',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
                'wirelessController',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/uplinks/addresses/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tagsFilterType: z.enum(['withAllTags', 'withAnyTags']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/uplinksLossAndLatency',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(300),
          )
          .exactOptional(),
        uplink: z.enum(['cellular', 'wan1', 'wan2', 'wan3']).exactOptional(),
        ip: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features/optIns',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/earlyAccess/features/optIns',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          shortName: z.string().meta({ description: 'Short name of the early access feature' }),
          limitScopeToNetworks: z
            .array(z.string())
            .meta({ description: 'A list of network IDs to apply the opt-in to' })
            .exactOptional(),
        })
        .meta({ examples: [{ shortName: 'has_beta_api', limitScopeToNetworks: ['N_12345'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    sValidator('param', z.object({ organizationId: z.string(), optInId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    sValidator('param', z.object({ organizationId: z.string(), optInId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          limitScopeToNetworks: z
            .array(z.string())
            .meta({ description: 'A list of network IDs to apply the opt-in to' })
            .exactOptional(),
        })
        .meta({ examples: [{ limitScopeToNetworks: ['N_12345'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    sValidator('param', z.object({ organizationId: z.string(), optInId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/firmware/upgrades',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/firmware/upgrades/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        macs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        firmwareUpgradeBatchIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        upgradeStatuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['canceled', 'completed', 'scheduled', 'started'])),
          )
          .exactOptional(),
        currentUpgradesOnly: z.stringbool().exactOptional(),
        limitPerDevice: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/floorPlans/autoLocate/devices',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        floorPlanIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/floorPlans/autoLocate/statuses',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        floorPlanIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/applications',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the VoIP provider' }),
          address: z
            .string()
            .meta({
              description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
            }),
          bestEffortMonitoringEnabled: z
            .boolean()
            .meta({
              description:
                "Indicates that if the media server doesn't respond to ICMP pings, the nearest hop will be used in its stead.",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Sample VoIP Provider',
              address: '123.123.123.1',
              bestEffortMonitoringEnabled: true,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator(
      'param',
      z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator(
      'param',
      z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }),
    ),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the VoIP provider' }).exactOptional(),
          address: z
            .string()
            .meta({
              description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
            })
            .exactOptional(),
          bestEffortMonitoringEnabled: z
            .boolean()
            .meta({
              description:
                "Indicates that if the media server doesn't respond to ICMP pings, the nearest hop will be used in its stead.",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Sample VoIP Provider',
              address: '123.123.123.1',
              bestEffortMonitoringEnabled: true,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator(
      'param',
      z.object({ organizationId: z.string(), monitoredMediaServerId: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/deployable',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/deployed',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/xdr/networks',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/integrations/xdr/networks/disable',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          networks: z
            .array(
              z.object({
                networkId: z.string().meta({ description: 'Network ID' }),
                productTypes: z
                  .array(z.literal('appliance'))
                  .meta({ description: 'List of products for which to disable XDR' }),
              }),
            )
            .meta({
              description: 'List containing the network ID and the product type to disable XDR on',
            }),
        })
        .meta({
          examples: [{ networks: [{ networkId: 'N_1234567', productTypes: ['appliance'] }] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/integrations/xdr/networks/enable',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          networks: z
            .array(
              z.object({
                networkId: z.string().meta({ description: 'Network ID' }),
                productTypes: z
                  .array(z.literal('appliance'))
                  .meta({ description: 'List of products for which to enable XDR' }),
              }),
            )
            .meta({
              description: 'List containing the network ID and the product type to enable XDR on',
            }),
        })
        .meta({
          examples: [{ networks: [{ networkId: 'N_1234567', productTypes: ['appliance'] }] }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/claim',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          orders: z
            .array(z.string())
            .meta({ description: 'The numbers of the orders that should be claimed' })
            .exactOptional(),
          serials: z
            .array(z.string())
            .meta({ description: 'The serials of the devices that should be claimed' })
            .exactOptional(),
          licenses: z
            .array(
              z.object({
                key: z.string().meta({ description: 'The key of the license' }),
                mode: z
                  .enum(['addDevices', 'renew'])
                  .meta({
                    description:
                      "Co-term licensing only: either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. Does not apply to organizations using per-device licensing model.",
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'The licenses that should be claimed' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              orders: ['4CXXXXXXX'],
              serials: ['Q234-ABCD-5678'],
              licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        usedState: z.enum(['unused', 'used']).exactOptional(),
        search: z.string().exactOptional(),
        macs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        models: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        orderNumbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tagsFilterType: z.enum(['withAllTags', 'withAnyTags']).exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appliance',
                'camera',
                'campusGateway',
                'cellularGateway',
                'secureConnect',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
                'wirelessController',
              ]),
            ),
          )
          .exactOptional(),
        eoxStatuses: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['endOfSale', 'endOfSupport', 'nearEndOfSupport', 'null'])),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices/eox/overview',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/devices/swaps/bulk',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          swaps: z
            .array(
              z.object({
                devices: z
                  .object({
                    old: z.string().meta({ description: 'The serial of the device to be cloned.' }),
                    new: z
                      .string()
                      .meta({
                        description:
                          "The serial of the device that the old device's settings will be cloned to.",
                      }),
                  })
                  .meta({ description: 'The devices involved in the swap.' }),
                afterAction: z
                  .enum(['release from organization inventory', 'remove from network'])
                  .meta({
                    description:
                      "What action to perform on devices.old after the device cloning is complete. 'remove from network' will return the device to inventory, while 'release from organization inventory' will free up the license attached to the device.",
                  }),
              }),
            )
            .meta({ description: 'List of replacments to perform' }),
        })
        .meta({
          examples: [
            {
              swaps: [
                {
                  devices: { old: 'Q234-ABCD-5678', new: 'Q234-ABCD-5678' },
                  afterAction: 'remove from network',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices/swaps/bulk/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices/:serial',
    sValidator('param', z.object({ organizationId: z.string(), serial: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/orders/claim',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          claimId: z.string().meta({ description: 'The unique order claim id' }),
          subscriptions: z
            .array(
              z.object({
                subscriptionId: z.string().meta({ description: 'Subscription ID' }),
                name: z.string().meta({ description: 'Subscription name' }).exactOptional(),
                description: z
                  .string()
                  .meta({ description: 'Subscription description' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'The individual subscriptions to claim' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              claimId: '12345',
              subscriptions: [
                {
                  subscriptionId: 'SUB1234132',
                  name: 'My Wireless Subscription',
                  description: 'Subscription for Wireless Network',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/orders/preview',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({ claimId: z.string().meta({ description: 'The unique order claim id' }) })
        .meta({ examples: [{ claimId: '12345' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/release',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          serials: z
            .array(z.string())
            .meta({ description: 'Serials of the devices that should be released' })
            .exactOptional(),
        })
        .meta({ examples: [{ serials: ['Q234-ABCD-5678'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        deviceSerial: z.string().exactOptional(),
        networkId: z.string().exactOptional(),
        state: z
          .enum(['active', 'expired', 'expiring', 'recentlyQueued', 'unused', 'unusedActive'])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/assignSeats',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          licenseId: z
            .string()
            .meta({ description: 'The ID of the SM license to assign seats from' }),
          networkId: z
            .string()
            .meta({ description: 'The ID of the SM network to assign the seats to' }),
          seatCount: z
            .int()
            .meta({
              description:
                'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
            }),
        })
        .meta({ examples: [{ licenseId: '1234', networkId: 'N_24329156', seatCount: 20 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/move',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          destOrganizationId: z
            .string()
            .meta({ description: 'The ID of the organization to move the licenses to' }),
          licenseIds: z
            .array(z.string())
            .meta({ description: 'A list of IDs of licenses to move to the new organization' }),
        })
        .meta({ examples: [{ destOrganizationId: '2930418', licenseIds: ['123', '456'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/moveSeats',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          destOrganizationId: z
            .string()
            .meta({ description: 'The ID of the organization to move the SM seats to' }),
          licenseId: z
            .string()
            .meta({ description: 'The ID of the SM license to move the seats from' }),
          seatCount: z
            .int()
            .meta({
              description:
                'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
            }),
        })
        .meta({ examples: [{ destOrganizationId: '2930418', licenseId: '1234', seatCount: 20 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/overview',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/renewSeats',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          licenseIdToRenew: z
            .string()
            .meta({
              description:
                'The ID of the SM license to renew. This license must already be assigned to an SM network',
            }),
          unusedLicenseId: z
            .string()
            .meta({
              description:
                "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
            }),
        })
        .meta({ examples: [{ licenseIdToRenew: '123', unusedLicenseId: '1234' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/:licenseId',
    sValidator('param', z.object({ organizationId: z.string(), licenseId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/licenses/:licenseId',
    sValidator('param', z.object({ organizationId: z.string(), licenseId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          deviceSerial: z
            .string()
            .nullable()
            .meta({
              description:
                'The serial number of the device to assign this license to. Set this to  null to unassign the license. If a different license is already active on the device, this parameter will control queueing/dequeuing this license.',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ deviceSerial: 'Q234-ABCD-5678' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licensing/coterm/licenses',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        invalidated: z.stringbool().exactOptional(),
        expired: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licensing/coterm/licenses/move',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          destination: z
            .object({
              organizationId: z
                .string()
                .meta({ description: 'The organization to move the license to' }),
              mode: z
                .enum(['addDevices', 'renew'])
                .meta({ description: 'The claim mode of the moved license' }),
            })
            .meta({ description: 'Destination data for the license move' }),
          licenses: z
            .array(
              z.object({
                key: z.string().meta({ description: 'The license key to move counts from' }),
                counts: z
                  .array(
                    z.object({
                      model: z
                        .string()
                        .meta({ description: 'The license model type to move counts of' }),
                      count: z.int().meta({ description: 'The number of counts to move' }),
                    }),
                  )
                  .meta({ description: 'The counts to move from the license by model type' }),
              }),
            )
            .meta({ description: 'The list of licenses to move' }),
        })
        .meta({
          examples: [
            {
              destination: { organizationId: '123', mode: 'addDevices' },
              licenses: [{ key: 'Z2AA-BBBB-CCCC', counts: [{ model: 'MR Enterprise', count: 5 }] }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/loginSecurity',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/loginSecurity',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enforcePasswordExpiration: z
            .boolean()
            .meta({
              description:
                'Boolean indicating whether users are forced to change their password every X number of days.',
            })
            .exactOptional(),
          passwordExpirationDays: z
            .int()
            .meta({
              description:
                'Number of days after which users will be forced to change their password.',
            })
            .exactOptional(),
          enforceDifferentPasswords: z
            .boolean()
            .meta({
              description:
                'Boolean indicating whether users, when setting a new password, are forced to choose a new password that is different from any past passwords.',
            })
            .exactOptional(),
          numDifferentPasswords: z
            .int()
            .meta({
              description: 'Number of recent passwords that new password must be distinct from.',
            })
            .exactOptional(),
          enforceStrongPasswords: z
            .boolean()
            .meta({ description: "Deprecated. Values of 'false' are always ignored." })
            .exactOptional(),
          minimumPasswordLength: z
            .int()
            .min(8)
            .max(16)
            .meta({ description: "Minimum number of characters required in admins' passwords." })
            .exactOptional(),
          enforceAccountLockout: z
            .boolean()
            .meta({
              description:
                "Boolean indicating whether users' Dashboard accounts will be locked out after a specified number of consecutive failed login attempts.",
            })
            .exactOptional(),
          accountLockoutAttempts: z
            .int()
            .meta({
              description:
                "Number of consecutive failed login attempts after which users' accounts will be locked.",
            })
            .exactOptional(),
          enforceIdleTimeout: z
            .boolean()
            .meta({
              description:
                'Boolean indicating whether users will be logged out after being idle for the specified number of minutes.',
            })
            .exactOptional(),
          idleTimeoutMinutes: z
            .int()
            .meta({
              description:
                'Number of minutes users can remain idle before being logged out of their accounts.',
            })
            .exactOptional(),
          enforceTwoFactorAuth: z
            .boolean()
            .meta({
              description:
                'Boolean indicating whether users in this organization will be required to use an extra verification code when logging in to Dashboard. This code will be sent to their mobile phone via SMS, or can be generated by the authenticator application.',
            })
            .exactOptional(),
          enforceLoginIpRanges: z
            .boolean()
            .meta({
              description:
                'Boolean indicating whether organization will restrict access to Dashboard (including the API) from certain IP addresses.',
            })
            .exactOptional(),
          loginIpRanges: z
            .array(z.string())
            .meta({
              description:
                'List of acceptable IP ranges. Entries can be single IP addresses, IP address ranges, and CIDR subnets.',
            })
            .exactOptional(),
          enforceLockedIpSessions: z
            .boolean()
            .meta({
              description:
                'Boolean indicating whether Dashboard sessions are locked to the IP address from which they were established. Only applicable to organizations that support locked-IP sessions; otherwise the parameter is ignored.',
            })
            .exactOptional(),
          apiAuthentication: z
            .object({
              ipRestrictionsForKeys: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({
                      description:
                        'Boolean indicating whether the organization will restrict API key (not Dashboard GUI) usage to a specific list of IP addresses or CIDR ranges.',
                    })
                    .exactOptional(),
                  ranges: z
                    .array(z.string())
                    .meta({
                      description:
                        'List of acceptable IP ranges. Entries can be single IP addresses, IP address ranges, and CIDR subnets.',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Details for API-only IP restrictions.' })
                .exactOptional(),
            })
            .meta({
              description:
                'Details for indicating whether organization will restrict access to API (but not Dashboard) to certain IP addresses.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enforcePasswordExpiration: true,
              passwordExpirationDays: 90,
              enforceDifferentPasswords: true,
              numDifferentPasswords: 3,
              enforceStrongPasswords: true,
              minimumPasswordLength: 12,
              enforceAccountLockout: true,
              accountLockoutAttempts: 3,
              enforceIdleTimeout: true,
              idleTimeoutMinutes: 30,
              enforceTwoFactorAuth: true,
              enforceLoginIpRanges: true,
              loginIpRanges: ['192.195.83.1', '192.195.83.255'],
              enforceLockedIpSessions: true,
              apiAuthentication: {
                ipRestrictionsForKeys: { enabled: true, ranges: ['192.195.83.1', '192.168.33.33'] },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        configTemplateId: z.string().exactOptional(),
        isBoundToConfigTemplate: z.stringbool().exactOptional(),
        tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tagsFilterType: z.enum(['withAllTags', 'withAnyTags']).exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appliance',
                'camera',
                'campusGateway',
                'cellularGateway',
                'secureConnect',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
                'wirelessController',
              ]),
            ),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the new network' }),
          productTypes: z
            .array(
              z.enum([
                'appliance',
                'camera',
                'campusGateway',
                'cellularGateway',
                'secureConnect',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
                'wirelessController',
              ]),
            )
            .meta({
              description:
                'The product type(s) of the new network. If more than one type is included, the network will be a combined network.',
            }),
          tags: z
            .array(z.string())
            .meta({ description: 'A list of tags to be applied to the network' })
            .exactOptional(),
          timeZone: z
            .string()
            .meta({
              description:
                "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            })
            .exactOptional(),
          copyFromNetworkId: z
            .string()
            .meta({
              description:
                "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
            })
            .exactOptional(),
          notes: z
            .string()
            .nullable()
            .meta({
              description: 'Add any notes or additional information about this network here.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Main Office',
              productTypes: ['appliance', 'switch', 'wireless'],
              tags: ['tag1', 'tag2'],
              timeZone: 'America/Los_Angeles',
              copyFromNetworkId: 'N_24329156',
              notes: 'Additional description of the network',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/combine',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the combined network' }),
          networkIds: z
            .array(z.string())
            .meta({
              description:
                'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
            }),
          enrollmentString: z
            .string()
            .meta({
              description:
                "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Long Island Office',
              networkIds: ['N_1234', 'N_5678'],
              enrollmentString: 'my-enrollment-string',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks/groups',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        groupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        search: z.string().exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({ name: z.string().meta({ description: 'The name of the network group' }) })
        .meta({ examples: [{ name: 'Main campus' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks/groups/overview/byGroup',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        sortBy: z.literal('status').exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/networks/groups/:groupId',
    sValidator('param', z.object({ organizationId: z.string(), groupId: z.string() })),
    sValidator(
      'json',
      z
        .object({ name: z.string().meta({ description: 'The new name of the network group' }) })
        .meta({ examples: [{ name: 'Main campus' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/networks/groups/:groupId',
    sValidator('param', z.object({ organizationId: z.string(), groupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups/:groupId/bulkAssign',
    sValidator('param', z.object({ organizationId: z.string(), groupId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          networkIds: z
            .array(z.string())
            .meta({ description: 'A list of network IDs to add to the network group' }),
        })
        .meta({ examples: [{ networkIds: ['N_839506', 'N_17389'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups/:groupId/bulkUnassign',
    sValidator('param', z.object({ organizationId: z.string(), groupId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          networkIds: z
            .array(z.string())
            .meta({ description: 'A list of network IDs to remove from the network group' }),
        })
        .meta({ examples: [{ networkIds: ['N_839506', 'N_17389'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks/moves',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        moveIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/moves',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          network: z
            .object({ id: z.string().meta({ description: 'ID of the network to move' }) })
            .meta({ description: 'Network to be moved' }),
          organizations: z
            .object({
              target: z
                .object({
                  id: z
                    .string()
                    .meta({ description: 'ID of the organization to which the network is moving' }),
                })
                .meta({ description: 'The organization to which the network is moving' }),
            })
            .meta({ description: 'Organizations involved in the network move' }),
          simulate: z
            .boolean()
            .meta({
              description:
                'If true, simulates the network move and validates the operation without committing changes. The network will remain in the source organization.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              network: { id: 'N_569142402909112097' },
              organizations: { target: { id: '146308' } },
              simulate: false,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/openapiSpec',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        version: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.union([z.literal(2), z.literal(3)]),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/assignments/byClient',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        includeUndetectedClients: z.stringbool().exactOptional(),
        networkIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/applicationCategories',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/rulesets',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        rulesetIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/firewall/rulesets',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the firewall ruleset' }),
          description: z
            .string()
            .meta({ description: 'Description of the firewall ruleset' })
            .exactOptional(),
        })
        .meta({
          examples: [{ name: 'Block Social Media', description: 'Block all Social Media' }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        rulesetIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ruleIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the firewall rule' }),
          rulesetId: z
            .string()
            .meta({ description: 'Firewall ruleset ID to associate the rule with' }),
          policy: z
            .enum(['allow', 'deny'])
            .meta({ description: 'Rule policy - allow or deny traffic' }),
          enabled: z.boolean().meta({ description: 'Whether the rule is enabled' }).exactOptional(),
          priority: z
            .int()
            .meta({ description: 'Rule priority (lower numbers = higher priority)' })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'Description of the firewall rule' })
            .exactOptional(),
          logging: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Whether logging is enabled for traffic matching this rule' })
                .exactOptional(),
            })
            .meta({ description: 'Logging settings for the rule' })
            .exactOptional(),
          sources: z
            .object({
              matchCriteria: z
                .array(
                  z.enum([
                    'addressRanges',
                    'any',
                    'applianceVlans',
                    'policyObjectGroups',
                    'policyObjects',
                    'ports',
                    'siteSpecificVlans',
                  ]),
                )
                .meta({ description: 'Source match criteria types' }),
              criteria: z
                .object({
                  addressRanges: z
                    .array(z.string())
                    .meta({ description: 'Address ranges or addresses' })
                    .exactOptional(),
                  ports: z
                    .array(z.string())
                    .meta({ description: 'Port numbers or ranges' })
                    .exactOptional(),
                  policyObjects: z
                    .array(z.object({ id: z.string().meta({ description: 'Policy object ID' }) }))
                    .meta({ description: 'Policy objects' })
                    .exactOptional(),
                  policyObjectGroups: z
                    .array(
                      z.object({ id: z.string().meta({ description: 'Policy object group ID' }) }),
                    )
                    .meta({ description: 'Policy object groups' })
                    .exactOptional(),
                  applianceVlans: z
                    .array(
                      z.object({ interfaceId: z.string().meta({ description: 'Interface ID' }) }),
                    )
                    .meta({ description: 'Appliance VLANs' })
                    .exactOptional(),
                  siteSpecificVlans: z
                    .array(
                      z.object({
                        id: z.int().meta({ description: 'VLAN ID (1-4094)' }),
                        address: z
                          .object({
                            offsets: z
                              .object({
                                ipv4: z
                                  .int()
                                  .meta({
                                    description:
                                      'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                  })
                                  .exactOptional(),
                                ipv6: z
                                  .string()
                                  .meta({
                                    description:
                                      "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "Address offsets added to the VLAN's base network address to form the target host address",
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Site-specific VLANs with address offset configuration.' })
                    .exactOptional(),
                })
                .meta({
                  description: "Source criteria values (not present if 'any' is in matchCriteria)",
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Source traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
            }),
          destinations: z
            .object({
              matchCriteria: z
                .array(
                  z.enum([
                    'adaptivePolicyGroups',
                    'addressRanges',
                    'any',
                    'applianceVlans',
                    'applicationCategories',
                    'applications',
                    'countries',
                    'fqdns',
                    'policyObjectGroups',
                    'policyObjects',
                    'ports',
                    'services',
                    'siteSpecificVlans',
                  ]),
                )
                .meta({ description: 'Destination match criteria types' }),
              criteria: z
                .object({
                  addressRanges: z
                    .array(z.string())
                    .meta({ description: 'Address ranges or addresses' })
                    .exactOptional(),
                  ports: z
                    .array(z.string())
                    .meta({ description: 'Port numbers or ranges' })
                    .exactOptional(),
                  services: z
                    .array(
                      z.object({
                        protocol: z.string().meta({ description: 'Protocol (tcp, udp, etc)' }),
                        ports: z.array(z.string()).meta({ description: 'Port numbers or ranges' }),
                      }),
                    )
                    .meta({ description: 'Protocol and port services' })
                    .exactOptional(),
                  applicationCategories: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'Category ID' }),
                        name: z.string().meta({ description: 'Category name' }).exactOptional(),
                        applications: z
                          .array(
                            z.object({
                              id: z.string().meta({ description: 'Application ID' }),
                              name: z
                                .string()
                                .meta({ description: 'Application name' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Applications in this category' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Application categories' })
                    .exactOptional(),
                  applications: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'Application ID' }),
                        name: z.string().meta({ description: 'Application name' }).exactOptional(),
                      }),
                    )
                    .meta({ description: 'Applications' })
                    .exactOptional(),
                  policyObjects: z
                    .array(z.object({ id: z.string().meta({ description: 'Policy object ID' }) }))
                    .meta({ description: 'Policy objects' })
                    .exactOptional(),
                  policyObjectGroups: z
                    .array(
                      z.object({ id: z.string().meta({ description: 'Policy object group ID' }) }),
                    )
                    .meta({ description: 'Policy object groups' })
                    .exactOptional(),
                  adaptivePolicyGroups: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'Adaptive policy group ID' }),
                      }),
                    )
                    .meta({ description: 'Adaptive policy groups' })
                    .exactOptional(),
                  applianceVlans: z
                    .array(
                      z.object({ interfaceId: z.string().meta({ description: 'Interface ID' }) }),
                    )
                    .meta({ description: 'Appliance VLANs' })
                    .exactOptional(),
                  countries: z
                    .array(
                      z.object({
                        code: z
                          .enum([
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
                          ])
                          .meta({ description: 'Country code (ISO 3166-1 alpha-2)' }),
                      }),
                    )
                    .meta({ description: 'Countries' })
                    .exactOptional(),
                  fqdns: z
                    .array(z.string())
                    .meta({ description: 'Fully qualified domain names or wildcard patterns.' })
                    .exactOptional(),
                  siteSpecificVlans: z
                    .array(
                      z.object({
                        id: z.int().meta({ description: 'VLAN ID (1-4094)' }),
                        address: z
                          .object({
                            offsets: z
                              .object({
                                ipv4: z
                                  .int()
                                  .meta({
                                    description:
                                      'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                  })
                                  .exactOptional(),
                                ipv6: z
                                  .string()
                                  .meta({
                                    description:
                                      "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "Address offsets added to the VLAN's base network address to form the target host address",
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Site-specific VLANs with address offset configuration.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Destination criteria values (not present if 'any' is in matchCriteria)",
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Destination traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
            }),
        })
        .meta({
          examples: [
            {
              name: 'Allow developers',
              rulesetId: '32',
              policy: 'deny',
              enabled: true,
              priority: 100,
              description: 'This is rule 1',
              logging: { enabled: false },
              sources: {
                matchCriteria: [
                  'addressRanges',
                  'ports',
                  'policyObjects',
                  'policyObjectGroups',
                  'applianceVlans',
                ],
                criteria: {
                  addressRanges: ['1.1.1.1', '2.2.2.2'],
                  ports: ['22', '42-46'],
                  policyObjects: [{ id: '23' }],
                  policyObjectGroups: [{ id: '45' }],
                  applianceVlans: [{ interfaceId: 'L_123456789012345678_vlan_200' }],
                  siteSpecificVlans: [
                    { id: 100, address: { offsets: { ipv4: 25, ipv6: '0:ff:fe01:0' } } },
                  ],
                },
              },
              destinations: {
                matchCriteria: [
                  'addressRanges',
                  'services',
                  'applicationCategories',
                  'applications',
                  'policyObjects',
                  'policyObjectGroups',
                  'applianceVlans',
                ],
                criteria: {
                  addressRanges: ['1.1.1.1', '2.2.2.2'],
                  ports: ['22', '42-46'],
                  services: [{ protocol: 'tcp', ports: ['80', '443'] }],
                  applicationCategories: [
                    {
                      id: 'meraki:layer7/category/24',
                      name: 'Advertising',
                      applications: [
                        { id: 'meraki:layer7/application/5', name: 'Advertising.com' },
                      ],
                    },
                  ],
                  applications: [{ id: 'meraki:layer7/application/5', name: 'Advertising.com' }],
                  policyObjects: [{ id: '23' }],
                  policyObjectGroups: [{ id: '45' }],
                  adaptivePolicyGroups: [{ id: '123' }],
                  applianceVlans: [{ interfaceId: 'L_123456789012345678_vlan_200' }],
                  countries: [{ code: 'US' }],
                  fqdns: ['*.example.com'],
                  siteSpecificVlans: [
                    { id: 100, address: { offsets: { ipv4: 25, ipv6: '0:ff:fe01:0' } } },
                  ],
                },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules/:ruleId',
    sValidator('param', z.object({ organizationId: z.string(), ruleId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the firewall rule' }).exactOptional(),
          rulesetId: z
            .string()
            .meta({ description: 'Firewall ruleset ID to associate the rule with' })
            .exactOptional(),
          policy: z
            .enum(['allow', 'deny'])
            .meta({ description: 'Rule policy - allow or deny traffic' })
            .exactOptional(),
          enabled: z.boolean().meta({ description: 'Whether the rule is enabled' }).exactOptional(),
          priority: z
            .int()
            .meta({ description: 'Rule priority (lower numbers = higher priority)' })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'Description of the firewall rule' })
            .exactOptional(),
          logging: z
            .object({
              enabled: z
                .boolean()
                .meta({ description: 'Whether logging is enabled for traffic matching this rule' })
                .exactOptional(),
            })
            .meta({ description: 'Logging settings for the rule' })
            .exactOptional(),
          sources: z
            .object({
              matchCriteria: z
                .array(
                  z.enum([
                    'addressRanges',
                    'any',
                    'applianceVlans',
                    'policyObjectGroups',
                    'policyObjects',
                    'ports',
                    'siteSpecificVlans',
                  ]),
                )
                .meta({ description: 'Source match criteria types' }),
              criteria: z
                .object({
                  addressRanges: z
                    .array(z.string())
                    .meta({ description: 'Address ranges or addresses' })
                    .exactOptional(),
                  ports: z
                    .array(z.string())
                    .meta({ description: 'Port numbers or ranges' })
                    .exactOptional(),
                  policyObjects: z
                    .array(z.object({ id: z.string().meta({ description: 'Policy object ID' }) }))
                    .meta({ description: 'Policy objects' })
                    .exactOptional(),
                  policyObjectGroups: z
                    .array(
                      z.object({ id: z.string().meta({ description: 'Policy object group ID' }) }),
                    )
                    .meta({ description: 'Policy object groups' })
                    .exactOptional(),
                  applianceVlans: z
                    .array(
                      z.object({ interfaceId: z.string().meta({ description: 'Interface ID' }) }),
                    )
                    .meta({ description: 'Appliance VLANs' })
                    .exactOptional(),
                  siteSpecificVlans: z
                    .array(
                      z.object({
                        id: z.int().meta({ description: 'VLAN ID (1-4094)' }),
                        address: z
                          .object({
                            offsets: z
                              .object({
                                ipv4: z
                                  .int()
                                  .meta({
                                    description:
                                      'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                  })
                                  .exactOptional(),
                                ipv6: z
                                  .string()
                                  .meta({
                                    description:
                                      "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "Address offsets added to the VLAN's base network address to form the target host address",
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Site-specific VLANs with address offset configuration.' })
                    .exactOptional(),
                })
                .meta({
                  description: "Source criteria values (not present if 'any' is in matchCriteria)",
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Source traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
            })
            .exactOptional(),
          destinations: z
            .object({
              matchCriteria: z
                .array(
                  z.enum([
                    'adaptivePolicyGroups',
                    'addressRanges',
                    'any',
                    'applianceVlans',
                    'applicationCategories',
                    'applications',
                    'countries',
                    'fqdns',
                    'policyObjectGroups',
                    'policyObjects',
                    'ports',
                    'services',
                    'siteSpecificVlans',
                  ]),
                )
                .meta({ description: 'Destination match criteria types' }),
              criteria: z
                .object({
                  addressRanges: z
                    .array(z.string())
                    .meta({ description: 'Address ranges or addresses' })
                    .exactOptional(),
                  ports: z
                    .array(z.string())
                    .meta({ description: 'Port numbers or ranges' })
                    .exactOptional(),
                  services: z
                    .array(
                      z.object({
                        protocol: z.string().meta({ description: 'Protocol (tcp, udp, etc)' }),
                        ports: z.array(z.string()).meta({ description: 'Port numbers or ranges' }),
                      }),
                    )
                    .meta({ description: 'Protocol and port services' })
                    .exactOptional(),
                  applicationCategories: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'Category ID' }),
                        name: z.string().meta({ description: 'Category name' }).exactOptional(),
                        applications: z
                          .array(
                            z.object({
                              id: z.string().meta({ description: 'Application ID' }),
                              name: z
                                .string()
                                .meta({ description: 'Application name' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Applications in this category' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Application categories' })
                    .exactOptional(),
                  applications: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'Application ID' }),
                        name: z.string().meta({ description: 'Application name' }).exactOptional(),
                      }),
                    )
                    .meta({ description: 'Applications' })
                    .exactOptional(),
                  policyObjects: z
                    .array(z.object({ id: z.string().meta({ description: 'Policy object ID' }) }))
                    .meta({ description: 'Policy objects' })
                    .exactOptional(),
                  policyObjectGroups: z
                    .array(
                      z.object({ id: z.string().meta({ description: 'Policy object group ID' }) }),
                    )
                    .meta({ description: 'Policy object groups' })
                    .exactOptional(),
                  adaptivePolicyGroups: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'Adaptive policy group ID' }),
                      }),
                    )
                    .meta({ description: 'Adaptive policy groups' })
                    .exactOptional(),
                  applianceVlans: z
                    .array(
                      z.object({ interfaceId: z.string().meta({ description: 'Interface ID' }) }),
                    )
                    .meta({ description: 'Appliance VLANs' })
                    .exactOptional(),
                  countries: z
                    .array(
                      z.object({
                        code: z
                          .enum([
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
                          ])
                          .meta({ description: 'Country code (ISO 3166-1 alpha-2)' }),
                      }),
                    )
                    .meta({ description: 'Countries' })
                    .exactOptional(),
                  fqdns: z
                    .array(z.string())
                    .meta({ description: 'Fully qualified domain names or wildcard patterns.' })
                    .exactOptional(),
                  siteSpecificVlans: z
                    .array(
                      z.object({
                        id: z.int().meta({ description: 'VLAN ID (1-4094)' }),
                        address: z
                          .object({
                            offsets: z
                              .object({
                                ipv4: z
                                  .int()
                                  .meta({
                                    description:
                                      'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                  })
                                  .exactOptional(),
                                ipv6: z
                                  .string()
                                  .meta({
                                    description:
                                      "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              "Address offsets added to the VLAN's base network address to form the target host address",
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Site-specific VLANs with address offset configuration.' })
                    .exactOptional(),
                })
                .meta({
                  description:
                    "Destination criteria values (not present if 'any' is in matchCriteria)",
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Destination traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Allow developers',
              rulesetId: '32',
              policy: 'deny',
              enabled: true,
              priority: 100,
              description: 'This is rule 1',
              logging: { enabled: false },
              sources: {
                matchCriteria: [
                  'addressRanges',
                  'ports',
                  'policyObjects',
                  'policyObjectGroups',
                  'applianceVlans',
                ],
                criteria: {
                  addressRanges: ['1.1.1.1', '2.2.2.2'],
                  ports: ['22', '42-46'],
                  policyObjects: [{ id: '23' }],
                  policyObjectGroups: [{ id: '45' }],
                  applianceVlans: [{ interfaceId: 'L_123456789012345678_vlan_200' }],
                  siteSpecificVlans: [
                    { id: 100, address: { offsets: { ipv4: 25, ipv6: '0:ff:fe01:0' } } },
                  ],
                },
              },
              destinations: {
                matchCriteria: [
                  'addressRanges',
                  'services',
                  'applicationCategories',
                  'applications',
                  'policyObjects',
                  'policyObjectGroups',
                  'applianceVlans',
                ],
                criteria: {
                  addressRanges: ['1.1.1.1', '2.2.2.2'],
                  ports: ['22', '42-46'],
                  services: [{ protocol: 'tcp', ports: ['80', '443'] }],
                  applicationCategories: [
                    {
                      id: 'meraki:layer7/category/24',
                      name: 'Advertising',
                      applications: [
                        { id: 'meraki:layer7/application/5', name: 'Advertising.com' },
                      ],
                    },
                  ],
                  applications: [{ id: 'meraki:layer7/application/5', name: 'Advertising.com' }],
                  policyObjects: [{ id: '23' }],
                  policyObjectGroups: [{ id: '45' }],
                  adaptivePolicyGroups: [{ id: '123' }],
                  applianceVlans: [{ interfaceId: 'L_123456789012345678_vlan_200' }],
                  countries: [{ code: 'US' }],
                  fqdns: ['*.example.com'],
                  siteSpecificVlans: [
                    { id: 100, address: { offsets: { ipv4: 25, ipv6: '0:ff:fe01:0' } } },
                  ],
                },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules/:ruleId',
    sValidator('param', z.object({ organizationId: z.string(), ruleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/firewall/rulesets/:rulesetId',
    sValidator('param', z.object({ organizationId: z.string(), rulesetId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the firewall ruleset' }).exactOptional(),
          description: z
            .string()
            .meta({ description: 'Description of the firewall ruleset' })
            .exactOptional(),
        })
        .meta({
          examples: [{ name: 'Block Social Media', description: 'Block all Social Media' }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/firewall/rulesets/:rulesetId',
    sValidator('param', z.object({ organizationId: z.string(), rulesetId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        policyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the policy' }),
          description: z
            .string()
            .meta({ description: 'Description of the policy' })
            .exactOptional(),
        })
        .meta({ examples: [{ name: 'My policy', description: 'My policy description' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/assign',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          policy: z
            .object({ id: z.string().meta({ description: 'Policy ID' }) })
            .meta({ description: 'Policy to assign adaptive policy groups to' }),
          adaptivePolicyGroups: z
            .array(z.object({ id: z.string().meta({ description: 'Adaptive policy group ID' }) }))
            .meta({ description: 'Adaptive policy groups to assign' }),
        })
        .meta({ examples: [{ policy: { id: '123' }, adaptivePolicyGroups: [{ id: '1234' }] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/assignments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        assignmentIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        policyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        adaptivePolicyGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/remove',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          policy: z
            .object({ id: z.string().meta({ description: 'Policy ID' }) })
            .meta({ description: 'Policy to remove adaptive policy groups from' }),
          adaptivePolicyGroups: z
            .array(z.object({ id: z.string().meta({ description: 'Adaptive policy group ID' }) }))
            .meta({ description: 'Adaptive policy groups to remove' }),
        })
        .meta({ examples: [{ policy: { id: '123' }, adaptivePolicyGroups: [{ id: '1234' }] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assign',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          policy: z
            .object({ id: z.string().meta({ description: 'Policy ID' }) })
            .meta({ description: 'Policy to assign VLANs to' }),
          vlans: z
            .array(
              z.object({
                interfaceId: z.string().meta({ description: 'Interface ID of the VLAN' }),
              }),
            )
            .meta({ description: 'VLANs to assign' }),
        })
        .meta({
          examples: [
            { policy: { id: '123' }, vlans: [{ interfaceId: 'L_123456789012345678_vlan_4' }] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assignments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        assignmentIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        policyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        interfaceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assignments/byVlan',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        vlanIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        interfaceIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/remove',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          policy: z
            .object({ id: z.string().meta({ description: 'Policy ID' }) })
            .meta({ description: 'Policy to remove VLANs from' }),
          vlans: z
            .array(
              z.object({
                interfaceId: z.string().meta({ description: 'Interface ID of the VLAN' }),
              }),
            )
            .meta({ description: 'VLANs to remove' }),
        })
        .meta({
          examples: [
            { policy: { id: '123' }, vlans: [{ interfaceId: 'L_123456789012345678_vlan_4' }] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        rulesetIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        policyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        assignmentIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rulesetId: z.string().meta({ description: 'ID of the ruleset to assign' }),
          policyId: z.string().meta({ description: 'ID of the policy to assign the ruleset to' }),
          priority: z
            .int()
            .default(1)
            .meta({
              description: 'Priority of the ruleset assignment (lower numbers = higher priority)',
            })
            .exactOptional(),
          staged: z
            .boolean()
            .meta({
              description: 'Stage an assignment without applying it immediately to the policy',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ rulesetId: '456', policyId: '789', priority: 1, staged: false }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/commit',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          policy: z
            .object({ id: z.string().meta({ description: 'Policy ID' }) })
            .meta({ description: 'Policy in which all staged rulesets will be committed' }),
        })
        .meta({ examples: [{ policy: { id: '123' } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/:assignmentId',
    sValidator('param', z.object({ organizationId: z.string(), assignmentId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          rulesetId: z
            .string()
            .meta({ description: 'ID of the ruleset to assign' })
            .exactOptional(),
          policyId: z
            .string()
            .meta({ description: 'ID of the policy to assign the ruleset to' })
            .exactOptional(),
          priority: z
            .int()
            .meta({
              description: 'Priority of the ruleset assignment (lower numbers = higher priority)',
            })
            .exactOptional(),
        })
        .meta({ examples: [{ rulesetId: '456', policyId: '789', priority: 1 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/:assignmentId',
    sValidator('param', z.object({ organizationId: z.string(), assignmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/networks',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        policyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        firewallTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('vpnInbound')),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        assignmentIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        policyIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        firewallTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('vpnInbound')),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments/bulkAssign',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          policy: z
            .object({ id: z.string().meta({ description: 'Policy ID' }) })
            .meta({ description: 'Policy to assign network enforcement targets to' }),
          targets: z
            .array(
              z.object({
                network: z
                  .object({ id: z.string().meta({ description: 'Network ID' }) })
                  .meta({ description: 'Network to assign to the policy' }),
                firewall: z
                  .object({
                    type: z
                      .literal('vpnInbound')
                      .meta({
                        description:
                          "The type of network enforcement target that will determine where a policy's rules will be applied",
                      }),
                  })
                  .meta({
                    description: 'Firewall configurations for the network enforcement target',
                  }),
              }),
            )
            .meta({
              description:
                'Network enforcement targets to assign to the specified policy. Maximum 1000 per request.',
            }),
        })
        .meta({
          examples: [
            {
              policy: { id: '12345' },
              targets: [
                { network: { id: 'N_123456789012345678' }, firewall: { type: 'vpnInbound' } },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments/bulkDelete',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          policy: z
            .object({ id: z.string().meta({ description: 'Policy ID' }) })
            .meta({ description: 'Policy to remove network enforcement targets from' }),
          targets: z
            .array(
              z.object({
                network: z
                  .object({ id: z.string().meta({ description: 'Network ID' }) })
                  .meta({ description: 'Network to remove from the policy' }),
                firewall: z
                  .object({
                    type: z
                      .literal('vpnInbound')
                      .meta({
                        description:
                          "The type of network enforcement target that determines where a policy's rules will be applied",
                      }),
                  })
                  .meta({ description: 'Firewall to remove from the policy' }),
              }),
            )
            .meta({
              description:
                'Network enforcement targets to remove for the specified policy. Maximum 1000 per request.',
            }),
        })
        .meta({
          examples: [
            {
              policy: { id: '12345' },
              targets: [
                { network: { id: 'N_123456789012345678' }, firewall: { type: 'vpnInbound' } },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/group/policies/:policyId',
    sValidator('param', z.object({ organizationId: z.string(), policyId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the policy' }).exactOptional(),
          description: z
            .string()
            .meta({ description: 'Description of the policy' })
            .exactOptional(),
        })
        .meta({ examples: [{ name: 'My policy', description: 'My policy description' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/group/policies/:policyId',
    sValidator('param', z.object({ organizationId: z.string(), policyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policyObjects',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description:
                'Name of a policy object, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
            }),
          category: z
            .string()
            .meta({ description: 'Category of a policy object (one of: adaptivePolicy, network)' }),
          type: z
            .enum(['adaptivePolicyIpv4Cidr', 'cidr', 'fqdn'])
            .meta({
              description:
                'Type of a policy object (one of: adaptivePolicyIpv4Cidr, cidr, fqdn). DEPRECATED: `ipAndMask` is deprecated and will be removed in a future release. Use `cidr` instead.',
            }),
          cidr: z
            .string()
            .meta({ description: 'CIDR Value of a policy object (e.g. 10.11.12.1/24")' })
            .exactOptional(),
          fqdn: z
            .string()
            .meta({
              description: 'Fully qualified domain name of policy object (e.g. "example.com")',
            })
            .exactOptional(),
          mask: z
            .string()
            .meta({
              description:
                'Mask of a policy object (e.g. "255.255.0.0"). Used only with deprecated `type=ipAndMask`.',
            })
            .exactOptional(),
          ip: z
            .string()
            .meta({
              description:
                'IP Address of a policy object (e.g. "1.2.3.4"). Used only with deprecated `type=ipAndMask`.',
            })
            .exactOptional(),
          groupIds: z
            .array(z.string())
            .meta({ description: 'The IDs of policy object groups the policy object belongs to' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Web Servers - Datacenter 10',
              category: 'network',
              type: 'cidr',
              cidr: '10.0.0.0/24',
              fqdn: 'example.com',
              mask: '255.255.0.0',
              ip: '1.2.3.4',
              groupIds: ['8'],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects/groups',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policyObjects/groups',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description:
                'A name for the group of network addresses, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
            }),
          category: z
            .string()
            .meta({
              description:
                'Category of a policy object group (one of: NetworkObjectGroup, GeoLocationGroup, PortObjectGroup, ApplicationGroup)',
            })
            .exactOptional(),
          objectIds: z
            .array(z.string())
            .meta({
              description:
                "A list of Policy Object ID's that this NetworkObjectGroup should be associated to (note: these ID's will replace the existing associated Policy Objects)",
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Web Servers - Datacenter 10',
              category: 'NetworkObjectGroup',
              objectIds: ['100'],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    sValidator('param', z.object({ organizationId: z.string(), policyObjectGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    sValidator('param', z.object({ organizationId: z.string(), policyObjectGroupId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description:
                'A name for the group of network addresses, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
            })
            .exactOptional(),
          objectIds: z
            .array(z.string())
            .meta({
              description:
                "A list of Policy Object ID's that this NetworkObjectGroup should be associated to (note: these ID's will replace the existing associated Policy Objects)",
            })
            .exactOptional(),
        })
        .meta({ examples: [{ name: 'Web Servers - Datacenter 10', objectIds: ['100'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    sValidator('param', z.object({ organizationId: z.string(), policyObjectGroupId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects/:policyObjectId',
    sValidator('param', z.object({ organizationId: z.string(), policyObjectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policyObjects/:policyObjectId',
    sValidator('param', z.object({ organizationId: z.string(), policyObjectId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({
              description:
                'Name of a policy object, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
            })
            .exactOptional(),
          cidr: z
            .string()
            .meta({ description: 'CIDR Value of a policy object (e.g. 10.11.12.1/24")' })
            .exactOptional(),
          fqdn: z
            .string()
            .meta({
              description: 'Fully qualified domain name of policy object (e.g. "example.com")',
            })
            .exactOptional(),
          mask: z
            .string()
            .meta({
              description:
                'Mask of a policy object (e.g. "255.255.0.0"). Used only with deprecated `type=ipAndMask`.',
            })
            .exactOptional(),
          ip: z
            .string()
            .meta({
              description:
                'IP Address of a policy object (e.g. "1.2.3.4"). Used only with deprecated `type=ipAndMask`.',
            })
            .exactOptional(),
          groupIds: z
            .array(z.string())
            .meta({ description: 'The IDs of policy object groups the policy object belongs to' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Web Servers - Datacenter 10',
              cidr: '10.0.0.0/24',
              fqdn: 'example.com',
              mask: '255.255.0.0',
              ip: '1.2.3.4',
              groupIds: ['8'],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policyObjects/:policyObjectId',
    sValidator('param', z.object({ organizationId: z.string(), policyObjectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/saml',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/saml',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enabled: z
            .boolean()
            .meta({ description: 'Boolean for updating SAML SSO enabled settings.' })
            .exactOptional(),
          spInitiated: z
            .object({
              subdomain: z
                .string()
                .meta({ description: "Organization's unique SSO identifier" })
                .exactOptional(),
              idpId: z
                .string()
                .meta({ description: 'SAML IdP ID for SP-Initiated SSO Authentication' })
                .exactOptional(),
            })
            .meta({ description: 'SP-Initiated SSO settings' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              enabled: true,
              spInitiated: { subdomain: 'example_subdomain', idpId: 'uu3H_bx28Nnd' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/saml/idps',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/saml/idps',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          x509certSha1Fingerprint: z
            .string()
            .meta({
              description:
                'Fingerprint (SHA1) of the SAML certificate provided by your Identity Provider (IdP). This will be used for encryption / validation.',
            }),
          ssoLoginUrl: z
            .string()
            .meta({
              description:
                'Dashboard will redirect users to this URL to log in again when their sessions expire.',
            })
            .exactOptional(),
          sloLogoutUrl: z
            .string()
            .meta({ description: 'Dashboard will redirect users to this URL when they sign out.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              x509certSha1Fingerprint:
                '00:11:22:33:44:55:66:77:88:99:00:11:22:33:44:55:66:77:88:99',
              ssoLoginUrl:
                'https://onelogin.com/trust/saml2/http-post/sso/3de5f942-e7b8-4cb9-94e3-85828111158b',
              sloLogoutUrl: 'https://onelogin.com/trust/saml2/http-redirect/slo/4155000',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/saml/idps/:idpId',
    sValidator('param', z.object({ organizationId: z.string(), idpId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/saml/idps/:idpId',
    sValidator('param', z.object({ organizationId: z.string(), idpId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          x509certSha1Fingerprint: z
            .string()
            .meta({
              description:
                'Fingerprint (SHA1) of the SAML certificate provided by your Identity Provider (IdP). This will be used for encryption / validation.',
            })
            .exactOptional(),
          ssoLoginUrl: z
            .string()
            .meta({
              description:
                'Dashboard will redirect users to this URL to log in again when their sessions expire.',
            })
            .exactOptional(),
          sloLogoutUrl: z
            .string()
            .meta({ description: 'Dashboard will redirect users to this URL when they sign out.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              x509certSha1Fingerprint:
                '00:11:22:33:44:55:66:77:88:99:00:11:22:33:44:55:66:77:88:99',
              ssoLoginUrl:
                'https://onelogin.com/trust/saml2/http-post/sso/3de5f942-e7b8-4cb9-94e3-85828111158b',
              sloLogoutUrl: 'https://onelogin.com/trust/saml2/http-redirect/slo/4155000',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/saml/idps/:idpId',
    sValidator('param', z.object({ organizationId: z.string(), idpId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/samlRoles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          role: z.string().meta({ description: 'The role of the SAML administrator' }),
          orgAccess: z
            .string()
            .meta({
              description:
                "The privilege of the SAML administrator on the organization. Can be one of 'none', 'read-only', 'full' or 'enterprise' or a custom role in the format custom-role:ID:NAME.",
            }),
          tags: z
            .array(
              z.object({
                tag: z.string().meta({ description: 'The name of the tag' }),
                access: z
                  .string()
                  .meta({
                    description:
                      "The privilege of the SAML administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only' or a custom role in the format custom-role:ID.",
                  }),
              }),
            )
            .meta({ description: 'The list of tags that the SAML administrator has privileges on' })
            .exactOptional(),
          networks: z
            .array(
              z.object({
                id: z.string().meta({ description: 'The network ID' }),
                access: z
                  .string()
                  .meta({
                    description:
                      "The privilege of the SAML administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'ssid-admin', 'port-tags', 'switchport' or 'switch-port-manager' or a custom role in the format custom-role:ID.",
                  }),
              }),
            )
            .meta({
              description: 'The list of networks that the SAML administrator has privileges on',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              role: 'myrole',
              orgAccess: 'none',
              tags: [{ tag: 'west', access: 'read-only' }],
              networks: [{ id: 'N_24329156', access: 'full' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator('param', z.object({ organizationId: z.string(), samlRoleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator('param', z.object({ organizationId: z.string(), samlRoleId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          role: z
            .string()
            .meta({ description: 'The role of the SAML administrator' })
            .exactOptional(),
          orgAccess: z
            .string()
            .meta({
              description:
                "The privilege of the SAML administrator on the organization. Can be one of 'none', 'read-only', 'full' or 'enterprise' or a custom role in the format custom-role:ID:NAME.",
            })
            .exactOptional(),
          tags: z
            .array(
              z.object({
                tag: z.string().meta({ description: 'The name of the tag' }),
                access: z
                  .string()
                  .meta({
                    description:
                      "The privilege of the SAML administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only' or a custom role in the format custom-role:ID.",
                  }),
              }),
            )
            .meta({ description: 'The list of tags that the SAML administrator has privileges on' })
            .exactOptional(),
          networks: z
            .array(
              z.object({
                id: z.string().meta({ description: 'The network ID' }),
                access: z
                  .string()
                  .meta({
                    description:
                      "The privilege of the SAML administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'ssid-admin', 'port-tags', 'switchport' or 'switch-port-manager' or a custom role in the format custom-role:ID.",
                  }),
              }),
            )
            .meta({
              description: 'The list of networks that the SAML administrator has privileges on',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              role: 'myrole',
              orgAccess: 'none',
              tags: [{ tag: 'west', access: 'read-only' }],
              networks: [{ id: 'N_24329156', access: 'full' }],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator('param', z.object({ organizationId: z.string(), samlRoleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/connectors',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/connectors/batchDelete',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          items: z
            .array(
              z.object({ connectorId: z.string().meta({ description: 'Connector ID to delete' }) }),
            )
            .meta({ description: 'List of connectors to delete (maximum 20 items)' })
            .exactOptional(),
        })
        .meta({ examples: [{ items: [{ connectorId: '123' }] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/integrations',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          api: z
            .object({
              key: z
                .string()
                .meta({ description: 'The API key generated for the Secure Access org' }),
              secret: z
                .string()
                .meta({ description: 'The API secret generated for the Secure Access org' }),
            })
            .meta({ description: 'API credentials' }),
        })
        .meta({ examples: [{ api: { key: 'myApiKey', secret: 'myApiSecret' } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/integrations/:integrationId',
    sValidator('param', z.object({ organizationId: z.string(), integrationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/sase/integrations/:integrationId',
    sValidator('param', z.object({ organizationId: z.string(), integrationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/networks/eligible',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/regions',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        search: z.string().exactOptional(),
        status: z
          .enum([
            'bad NAT',
            'bad tunnel',
            'dormant',
            'good',
            'many bad tunnels',
            'no registry',
            'offline',
          ])
          .exactOptional(),
        siteId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/sites/attach',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          items: z
            .array(
              z.object({
                network: z
                  .object({
                    id: z.string().meta({ description: 'Network ID of the site to attach' }),
                  })
                  .meta({ description: 'Meraki SD-WAN Network to be attached.' }),
                region: z
                  .object({
                    slug: z
                      .string()
                      .meta({
                        description:
                          'Unique identifying slug for the region to attach the site in.',
                      }),
                  })
                  .meta({ description: 'Region metadata for the site.' }),
              }),
            )
            .meta({
              description:
                'List of Meraki SD-WAN sites with the associated regions to be attached.',
            }),
        })
        .meta({
          examples: [
            { items: [{ network: { id: 'N_1234567890' }, region: { slug: 'us-west-1' } }] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites/connectivity/history/bySite',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        siteIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        timespan: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites/connectivity/overview',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/sites/detach',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          items: z
            .array(
              z.object({
                siteId: z.string().meta({ description: 'Site IDs of the sites to detach' }),
              }),
            )
            .meta({ description: 'List of Secure Access sites to be detached.' })
            .exactOptional(),
        })
        .meta({ examples: [{ items: [{ siteId: '1234567890' }] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sase/sites/:siteId',
    sValidator('param', z.object({ organizationId: z.string(), siteId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          siteId: z.string().meta({ description: 'Site ID of the site to update' }).exactOptional(),
          routing: z
            .object({
              defaultRoute: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether the site has default route enabled' }),
                })
                .meta({ description: 'Default route configuration for the site' }),
            })
            .meta({ description: 'Routing configuration for the site' })
            .exactOptional(),
        })
        .meta({ examples: [{ siteId: '1234', routing: { defaultRoute: { enabled: true } } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/gateways/connections/latest',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        sensorSerials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/readings/history',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(604800),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metrics: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/readings/latest',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metrics: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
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
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/admins/roles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sm/admins/roles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'The name of the Limited Access Role' }),
          scope: z
            .enum(['all_tags', 'some', 'without_all_tags', 'without_some'])
            .meta({ description: 'The scope of the Limited Access Role' })
            .exactOptional(),
          tags: z
            .array(z.string())
            .meta({ description: 'The tags of the Limited Access Role' })
            .exactOptional(),
        })
        .meta({ examples: [{ name: 'sample name', scope: 'all_tags', tags: ['tag'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    sValidator('param', z.object({ organizationId: z.string(), roleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    sValidator('param', z.object({ organizationId: z.string(), roleId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the Limited Access Role' })
            .exactOptional(),
          scope: z
            .enum(['all_tags', 'some', 'without_all_tags', 'without_some'])
            .meta({ description: 'The scope of the Limited Access Role' })
            .exactOptional(),
          tags: z
            .array(z.string())
            .meta({ description: 'The tags of the Limited Access Role' })
            .exactOptional(),
        })
        .meta({ examples: [{ name: 'sample name', scope: 'all_tags', tags: ['tag'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    sValidator('param', z.object({ organizationId: z.string(), roleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/apnsCert',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sm/sentry/policies/assignments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          items: z
            .array(
              z.object({
                networkId: z.string().meta({ description: 'The Id of the Network' }),
                policies: z
                  .array(
                    z.object({
                      policyId: z
                        .string()
                        .meta({
                          description:
                            'The Sentry Policy Id, if updating an existing Sentry Policy',
                        })
                        .exactOptional(),
                      smNetworkId: z
                        .string()
                        .meta({ description: 'The Id of the Systems Manager Network' }),
                      scope: z
                        .enum(['all', 'none', 'withAll', 'withAny', 'withoutAll', 'withoutAny'])
                        .meta({ description: 'The scope of the Sentry Policy' }),
                      tags: z
                        .array(z.string())
                        .meta({ description: 'The tags for the Sentry Policy' }),
                      groupPolicyId: z.string().meta({ description: 'The Group Policy Id' }),
                    }),
                  )
                  .meta({ description: 'Array of Sentry Group Policies for the Network' })
                  .exactOptional(),
              }),
            )
            .meta({
              description: 'Sentry Group Policies for the Organization keyed by Network Id',
            }),
        })
        .meta({
          examples: [
            {
              items: [
                {
                  networkId: 'N_24329156',
                  policies: [
                    {
                      policyId: '1284392014819',
                      smNetworkId: 'N_24329156',
                      scope: 'withAny',
                      tags: ['tag1', 'tag2'],
                      groupPolicyId: '1284392014819',
                    },
                  ],
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/sentry/policies/assignments/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/vppAccounts',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/vppAccounts/:vppAccountId',
    sValidator('param', z.object({ organizationId: z.string(), vppAccountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/snmp',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/snmp',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          v2cEnabled: z
            .boolean()
            .meta({
              description:
                'Boolean indicating whether SNMP version 2c is enabled for the organization.',
            })
            .exactOptional(),
          v3Enabled: z
            .boolean()
            .meta({
              description:
                'Boolean indicating whether SNMP version 3 is enabled for the organization.',
            })
            .exactOptional(),
          v3AuthMode: z
            .enum(['MD5', 'SHA', 'SHA256', 'SHA384', 'SHA512'])
            .meta({
              description:
                "The SNMP version 3 authentication mode. Can be one of 'SHA', 'MD5', 'SHA256', 'SHA384', or 'SHA512'. MD5 is not supported in the Cisco Meraki US Government Region.",
            })
            .exactOptional(),
          v3AuthPass: z
            .string()
            .meta({
              description:
                'The SNMP version 3 authentication password. Must be at least 8 characters if specified.',
            })
            .exactOptional(),
          v3PrivMode: z
            .enum(['AES128', 'DES'])
            .meta({
              description: "The SNMP version 3 privacy mode. Can be either 'DES' or 'AES128'.",
            })
            .exactOptional(),
          v3PrivPass: z
            .string()
            .meta({
              description:
                'The SNMP version 3 privacy password. Must be at least 8 characters if specified.',
            })
            .exactOptional(),
          peerIps: z
            .array(z.string())
            .meta({
              description: 'The list of IPv4 addresses that are allowed to access the SNMP server.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              v2cEnabled: false,
              v3Enabled: true,
              v3AuthMode: 'SHA',
              v3AuthPass: 'password',
              v3PrivMode: 'AES128',
              v3PrivPass: 'password',
              peerIps: ['123.123.123.1'],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/spaces/integrate/status',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/spaces/integration/remove',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/splash/assets/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/splash/assets/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/splash/themes',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/splash/themes',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'theme name' }).exactOptional(),
          baseTheme: z.string().meta({ description: 'base theme id ' }).exactOptional(),
        })
        .meta({ examples: [{}] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/splash/themes/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/splash/themes/:themeIdentifier/assets',
    sValidator('param', z.object({ organizationId: z.string(), themeIdentifier: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'File name. Will overwrite files with same name.' })
            .exactOptional(),
          content: z
            .string()
            .meta({ description: 'a file containing the asset content' })
            .exactOptional(),
        })
        .meta({ examples: [{}] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/dailyConsumerMetrics/networks',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2764800),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/deviceCategories',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/deviceCategories/aggregated',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2764800),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/devices',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2764800),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/networks',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2764800),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/networks/aggregated',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2764800),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/switch/power/history',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(16070400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/appliances/byUtilization',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkTag: z.string().exactOptional(),
        deviceTag: z.string().exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ssidName: z.string().exactOptional(),
        usageUplink: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(1500).max(16070400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/applications/byUsage',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkTag: z.string().exactOptional(),
        device: z.string().exactOptional(),
        networkId: z.string().exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ssidName: z.string().exactOptional(),
        usageUplink: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(1500).max(16070400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/applications/categories/byUsage',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkTag: z.string().exactOptional(),
        deviceTag: z.string().exactOptional(),
        networkId: z.string().exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ssidName: z.string().exactOptional(),
        usageUplink: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(1500).max(16070400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/clients/byUsage',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkTag: z.string().exactOptional(),
        deviceTag: z.string().exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ssidName: z.string().exactOptional(),
        usageUplink: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(28800).max(16070400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/clients/manufacturers/byUsage',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkTag: z.string().exactOptional(),
        deviceTag: z.string().exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ssidName: z.string().exactOptional(),
        usageUplink: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(16070400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/devices/byUsage',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkTag: z.string().exactOptional(),
        deviceTag: z.string().exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ssidName: z.string().exactOptional(),
        usageUplink: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(28800).max(16070400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/devices/models/byUsage',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkTag: z.string().exactOptional(),
        deviceTag: z.string().exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ssidName: z.string().exactOptional(),
        usageUplink: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(28800).max(16070400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/networks/byStatus',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkTag: z.string().exactOptional(),
        deviceTag: z.string().exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ssidName: z.string().exactOptional(),
        usageUplink: z.string().exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/ssids/byUsage',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkTag: z.string().exactOptional(),
        deviceTag: z.string().exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ssidName: z.string().exactOptional(),
        usageUplink: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(28800).max(16070400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/switches/byEnergyUsage',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkTag: z.string().exactOptional(),
        deviceTag: z.string().exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ssidName: z.string().exactOptional(),
        usageUplink: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(1500).max(16070400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/switch/devices/clone',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          sourceSerial: z
            .string()
            .meta({
              description:
                'Serial number of the source switch (must be on a network not bound to a template)',
            }),
          targetSerials: z
            .array(z.string())
            .meta({
              description:
                'Array of serial numbers of one or more target switches (must be on a network not bound to a template)',
            }),
        })
        .meta({
          examples: [
            {
              sourceSerial: 'Q234-ABCD-5678',
              targetSerials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/bySwitch',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        configurationUpdatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        mac: z.string().exactOptional(),
        macs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        portProfileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serial: z.string().exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/clients/overview/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        configurationUpdatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        mac: z.string().exactOptional(),
        macs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        portProfileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serial: z.string().exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/overview',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(43200).max(16070400),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/statuses/bySwitch',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        configurationUpdatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        mac: z.string().exactOptional(),
        macs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        portProfileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serial: z.string().exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/topology/discovery/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        configurationUpdatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        mac: z.string().exactOptional(),
        macs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        portProfileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serial: z.string().exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/usage/history/byDevice/byInterval',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        interval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        configurationUpdatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
        mac: z.string().exactOptional(),
        macs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        portProfileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serial: z.string().exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/uplinks/statuses',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        iccids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/alertTypes',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        productType: z
          .enum([
            'appliance',
            'camera',
            'cellularGateway',
            'platform',
            'sensor',
            'sm',
            'switch',
            'wireless',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/callbacks/statuses/:callbackId',
    sValidator('param', z.object({ organizationId: z.string(), callbackId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/logs',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2592000),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/airMarshal/rules',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/airMarshal/settings/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/connections/impacted/byNetwork/bySsid',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(300).max(604800),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/overview/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        campusGatewayClusterIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(3600).max(604800),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        gatewayNetworkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        usageUnits: z.enum(['GB', 'KB', 'MB', 'TB']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/byNetwork/bySsid',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(3600).max(604800),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ssidIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ssidNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        gatewayNetworkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        usageUnits: z.enum(['GB', 'KB', 'MB', 'TB']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/bySsid',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(3600).max(604800),
          )
          .exactOptional(),
        ssidNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        gatewayNetworkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        usageUnits: z.enum(['GB', 'KB', 'MB', 'TB']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(7776000),
          )
          .exactOptional(),
        interval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(7776000),
          )
          .exactOptional(),
        interval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/history/byDevice/byInterval',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        interval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/history/byNetwork/byInterval',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        interval: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/ethernet/statuses',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byClient',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ssids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        bands: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        macs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(300).max(7776000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ssids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        bands: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(300).max(7776000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ssids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        bands: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().min(300).max(7776000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/power/mode/history',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(86400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        search: z.string().exactOptional(),
        sortBy: z
          .enum(['afterAction', 'createdAt', 'deploymentId', 'name', 'status'])
          .exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        deploymentType: z.enum(['deploy', 'replace']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          items: z
            .array(
              z.object({
                deploymentId: z
                  .string()
                  .meta({ description: 'zero touch deployment request identifier' })
                  .exactOptional(),
                devices: z
                  .object({
                    old: z
                      .object({
                        serial: z
                          .string()
                          .meta({ description: 'Serial number of the old device' })
                          .exactOptional(),
                        afterAction: z
                          .string()
                          .meta({ description: 'Action to be taken on the old device' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the old device' })
                          .exactOptional(),
                        model: z
                          .string()
                          .meta({ description: 'Model of the old device' })
                          .exactOptional(),
                        mac: z
                          .string()
                          .meta({ description: 'MAC address of the old device' })
                          .exactOptional(),
                        tags: z
                          .array(z.string())
                          .meta({ description: 'Tag(s) of the old device' })
                          .exactOptional(),
                        rfProfile: z
                          .object({
                            id: z
                              .string()
                              .meta({ description: 'ID of the RF profile' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Name of the RF profile' })
                              .exactOptional(),
                          })
                          .meta({ description: 'RF profile of the old device' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Old device' })
                      .exactOptional(),
                    new: z
                      .object({
                        serial: z
                          .string()
                          .meta({ description: 'Serial number of the new device' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({
                            description: 'Name of the new device or serial number if not named',
                          })
                          .exactOptional(),
                        model: z
                          .string()
                          .meta({ description: 'Model of the new device' })
                          .exactOptional(),
                        mac: z
                          .string()
                          .meta({ description: 'MAC address of the new device' })
                          .exactOptional(),
                        tags: z
                          .array(z.string())
                          .meta({ description: 'Tag(s) of the new device' })
                          .exactOptional(),
                        rfProfile: z
                          .object({
                            id: z
                              .string()
                              .meta({ description: 'ID of RfProfile for new device' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Name of RfProfile for new device' })
                              .exactOptional(),
                          })
                          .meta({ description: 'RF profile of the new device' })
                          .exactOptional(),
                      })
                      .meta({ description: 'New device' }),
                  })
                  .meta({ description: 'An array composed of old and new devices' }),
                status: z
                  .string()
                  .meta({
                    description:
                      'Status of the zero touch deployment request. enum = [ready, in progress, completed, failed]',
                  }),
                type: z
                  .string()
                  .meta({
                    description:
                      'Type of the zero touch deployment request. enum = [deploy, replace]',
                  }),
                network: z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'ID of the network the device is being added to' })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Name of the network the device is being added to' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Network information' })
                  .exactOptional(),
                createdAt: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'Timestamp of when the zero touch deployment request was created',
                  })
                  .exactOptional(),
                requestedAt: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'Timestamp of when the zero touch deployment request was created',
                  })
                  .exactOptional(),
                lastUpdatedAt: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'Timestamp of when the zero touch deployment request was last updated',
                  })
                  .exactOptional(),
                completedAt: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'Timestamp of when the zero touch deployment request was completed',
                  })
                  .exactOptional(),
                errors: z
                  .array(z.string())
                  .meta({ description: 'Array of error message(s) if any' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List of zero touch deployments to create' }),
          meta: z
            .object({
              counts: z
                .object({
                  items: z
                    .object({
                      total: z
                        .int()
                        .meta({ description: 'The total number of items in the dataset' })
                        .exactOptional(),
                      remaining: z
                        .int()
                        .meta({
                          description:
                            'The number of items in the dataset that are available on subsequent pages',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Counts relating to the paginated items' })
                    .exactOptional(),
                })
                .meta({ description: 'Counts relating to the paginated dataset' })
                .exactOptional(),
            })
            .meta({ description: 'Metadata relevant to the paginated dataset' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              items: [
                {
                  deploymentId: '1284392014819',
                  devices: {
                    old: {
                      serial: 'Q234-ABCD-5678',
                      afterAction: 'unclaim',
                      name: 'My AP',
                      model: 'MR34',
                      mac: '00:11:22:33:44:55',
                      tags: ['tag1', 'tag2'],
                      rfProfile: { id: '1284392014819', name: 'RF Profile Name' },
                    },
                    new: {
                      serial: 'Q234-ABCD-5678',
                      name: 'My AP',
                      model: 'CW9166I',
                      mac: '00:11:22:33:44:55',
                      tags: ['tag1', 'tag2'],
                      rfProfile: { id: '1284392014819', name: 'RF Profile Name' },
                    },
                  },
                  status: 'ready',
                  type: 'replace',
                  network: { id: 'N_24329156', name: 'Main Office' },
                  createdAt: '2018-02-11T00:00:00.090210Z',
                  requestedAt: '2018-02-11T00:00:00.090210Z',
                  lastUpdatedAt: '2018-02-11T00:00:00.090210Z',
                  completedAt: '2018-02-11T00:00:00.090210Z',
                  errors: ['error message1', 'error message2'],
                },
              ],
              meta: { counts: { items: { total: 20, remaining: 0 } } },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          items: z
            .array(
              z.object({
                deploymentId: z
                  .string()
                  .meta({ description: 'zero touch deployment request identifier' })
                  .exactOptional(),
                devices: z
                  .object({
                    old: z
                      .object({
                        serial: z
                          .string()
                          .meta({ description: 'Serial number of the old device' })
                          .exactOptional(),
                        afterAction: z
                          .string()
                          .meta({ description: 'Action to be taken on the old device' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'Name of the old device' })
                          .exactOptional(),
                        model: z
                          .string()
                          .meta({ description: 'Model of the old device' })
                          .exactOptional(),
                        mac: z
                          .string()
                          .meta({ description: 'MAC address of the old device' })
                          .exactOptional(),
                        tags: z
                          .array(z.string())
                          .meta({ description: 'Tag(s) of the old device' })
                          .exactOptional(),
                        rfProfile: z
                          .object({
                            id: z
                              .string()
                              .meta({ description: 'ID of the RF profile' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Name of the RF profile' })
                              .exactOptional(),
                          })
                          .meta({ description: 'RF profile of the old device' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Old device' })
                      .exactOptional(),
                    new: z
                      .object({
                        serial: z
                          .string()
                          .meta({ description: 'Serial number of the new device' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({
                            description: 'Name of the new device or serial number if not named',
                          })
                          .exactOptional(),
                        model: z
                          .string()
                          .meta({ description: 'Model of the new device' })
                          .exactOptional(),
                        mac: z
                          .string()
                          .meta({ description: 'MAC address of the new device' })
                          .exactOptional(),
                        tags: z
                          .array(z.string())
                          .meta({ description: 'Tag(s) of the new device' })
                          .exactOptional(),
                        rfProfile: z
                          .object({
                            id: z
                              .string()
                              .meta({ description: 'ID of RfProfile for new device' })
                              .exactOptional(),
                            name: z
                              .string()
                              .meta({ description: 'Name of RfProfile for new device' })
                              .exactOptional(),
                          })
                          .meta({ description: 'RF profile of the new device' })
                          .exactOptional(),
                      })
                      .meta({ description: 'New device' }),
                  })
                  .meta({ description: 'An array composed of old and new devices' }),
                status: z
                  .string()
                  .meta({
                    description:
                      'Status of the zero touch deployment request. enum = [ready, in progress, completed, failed]',
                  }),
                type: z
                  .string()
                  .meta({
                    description:
                      'Type of the zero touch deployment request. enum = [deploy, replace]',
                  }),
                network: z
                  .object({
                    id: z
                      .string()
                      .meta({ description: 'ID of the network the device is being added to' })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ description: 'Name of the network the device is being added to' })
                      .exactOptional(),
                  })
                  .meta({ description: 'Network information' })
                  .exactOptional(),
                createdAt: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'Timestamp of when the zero touch deployment request was created',
                  })
                  .exactOptional(),
                requestedAt: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description: 'Timestamp of when the zero touch deployment request was created',
                  })
                  .exactOptional(),
                lastUpdatedAt: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'Timestamp of when the zero touch deployment request was last updated',
                  })
                  .exactOptional(),
                completedAt: z.iso
                  .datetime({ offset: true })
                  .meta({
                    description:
                      'Timestamp of when the zero touch deployment request was completed',
                  })
                  .exactOptional(),
                errors: z
                  .array(z.string())
                  .meta({ description: 'Array of error message(s) if any' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'List of zero touch deployments to create' }),
          meta: z
            .object({
              counts: z
                .object({
                  items: z
                    .object({
                      total: z
                        .int()
                        .meta({ description: 'The total number of items in the dataset' })
                        .exactOptional(),
                      remaining: z
                        .int()
                        .meta({
                          description:
                            'The number of items in the dataset that are available on subsequent pages',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Counts relating to the paginated items' })
                    .exactOptional(),
                })
                .meta({ description: 'Counts relating to the paginated dataset' })
                .exactOptional(),
            })
            .meta({ description: 'Metadata relevant to the paginated dataset' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              items: [
                {
                  deploymentId: '1284392014819',
                  devices: {
                    old: {
                      serial: 'Q234-ABCD-5678',
                      afterAction: 'unclaim',
                      name: 'My AP',
                      model: 'MR34',
                      mac: '00:11:22:33:44:55',
                      tags: ['tag1', 'tag2'],
                      rfProfile: { id: '1284392014819', name: 'RF Profile Name' },
                    },
                    new: {
                      serial: 'Q234-ABCD-5678',
                      name: 'My AP',
                      model: 'CW9166I',
                      mac: '00:11:22:33:44:55',
                      tags: ['tag1', 'tag2'],
                      rfProfile: { id: '1284392014819', name: 'RF Profile Name' },
                    },
                  },
                  status: 'ready',
                  type: 'replace',
                  network: { id: 'N_24329156', name: 'Main Office' },
                  createdAt: '2018-02-11T00:00:00.090210Z',
                  requestedAt: '2018-02-11T00:00:00.090210Z',
                  lastUpdatedAt: '2018-02-11T00:00:00.090210Z',
                  completedAt: '2018-02-11T00:00:00.090210Z',
                  errors: ['error message1', 'error message2'],
                },
              ],
              meta: { counts: { items: { total: 20, remaining: 0 } } },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments/:deploymentId',
    sValidator('param', z.object({ organizationId: z.string(), deploymentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        certificateAuthorityIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          status: z
            .string()
            .meta({
              description:
                'The "status" to update the Certificate Authority to. Only valid option is "trusted".',
            })
            .exactOptional(),
          certificateAuthorityId: z
            .string()
            .meta({ description: 'The ID of the Certificate Authority to update.' })
            .exactOptional(),
        })
        .meta({ examples: [{ status: 'trusted', certificateAuthorityId: '1234' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities/crls',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        certificateAuthorityIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities/crls/deltas',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        certificateAuthorityIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/system/cpu/load/history',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(86400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/wirelessControllers/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        controllerSerials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/location/scanning/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/location/scanning/receivers',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/location/scanning/receivers',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          network: z
            .object({ id: z.string().meta({ description: 'Network ID' }) })
            .meta({ description: 'Add scanning API receiver for network' }),
          url: z.string().meta({ description: 'Receiver Url' }),
          version: z.string().meta({ description: 'Scanning API Version' }),
          radio: z
            .object({
              type: z.string().meta({ description: 'Radio Type whether WiFi or Bluetooth' }),
            })
            .meta({ description: 'Add scanning API Radio' }),
          sharedSecret: z.string().meta({ description: 'Secret Value for Receiver' }),
        })
        .meta({
          examples: [
            {
              network: { id: 'L_1234' },
              url: 'https://www.myreceiver.com',
              version: '3',
              radio: { type: 'Wi-Fi' },
              sharedSecret: 'mysecretvalue',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/location/scanning/receivers/:receiverId',
    sValidator('param', z.object({ organizationId: z.string(), receiverId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          url: z.string().meta({ description: 'Receiver Url' }).exactOptional(),
          version: z.string().meta({ description: 'Scanning API Version' }).exactOptional(),
          radio: z
            .object({
              type: z
                .string()
                .meta({ description: 'Radio Type whether WiFi or Bluetooth' })
                .exactOptional(),
            })
            .meta({ description: 'Add scanning API Radio' })
            .exactOptional(),
        })
        .meta({
          examples: [{ url: 'https://www.myreceiver.com', version: '3', radio: { type: 'Wi-Fi' } }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/location/scanning/receivers/:receiverId',
    sValidator('param', z.object({ organizationId: z.string(), receiverId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/mqtt/settings',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/mqtt/settings',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          network: z
            .object({ id: z.string().meta({ description: 'Network ID' }) })
            .meta({ description: 'Add MQTT Settings for network' }),
          mqtt: z
            .object({
              enabled: z.boolean().meta({ description: 'MQTT Enabled' }),
              topic: z.string().meta({ description: 'MQTT Topic' }).exactOptional(),
              messageFields: z
                .array(z.string())
                .meta({
                  description:
                    'Select fields to populate in MQTT messages. Valid types are: RSSI, AP MAC address, Client MAC address, Timestamp, Radio, Network ID, Beacon type, Raw payload, Client UUID, Client major value, Client minor value, Signal power, Band, Slot ID',
                })
                .exactOptional(),
              publishing: z
                .object({
                  frequency: z
                    .int()
                    .meta({
                      description:
                        'MQTT Publishing Frequency in seconds. Will be between 1 and 2147483647. Default is 1 second',
                    })
                    .exactOptional(),
                  qos: z
                    .union([z.literal(0), z.literal(1), z.literal(2)])
                    .meta({ description: 'MQTT Publishing QoS. Valid types are: 0, 1, 2' })
                    .exactOptional(),
                })
                .meta({ description: 'MQTT Publishing Settings' })
                .exactOptional(),
              broker: z
                .object({
                  name: z.string().meta({ description: 'Broker Config Name' }).exactOptional(),
                })
                .meta({ description: 'MQTT Broker Settings for network' })
                .exactOptional(),
            })
            .meta({ description: 'MQTT Settings for network' }),
          ble: z
            .object({
              enabled: z.boolean().meta({ description: 'BLE Enabled' }).exactOptional(),
              type: z
                .enum(['all', 'eddystone', 'ibeacon', 'unknown'])
                .meta({
                  description:
                    'BLE type of clients to publish telemetry. Valid types are: all, ibeacon, eddystone, unknown',
                })
                .exactOptional(),
              flush: z
                .object({
                  frequency: z
                    .int()
                    .meta({
                      description:
                        'BLE Flush frequency in seconds. Will be between 1 and 2147483647. Default is 60 seconds',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'BLE Flush frequency' })
                .exactOptional(),
              allowLists: z
                .object({
                  uuids: z
                    .array(z.string())
                    .meta({ description: 'Allowed UUID List' })
                    .exactOptional(),
                  macs: z
                    .array(z.string())
                    .meta({ description: 'Allowed MAC List' })
                    .exactOptional(),
                })
                .meta({ description: 'Allowed List for MAC and UUID' })
                .exactOptional(),
              hysteresis: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'BLE Hysteresis Enabled' })
                    .exactOptional(),
                  threshold: z
                    .int()
                    .meta({
                      description:
                        'BLE Threshold. Will be between 1 and 2147483647. Default is 1 second',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'BLE Hysteresis Settings for network' })
                .exactOptional(),
            })
            .meta({ description: 'MQTT BLE Settings for network' })
            .exactOptional(),
          wifi: z
            .object({
              enabled: z.boolean().meta({ description: 'Wi-Fi Enabled' }).exactOptional(),
              type: z
                .enum(['associated', 'visible'])
                .meta({ description: 'Wi-Fi client type. Valid types are: visible, associated' })
                .exactOptional(),
              flush: z
                .object({
                  frequency: z
                    .int()
                    .meta({
                      description:
                        'Wi-Fi Flush frequency in seconds. Will be between 1 and 2147483647. Default is 60 seconds',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'BLE Flush frequency' })
                .exactOptional(),
              allowLists: z
                .object({
                  macs: z
                    .array(z.string())
                    .meta({ description: 'Allowed MAC List' })
                    .exactOptional(),
                })
                .meta({ description: 'Allowed List for MAC and UUID' })
                .exactOptional(),
              hysteresis: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Wi-Fi Hysteresis Enabled ' })
                    .exactOptional(),
                  threshold: z
                    .int()
                    .meta({
                      description:
                        'Wi-Fi Threshold. Will be between 1 and 2147483647. Default is 1 second',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Wi-Fi Hysteresis Settings for network' })
                .exactOptional(),
            })
            .meta({ description: 'MQTT Wi-Fi Settings for network' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              network: { id: 'L_1234' },
              mqtt: {
                enabled: true,
                topic: 'Test Topic',
                messageFields: [
                  'RSSI',
                  'AP MAC address',
                  'Client MAC address',
                  'Timestamp',
                  'Radio',
                  'Network ID',
                  'Beacon type',
                  'Raw payload',
                  'Client UUID',
                  'Client major value',
                  'Client minor value',
                  'Signal power',
                  'Band',
                  'Slot ID',
                ],
                publishing: { frequency: 1, qos: 1 },
                broker: { name: 'My Broker' },
              },
              ble: {
                enabled: false,
                type: 'ibeacon',
                flush: { frequency: 60 },
                allowLists: { uuids: [], macs: [] },
                hysteresis: { enabled: true, threshold: 1 },
              },
              wifi: {
                enabled: false,
                type: 'associated',
                flush: { frequency: 60 },
                allowLists: { macs: [] },
                hysteresis: { enabled: false, threshold: 1 },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/radio/autoRf/channels/recalculate',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          networkIds: z
            .array(z.string())
            .meta({ description: 'A list of network ids (limit: 15).' }),
        })
        .meta({ examples: [{ networkIds: ['N_678910', 'L_12345'] }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/radio/overrides/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/radio/rrm/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sortOrder: z.enum(['ascending', 'descending']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/rfProfiles/assignments/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        productTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'appliance',
                'camera',
                'campusGateway',
                'cellularGateway',
                'secureConnect',
                'sensor',
                'switch',
                'systemsManager',
                'wireless',
                'wirelessController',
              ]),
            ),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
        mac: z.string().exactOptional(),
        serial: z.string().exactOptional(),
        model: z.string().exactOptional(),
        macs: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        models: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ssids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.union([
                  z.literal(0),
                  z.literal(1),
                  z.literal(2),
                  z.literal(3),
                  z.literal(4),
                  z.literal(5),
                  z.literal(6),
                  z.literal(7),
                  z.literal(8),
                  z.literal(9),
                  z.literal(10),
                  z.literal(11),
                  z.literal(12),
                  z.literal(13),
                  z.literal(14),
                ]),
              ),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          description: z
            .string()
            .meta({ description: 'The description of mac address' })
            .exactOptional(),
          client: z
            .object({ mac: z.string().meta({ description: 'L2 Isolation mac address' }) })
            .meta({ description: 'The client of allowlist' }),
          ssid: z
            .object({ number: z.int().meta({ description: 'The number of SSID' }) })
            .meta({ description: 'The SSID that allowlist belongs to' }),
          network: z
            .object({ id: z.string().meta({ description: 'The ID of network' }) })
            .meta({ description: 'The Network that allowlist belongs to' }),
        })
        .meta({
          examples: [
            {
              description: 'Example mac address',
              client: { mac: 'A1:B2:C3:D4:E5:F6' },
              ssid: { number: 2 },
              network: { id: 'N_123' },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries/:entryId',
    sValidator('param', z.object({ organizationId: z.string(), entryId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          description: z
            .string()
            .meta({ description: 'The description of mac address' })
            .exactOptional(),
          client: z
            .object({
              mac: z.string().meta({ description: 'L2 Isolation mac address' }).exactOptional(),
            })
            .meta({ description: 'The client of allowlist' })
            .exactOptional(),
        })
        .meta({
          examples: [{ description: 'Example mac address', client: { mac: 'A1:B2:C3:D4:E5:F6' } }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries/:entryId',
    sValidator('param', z.object({ organizationId: z.string(), entryId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/openRoaming/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeDisabledSsids: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/owe/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        sortBy: z.literal('name').exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        profileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/profiles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the SSID profile' }),
          precedence: z
            .object({
              radius: z
                .enum(['network', 'profile'])
                .meta({
                  description:
                    "Source of RADIUS configuration - 'profile' means profile-level config takes precedence, 'network' means SSID-level config takes precedence",
                })
                .exactOptional(),
            })
            .meta({ description: 'Precedence configuration for the SSID profile' })
            .exactOptional(),
          ssid: z
            .object({
              name: z.string().meta({ description: 'SSID name' }),
              advertisement: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether the SSID is advertised' })
                    .exactOptional(),
                })
                .meta({ description: 'SSID advertisement settings' })
                .exactOptional(),
              security: z
                .object({
                  mode: z
                    .enum([
                      '8021x-entra',
                      '8021x-google',
                      '8021x-localradius',
                      '8021x-meraki',
                      '8021x-radius',
                      'ipsk-with-radius',
                      'ipsk-with-radius-easy-psk',
                      'ipsk-without-radius',
                      'open',
                      'open-enhanced',
                      'open-with-radius',
                      'psk',
                    ])
                    .meta({ description: 'Security mode of the SSID' })
                    .exactOptional(),
                  protocol: z
                    .enum([
                      'WPA1 and WPA2',
                      'WPA2 only',
                      'WPA3 192-bit Security',
                      'WPA3 Transition Mode',
                      'WPA3 only',
                    ])
                    .meta({ description: 'Security protocol used by the SSID' })
                    .exactOptional(),
                  encryption: z
                    .object({
                      ciphers: z
                        .array(z.enum(['CCMP 128', 'GCMP 256']))
                        .meta({
                          description:
                            'Encryption ciphers used by the SSID (applicable for WPA3 only)',
                        })
                        .exactOptional(),
                      akms: z
                        .array(z.enum(['SAE', 'SAE-EXT']))
                        .meta({
                          description:
                            'Authentication key management systems used by the SSID (applicable for WPA3 only)',
                        })
                        .exactOptional(),
                      passphrase: z
                        .string()
                        .meta({ description: 'Passphrase for the SSID' })
                        .exactOptional(),
                      dot11w: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether 802.11w is enabled' })
                            .exactOptional(),
                          required: z
                            .boolean()
                            .meta({ description: 'Whether 802.11w is required' })
                            .exactOptional(),
                        })
                        .meta({ description: '802.11w settings' })
                        .exactOptional(),
                      dot11r: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether 802.11r is enabled' })
                            .exactOptional(),
                          adaptive: z
                            .boolean()
                            .meta({ description: 'Whether 802.11r is adaptive' })
                            .exactOptional(),
                        })
                        .meta({ description: '802.11r settings' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Encryption settings for the SSID' })
                    .exactOptional(),
                  identityPassphrase: z
                    .object({
                      personalNetwork: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether personal network is enabled' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Personal network settings' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Identity passphrase settings' })
                    .exactOptional(),
                })
                .meta({ description: 'Security settings for the SSID' })
                .exactOptional(),
              radius: z
                .object({
                  servers: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'RADIUS server ID' }).exactOptional(),
                      }),
                    )
                    .meta({ description: 'Organization RADIUS servers, ordered by priority' })
                    .exactOptional(),
                  accounting: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether RADIUS accounting is enabled' })
                        .exactOptional(),
                      updateInterval: z
                        .int()
                        .meta({ description: 'Update interval for RADIUS accounting' })
                        .exactOptional(),
                    })
                    .meta({ description: 'RADIUS accounting settings' })
                    .exactOptional(),
                  policies: z
                    .object({
                      failover: z
                        .object({
                          mode: z
                            .enum(['allow', 'deny'])
                            .meta({ description: 'Failover mode' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Failover policy' })
                        .exactOptional(),
                      loadBalancing: z
                        .object({
                          mode: z
                            .enum(['priority', 'round_robin'])
                            .meta({ description: 'Load balancing mode' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Load balancing policy' })
                        .exactOptional(),
                      fallback: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether fallback is enabled' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Fallback policy' })
                        .exactOptional(),
                      attribute: z
                        .enum([
                          'Airespace-ACL-Name',
                          'Aruba-User-Role',
                          'Filter-Id',
                          'Reply-Message',
                        ])
                        .meta({ description: 'RADIUS attribute for policies' })
                        .exactOptional(),
                    })
                    .meta({ description: 'RADIUS policies' })
                    .exactOptional(),
                  proxy: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether RADIUS proxy is enabled' })
                        .exactOptional(),
                    })
                    .meta({ description: 'RADIUS proxy settings' })
                    .exactOptional(),
                  testing: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether RADIUS testing is enabled' })
                        .exactOptional(),
                    })
                    .meta({ description: 'RADIUS testing settings' })
                    .exactOptional(),
                  identifiers: z
                    .object({
                      calledStation: z
                        .string()
                        .meta({ description: 'Called station identifier' })
                        .exactOptional(),
                      nas: z.string().meta({ description: 'NAS identifier' }).exactOptional(),
                    })
                    .meta({ description: 'RADIUS identifiers' })
                    .exactOptional(),
                  das: z
                    .object({
                      coa: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether CoA is enabled' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Change of Authorization settings' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Direct Access Server settings' })
                    .exactOptional(),
                  eapTimers: z
                    .object({
                      timeout: z
                        .int()
                        .meta({ description: 'General EAP timeout in seconds' })
                        .exactOptional(),
                      identity: z
                        .object({
                          maxRetries: z
                            .int()
                            .meta({ description: 'Maximum number of EAP retries' })
                            .exactOptional(),
                          timeout: z
                            .int()
                            .meta({ description: 'EAP timeout in seconds' })
                            .exactOptional(),
                        })
                        .meta({ description: 'EAP settings for identity requests' })
                        .exactOptional(),
                      maxRetries: z
                        .int()
                        .meta({ description: 'Maximum number of general EAP retries' })
                        .exactOptional(),
                      eapolKey: z
                        .object({
                          maxRetries: z
                            .int()
                            .meta({ description: 'Maximum number of EAPOL key retries.' })
                            .exactOptional(),
                          timeoutInMs: z
                            .int()
                            .meta({ description: 'EAPOL Key timeout in milliseconds.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'EAPOL Key settings' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Update the EAP timers settings' })
                    .exactOptional(),
                })
                .meta({ description: 'RADIUS settings for the SSID' })
                .exactOptional(),
              addressing: z
                .object({
                  mode: z.string().meta({ description: 'Addressing mode' }).exactOptional(),
                  bonjourForwarding: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether Bonjour forwarding is enabled' })
                        .exactOptional(),
                      rules: z
                        .array(
                          z.object({
                            description: z
                              .string()
                              .meta({ description: 'Description of the rule' })
                              .exactOptional(),
                            vlan: z
                              .object({ id: z.int().meta({ description: 'VLAN ID' }) })
                              .meta({ description: 'VLAN settings for the rule' }),
                            services: z
                              .array(
                                z.enum([
                                  'AFP',
                                  'AirPlay',
                                  'All Services',
                                  'Apple screen share',
                                  'BitTorrent',
                                  'Chromecast',
                                  'FTP',
                                  'Printers',
                                  'SSH',
                                  'Samba',
                                  'Scanners',
                                  'Spotify',
                                  'iChat',
                                  'iTunes',
                                ]),
                              )
                              .meta({ description: 'Services' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Bonjour forwarding rules' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Bonjour forwarding settings' })
                    .exactOptional(),
                  mdns: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'If true, mDNS is enabled for the SSID or cluster' })
                        .exactOptional(),
                      rules: z
                        .array(
                          z.object({
                            services: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Predefined or same-organization custom mDNS service keys',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'List of mDNS forwarding rules' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'mDNS gateway settings and rules for an SSID and cluster',
                    })
                    .exactOptional(),
                  radius: z
                    .object({
                      guest: z
                        .object({
                          vlan: z
                            .object({
                              enabled: z
                                .boolean()
                                .meta({ description: 'Whether guest VLAN is enabled' })
                                .exactOptional(),
                            })
                            .meta({ description: 'VLAN settings for guest networks' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Guest VLAN settings' })
                        .exactOptional(),
                      overrideVlanTag: z
                        .boolean()
                        .meta({ description: 'Whether to override VLAN tag' })
                        .exactOptional(),
                    })
                    .meta({ description: 'RADIUS addressing settings' })
                    .exactOptional(),
                })
                .meta({ description: 'Addressing settings for the SSID' })
                .exactOptional(),
              splash: z
                .object({
                  mode: z
                    .enum([
                      'cisco-ise',
                      'click-through',
                      'custom-radius',
                      'disabled',
                      'google-oauth',
                      'microsoft-entra-id',
                    ])
                    .meta({ description: 'Splash mode' })
                    .exactOptional(),
                  captivePortal: z
                    .object({
                      provider: z
                        .enum(['external', 'hosted'])
                        .meta({ description: 'Captive portal provider selection' })
                        .exactOptional(),
                      external: z
                        .object({
                          url: z
                            .string()
                            .meta({ description: 'External captive portal URL' })
                            .exactOptional(),
                        })
                        .meta({ description: 'External captive portal configuration' })
                        .exactOptional(),
                      hosted: z
                        .object({
                          theme: z
                            .object({
                              id: z
                                .string()
                                .meta({ description: 'Splash theme identifier' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Hosted theme' })
                            .exactOptional(),
                          language: z
                            .object({
                              code: z
                                .enum([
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
                                ])
                                .meta({ description: 'Language code' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Splash page language' })
                            .exactOptional(),
                          consent: z
                            .object({
                              required: z
                                .boolean()
                                .meta({ description: 'Whether users must provide consent' })
                                .exactOptional(),
                              message: z
                                .string()
                                .meta({ description: 'Consent message displayed to users' })
                                .exactOptional(),
                            })
                            .meta({ description: 'User consent settings' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Hosted splash configuration' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Captive portal configuration' })
                    .exactOptional(),
                  redirect: z
                    .object({
                      override: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({
                              description:
                                'Whether users will be redirected to a configured URL after completing the Splash or to the their originally requested URL ',
                            })
                            .exactOptional(),
                          url: z
                            .string()
                            .meta({
                              description:
                                'Custom URL where users will be redirected after completing the Splash',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Override settings for post-Splash redirection' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Post-Splash redirect settings' })
                    .exactOptional(),
                  timeout: z
                    .union([
                      z.literal(30),
                      z.literal(60),
                      z.literal(120),
                      z.literal(240),
                      z.literal(480),
                      z.literal(720),
                      z.literal(1080),
                      z.literal(1440),
                      z.literal(2880),
                      z.literal(5760),
                      z.literal(7200),
                      z.literal(10080),
                      z.literal(20160),
                      z.literal(43200),
                      z.literal(86400),
                      z.literal(129600),
                    ])
                    .meta({
                      description:
                        'Splash timeout in minutes. How often users must complete the Splash',
                    })
                    .exactOptional(),
                  auth: z
                    .object({
                      simultaneousLogins: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({
                              description:
                                'Allow the same credentials to be used on multiple devices simultaneously',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Simultaneous login settings' })
                        .exactOptional(),
                      oauth: z
                        .object({
                          domains: z
                            .array(z.string())
                            .meta({ description: 'Email domains allowed by OAuth' })
                            .exactOptional(),
                        })
                        .meta({ description: 'OAuth settings' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Authentication-related splash settings' })
                    .exactOptional(),
                  controllerUnreachable: z
                    .object({
                      mode: z
                        .enum(['default', 'open', 'restricted'])
                        .meta({
                          description:
                            'How authentication attempts are handled when the controller is unreachable',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Behavior when the Meraki Cloud Splash controller is unreachable',
                    })
                    .exactOptional(),
                  preAccess: z
                    .object({
                      mode: z
                        .enum(['allow-non-http', 'block-all'])
                        .meta({ description: 'Pre-access mode' })
                        .exactOptional(),
                      walledGarden: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({
                              description:
                                'Allow access to specific IP ranges and domains before Splash',
                            })
                            .exactOptional(),
                          ranges: z
                            .array(z.string())
                            .meta({
                              description:
                                'List of IP address ranges and domains accessible before Splash',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Walled garden settings' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Pre-access settings before splash completion' })
                    .exactOptional(),
                })
                .meta({ description: 'Splash settings for the SSID' })
                .exactOptional(),
            })
            .meta({ description: 'SSID configuration for the profile' }),
        })
        .meta({
          examples: [
            {
              name: 'Guest Profile',
              precedence: { radius: 'profile' },
              ssid: {
                name: 'SSID name',
                advertisement: { enabled: true },
                security: {
                  mode: 'psk',
                  protocol: 'WPA3 only',
                  encryption: {
                    ciphers: ['GCMP 256'],
                    akms: ['SAE', 'SAE-EXT'],
                    passphrase: 'example-passphrase',
                    dot11w: { enabled: true, required: true },
                    dot11r: { enabled: false, adaptive: false },
                  },
                  identityPassphrase: { personalNetwork: { enabled: true } },
                },
                radius: {
                  servers: [{ id: '1' }],
                  accounting: { enabled: true, updateInterval: 60 },
                  policies: {
                    failover: { mode: 'deny' },
                    loadBalancing: { mode: 'priority' },
                    fallback: { enabled: false },
                    attribute: 'Filter-Id',
                  },
                  proxy: { enabled: false },
                  testing: { enabled: true },
                  identifiers: { calledStation: '1', nas: 'some-nas-identifier' },
                  das: { coa: { enabled: true } },
                  eapTimers: {
                    timeout: 5,
                    identity: { maxRetries: 5, timeout: 5 },
                    maxRetries: 2,
                    eapolKey: { maxRetries: 2, timeoutInMs: 5000 },
                  },
                },
                addressing: {
                  mode: 'Bridge mode',
                  bonjourForwarding: {
                    enabled: true,
                    rules: [{ description: 'Desc', vlan: { id: 1 }, services: ['All Services'] }],
                  },
                  mdns: { enabled: true, rules: [{ services: ['airplay', 'custom_42'] }] },
                  radius: { guest: { vlan: { enabled: true } }, overrideVlanTag: false },
                },
                splash: {
                  mode: 'click-through',
                  captivePortal: {
                    provider: 'hosted',
                    external: { url: 'https://example.com/splash' },
                    hosted: {
                      theme: { id: 'c3ddcb4f16785ee747ab5ffc10867d6c8ea704be' },
                      language: { code: 'EN' },
                      consent: {
                        required: true,
                        message: 'By continuing, you agree to our terms and conditions.',
                      },
                    },
                  },
                  redirect: { override: { enabled: true, url: 'https://example.com/redirect' } },
                  timeout: 1440,
                  auth: {
                    simultaneousLogins: { enabled: false },
                    oauth: { domains: ['example.com', 'subdomain.example.com'] },
                  },
                  controllerUnreachable: { mode: 'default' },
                  preAccess: {
                    mode: 'block-all',
                    walledGarden: { enabled: true, ranges: ['192.168.1.0/24', '10.0.0.0/8'] },
                  },
                },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        ssidIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        profileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          profile: z
            .object({ id: z.string().meta({ description: 'SSID profile ID' }) })
            .meta({ description: 'SSID profile to assign' }),
          ssid: z
            .object({
              id: z.string().meta({ description: 'SSID ID' }).exactOptional(),
              number: z.int().meta({ description: 'SSID number' }).exactOptional(),
            })
            .meta({ description: 'SSID to assign the SSID profile to' }),
          network: z
            .object({ id: z.string().meta({ description: 'Network ID' }).exactOptional() })
            .meta({ description: 'Network containing the SSID (required if SSID number is used)' })
            .exactOptional(),
        })
        .meta({
          examples: [
            { profile: { id: '123' }, ssid: { id: '123', number: 1 }, network: { id: 'N_12345' } },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          ssid: z
            .object({
              id: z.string().meta({ description: 'SSID ID' }).exactOptional(),
              number: z.int().meta({ description: 'SSID number' }).exactOptional(),
            })
            .meta({ description: 'SSID to delete the SSID profile assignment of' }),
          network: z
            .object({ id: z.string().meta({ description: 'Network ID' }).exactOptional() })
            .meta({ description: 'Network containing the SSID (required if SSID number is used)' })
            .exactOptional(),
        })
        .meta({ examples: [{ ssid: { id: '123', number: 1 }, network: { id: 'N_12345' } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        profileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        networkGroupIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeAllNetworks: z.stringbool().exactOptional(),
        excludeProfileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sortBy: z.enum(['group', 'network']).exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        search: z.string().exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/overviews',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        name: z.string().exactOptional(),
        sortBy: z.enum(['attached', 'name']).exactOptional(),
        sortOrder: z.enum(['asc', 'desc']).exactOptional(),
        profileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(1),
          )
          .exactOptional(),
        ssidNumbers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                ),
              )
              .max(1),
          )
          .exactOptional(),
        attachable: z.stringbool().exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/ssids/profiles/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Name of the SSID profile' }).exactOptional(),
          ssid: z
            .object({
              name: z.string().meta({ description: 'SSID name' }).exactOptional(),
              advertisement: z
                .object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether the SSID is advertised' })
                    .exactOptional(),
                })
                .meta({ description: 'SSID advertisement settings' })
                .exactOptional(),
              security: z
                .object({
                  mode: z
                    .enum([
                      '8021x-entra',
                      '8021x-google',
                      '8021x-localradius',
                      '8021x-meraki',
                      '8021x-radius',
                      'ipsk-with-radius',
                      'ipsk-with-radius-easy-psk',
                      'ipsk-without-radius',
                      'open',
                      'open-enhanced',
                      'open-with-radius',
                      'psk',
                    ])
                    .meta({ description: 'Security mode of the SSID' })
                    .exactOptional(),
                  protocol: z
                    .enum([
                      'WPA1 and WPA2',
                      'WPA2 only',
                      'WPA3 192-bit Security',
                      'WPA3 Transition Mode',
                      'WPA3 only',
                    ])
                    .meta({ description: 'Security protocol used by the SSID' })
                    .exactOptional(),
                  encryption: z
                    .object({
                      ciphers: z
                        .array(z.enum(['CCMP 128', 'GCMP 256']))
                        .meta({
                          description:
                            'Encryption ciphers used by the SSID (applicable for WPA3 only)',
                        })
                        .exactOptional(),
                      akms: z
                        .array(z.enum(['SAE', 'SAE-EXT']))
                        .meta({
                          description:
                            'Authentication key management systems used by the SSID (applicable for WPA3 only)',
                        })
                        .exactOptional(),
                      passphrase: z
                        .string()
                        .meta({ description: 'Passphrase for the SSID' })
                        .exactOptional(),
                      dot11w: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether 802.11w is enabled' })
                            .exactOptional(),
                          required: z
                            .boolean()
                            .meta({ description: 'Whether 802.11w is required' })
                            .exactOptional(),
                        })
                        .meta({ description: '802.11w settings' })
                        .exactOptional(),
                      dot11r: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether 802.11r is enabled' })
                            .exactOptional(),
                          adaptive: z
                            .boolean()
                            .meta({ description: 'Whether 802.11r is adaptive' })
                            .exactOptional(),
                        })
                        .meta({ description: '802.11r settings' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Encryption settings for the SSID' })
                    .exactOptional(),
                  identityPassphrase: z
                    .object({
                      personalNetwork: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether personal network is enabled' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Personal network settings' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Identity passphrase settings' })
                    .exactOptional(),
                })
                .meta({ description: 'Security settings for the SSID' })
                .exactOptional(),
              radius: z
                .object({
                  servers: z
                    .array(
                      z.object({
                        id: z.string().meta({ description: 'RADIUS server ID' }).exactOptional(),
                      }),
                    )
                    .meta({ description: 'Organization RADIUS servers, ordered by priority' })
                    .exactOptional(),
                  accounting: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether RADIUS accounting is enabled' })
                        .exactOptional(),
                      updateInterval: z
                        .int()
                        .meta({ description: 'Update interval for RADIUS accounting' })
                        .exactOptional(),
                    })
                    .meta({ description: 'RADIUS accounting settings' })
                    .exactOptional(),
                  policies: z
                    .object({
                      failover: z
                        .object({
                          mode: z
                            .enum(['allow', 'deny'])
                            .meta({ description: 'Failover mode' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Failover policy' })
                        .exactOptional(),
                      loadBalancing: z
                        .object({
                          mode: z
                            .enum(['priority', 'round_robin'])
                            .meta({ description: 'Load balancing mode' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Load balancing policy' })
                        .exactOptional(),
                      fallback: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether fallback is enabled' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Fallback policy' })
                        .exactOptional(),
                      attribute: z
                        .enum([
                          'Airespace-ACL-Name',
                          'Aruba-User-Role',
                          'Filter-Id',
                          'Reply-Message',
                        ])
                        .meta({ description: 'RADIUS attribute for policies' })
                        .exactOptional(),
                    })
                    .meta({ description: 'RADIUS policies' })
                    .exactOptional(),
                  proxy: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether RADIUS proxy is enabled' })
                        .exactOptional(),
                    })
                    .meta({ description: 'RADIUS proxy settings' })
                    .exactOptional(),
                  testing: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether RADIUS testing is enabled' })
                        .exactOptional(),
                    })
                    .meta({ description: 'RADIUS testing settings' })
                    .exactOptional(),
                  identifiers: z
                    .object({
                      calledStation: z
                        .string()
                        .meta({ description: 'Called station identifier' })
                        .exactOptional(),
                      nas: z.string().meta({ description: 'NAS identifier' }).exactOptional(),
                    })
                    .meta({ description: 'RADIUS identifiers' })
                    .exactOptional(),
                  das: z
                    .object({
                      coa: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({ description: 'Whether CoA is enabled' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Change of Authorization settings' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Direct Access Server settings' })
                    .exactOptional(),
                  eapTimers: z
                    .object({
                      timeout: z
                        .int()
                        .meta({ description: 'General EAP timeout in seconds' })
                        .exactOptional(),
                      identity: z
                        .object({
                          maxRetries: z
                            .int()
                            .meta({ description: 'Maximum number of EAP retries' })
                            .exactOptional(),
                          timeout: z
                            .int()
                            .meta({ description: 'EAP timeout in seconds' })
                            .exactOptional(),
                        })
                        .meta({ description: 'EAP settings for identity requests' })
                        .exactOptional(),
                      maxRetries: z
                        .int()
                        .meta({ description: 'Maximum number of general EAP retries' })
                        .exactOptional(),
                      eapolKey: z
                        .object({
                          maxRetries: z
                            .int()
                            .meta({ description: 'Maximum number of EAPOL key retries.' })
                            .exactOptional(),
                          timeoutInMs: z
                            .int()
                            .meta({ description: 'EAPOL Key timeout in milliseconds.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'EAPOL Key settings' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Update the EAP timers settings' })
                    .exactOptional(),
                })
                .meta({ description: 'RADIUS settings for the SSID' })
                .exactOptional(),
              addressing: z
                .object({
                  bonjourForwarding: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether Bonjour forwarding is enabled' })
                        .exactOptional(),
                      rules: z
                        .array(
                          z.object({
                            description: z
                              .string()
                              .meta({ description: 'Description of the rule' })
                              .exactOptional(),
                            vlan: z
                              .object({ id: z.int().meta({ description: 'VLAN ID' }) })
                              .meta({ description: 'VLAN settings for the rule' }),
                            services: z
                              .array(
                                z.enum([
                                  'AFP',
                                  'AirPlay',
                                  'All Services',
                                  'Apple screen share',
                                  'BitTorrent',
                                  'Chromecast',
                                  'FTP',
                                  'Printers',
                                  'SSH',
                                  'Samba',
                                  'Scanners',
                                  'Spotify',
                                  'iChat',
                                  'iTunes',
                                ]),
                              )
                              .meta({ description: 'Services' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Bonjour forwarding rules' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Bonjour forwarding settings' })
                    .exactOptional(),
                  mdns: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'If true, mDNS is enabled for the SSID or cluster' })
                        .exactOptional(),
                      rules: z
                        .array(
                          z.object({
                            services: z
                              .array(z.string())
                              .meta({
                                description:
                                  'Predefined or same-organization custom mDNS service keys',
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'List of mDNS forwarding rules' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'mDNS gateway settings and rules for an SSID and cluster',
                    })
                    .exactOptional(),
                  radius: z
                    .object({
                      guest: z
                        .object({
                          vlan: z
                            .object({
                              enabled: z
                                .boolean()
                                .meta({ description: 'Whether guest VLAN is enabled' })
                                .exactOptional(),
                            })
                            .meta({ description: 'VLAN settings for guest networks' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Guest VLAN settings' })
                        .exactOptional(),
                      overrideVlanTag: z
                        .boolean()
                        .meta({ description: 'Whether to override VLAN tag' })
                        .exactOptional(),
                    })
                    .meta({ description: 'RADIUS addressing settings' })
                    .exactOptional(),
                })
                .meta({ description: 'Addressing settings for the SSID' })
                .exactOptional(),
              splash: z
                .object({
                  mode: z
                    .enum([
                      'cisco-ise',
                      'click-through',
                      'custom-radius',
                      'disabled',
                      'google-oauth',
                      'microsoft-entra-id',
                    ])
                    .meta({ description: 'Splash mode' })
                    .exactOptional(),
                  captivePortal: z
                    .object({
                      provider: z
                        .enum(['external', 'hosted'])
                        .meta({ description: 'Captive portal provider selection' })
                        .exactOptional(),
                      external: z
                        .object({
                          url: z
                            .string()
                            .meta({ description: 'External captive portal URL' })
                            .exactOptional(),
                        })
                        .meta({ description: 'External captive portal configuration' })
                        .exactOptional(),
                      hosted: z
                        .object({
                          theme: z
                            .object({
                              id: z
                                .string()
                                .meta({ description: 'Splash theme identifier' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Hosted theme' })
                            .exactOptional(),
                          language: z
                            .object({
                              code: z
                                .enum([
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
                                ])
                                .meta({ description: 'Language code' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Splash page language' })
                            .exactOptional(),
                          consent: z
                            .object({
                              required: z
                                .boolean()
                                .meta({ description: 'Whether users must provide consent' })
                                .exactOptional(),
                              message: z
                                .string()
                                .meta({ description: 'Consent message displayed to users' })
                                .exactOptional(),
                            })
                            .meta({ description: 'User consent settings' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Hosted splash configuration' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Captive portal configuration' })
                    .exactOptional(),
                  redirect: z
                    .object({
                      override: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({
                              description:
                                'Whether users will be redirected to a configured URL after completing the Splash or to the their originally requested URL ',
                            })
                            .exactOptional(),
                          url: z
                            .string()
                            .meta({
                              description:
                                'Custom URL where users will be redirected after completing the Splash',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Override settings for post-Splash redirection' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Post-Splash redirect settings' })
                    .exactOptional(),
                  timeout: z
                    .union([
                      z.literal(30),
                      z.literal(60),
                      z.literal(120),
                      z.literal(240),
                      z.literal(480),
                      z.literal(720),
                      z.literal(1080),
                      z.literal(1440),
                      z.literal(2880),
                      z.literal(5760),
                      z.literal(7200),
                      z.literal(10080),
                      z.literal(20160),
                      z.literal(43200),
                      z.literal(86400),
                      z.literal(129600),
                    ])
                    .meta({
                      description:
                        'Splash timeout in minutes. How often users must complete the Splash',
                    })
                    .exactOptional(),
                  auth: z
                    .object({
                      simultaneousLogins: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({
                              description:
                                'Allow the same credentials to be used on multiple devices simultaneously',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Simultaneous login settings' })
                        .exactOptional(),
                      oauth: z
                        .object({
                          domains: z
                            .array(z.string())
                            .meta({ description: 'Email domains allowed by OAuth' })
                            .exactOptional(),
                        })
                        .meta({ description: 'OAuth settings' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Authentication-related splash settings' })
                    .exactOptional(),
                  controllerUnreachable: z
                    .object({
                      mode: z
                        .enum(['default', 'open', 'restricted'])
                        .meta({
                          description:
                            'How authentication attempts are handled when the controller is unreachable',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Behavior when the Meraki Cloud Splash controller is unreachable',
                    })
                    .exactOptional(),
                  preAccess: z
                    .object({
                      mode: z
                        .enum(['allow-non-http', 'block-all'])
                        .meta({ description: 'Pre-access mode' })
                        .exactOptional(),
                      walledGarden: z
                        .object({
                          enabled: z
                            .boolean()
                            .meta({
                              description:
                                'Allow access to specific IP ranges and domains before Splash',
                            })
                            .exactOptional(),
                          ranges: z
                            .array(z.string())
                            .meta({
                              description:
                                'List of IP address ranges and domains accessible before Splash',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Walled garden settings' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Pre-access settings before splash completion' })
                    .exactOptional(),
                })
                .meta({ description: 'Splash settings for the SSID' })
                .exactOptional(),
            })
            .meta({ description: 'SSID configuration for the profile' })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              name: 'Guest Profile',
              ssid: {
                name: 'SSID name',
                advertisement: { enabled: true },
                security: {
                  mode: 'psk',
                  protocol: 'WPA3 only',
                  encryption: {
                    ciphers: ['GCMP 256'],
                    akms: ['SAE', 'SAE-EXT'],
                    passphrase: 'example-passphrase',
                    dot11w: { enabled: true, required: true },
                    dot11r: { enabled: false, adaptive: false },
                  },
                  identityPassphrase: { personalNetwork: { enabled: true } },
                },
                radius: {
                  servers: [{ id: '1' }],
                  accounting: { enabled: true, updateInterval: 60 },
                  policies: {
                    failover: { mode: 'deny' },
                    loadBalancing: { mode: 'priority' },
                    fallback: { enabled: false },
                    attribute: 'Filter-Id',
                  },
                  proxy: { enabled: false },
                  testing: { enabled: true },
                  identifiers: { calledStation: '1', nas: 'some-nas-identifier' },
                  das: { coa: { enabled: true } },
                  eapTimers: {
                    timeout: 5,
                    identity: { maxRetries: 5, timeout: 5 },
                    maxRetries: 2,
                    eapolKey: { maxRetries: 2, timeoutInMs: 5000 },
                  },
                },
                addressing: {
                  bonjourForwarding: {
                    enabled: true,
                    rules: [{ description: 'Desc', vlan: { id: 1 }, services: ['All Services'] }],
                  },
                  mdns: { enabled: true, rules: [{ services: ['airplay', 'custom_42'] }] },
                  radius: { guest: { vlan: { enabled: true } }, overrideVlanTag: false },
                },
                splash: {
                  mode: 'click-through',
                  captivePortal: {
                    provider: 'hosted',
                    external: { url: 'https://example.com/splash' },
                    hosted: {
                      theme: { id: 'c3ddcb4f16785ee747ab5ffc10867d6c8ea704be' },
                      language: { code: 'EN' },
                      consent: {
                        required: true,
                        message: 'By continuing, you agree to our terms and conditions.',
                      },
                    },
                  },
                  redirect: { override: { enabled: true, url: 'https://example.com/redirect' } },
                  timeout: 1440,
                  auth: {
                    simultaneousLogins: { enabled: false },
                    oauth: { domains: ['example.com', 'subdomain.example.com'] },
                  },
                  controllerUnreachable: { mode: 'default' },
                  preAccess: {
                    mode: 'block-all',
                    walledGarden: { enabled: true, ranges: ['192.168.1.0/24', '10.0.0.0/8'] },
                  },
                },
              },
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/profiles/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/statuses/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        bssids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        hideDisabled: z.stringbool().exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/byNetwork',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/devices',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        isEnrolled: z.stringbool().exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/zigbee/devices/:id',
    sValidator('param', z.object({ organizationId: z.string(), id: z.string() })),
    sValidator(
      'json',
      z
        .object({
          enrolled: z
            .boolean()
            .meta({ description: 'Parameter to enroll or unenroll the zigbee devices' }),
          channel: z
            .string()
            .meta({ description: 'The new channel for the zigbee device' })
            .exactOptional(),
        })
        .meta({ examples: [{ enrolled: true, channel: '11' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/zigbee/disenrollments',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          doorLockIds: z
            .array(z.string())
            .meta({ description: 'A list of Meraki door lock ids to disenroll from the device' })
            .exactOptional(),
        })
        .meta({ examples: [{}] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/disenrollments/:disenrollmentId',
    sValidator('param', z.object({ organizationId: z.string(), disenrollmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/doorLocks',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serial: z.string().exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/zigbee/doorLocks/:doorLockId',
    sValidator('param', z.object({ organizationId: z.string(), doorLockId: z.string() })),
    sValidator(
      'json',
      z
        .object({
          name: z.string().meta({ description: 'Door lock name to update' }).exactOptional(),
        })
        .meta({ examples: [{ name: 'door #123' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/availabilities/changeHistory',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/clients/overview/history/byDevice/byInterval',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
        resolution: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/connections',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        controllerSerials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/statuses/changeHistory/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeInterfacesWithoutChanges: z.stringbool().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/usage/history/byInterval',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/statuses/changeHistory/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        includeInterfacesWithoutChanges: z.stringbool().exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/usage/history/byInterval',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/packets/overview/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        names: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(86400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/usage/history/byInterval',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        names: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/redundancy/failover/history',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/redundancy/statuses',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/system/utilization/history/byInterval',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        t0: z.string().exactOptional(),
        t1: z.string().exactOptional(),
        timespan: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32().max(2678400),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/overview/byDevice',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'query',
      z.object({
        networkIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        serials: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        perPage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        startingAfter: z.string().exactOptional(),
        endingBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
