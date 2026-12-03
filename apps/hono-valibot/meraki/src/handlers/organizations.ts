import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the organization')),
          management: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  details: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          name: v.pipe(v.string(), v.description('Name of management data')),
                          value: v.pipe(v.string(), v.description('Value of management data')),
                        }),
                      ),
                    ),
                    v.description('Details related to organization management, possibly empty'),
                  ),
                }),
              ),
              v.description("Information about the organization's management system"),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              name: 'My organization',
              management: { details: [{ name: 'MSP ID', value: '123456' }] },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the organization')),
            management: v.pipe(
              v.partial(
                v.object({
                  details: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          name: v.pipe(v.string(), v.description('Name of management data')),
                          value: v.pipe(v.string(), v.description('Value of management data')),
                        }),
                      ),
                    ),
                    v.description('Details related to organization management, possibly empty'),
                  ),
                }),
              ),
              v.description("Information about the organization's management system"),
            ),
            api: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('If true, enable the access to the Cisco Meraki Dashboard API'),
                  ),
                }),
              ),
              v.description('API-specific settings'),
            ),
            privacy: v.pipe(
              v.object({}),
              v.description('Privacy-related settings for the organization.'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              name: 'My organization',
              management: { details: [{ name: 'MSP ID', value: '123456' }] },
              api: { enabled: true },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/actionBatches',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          sortOrder: v.picklist(['ascending', 'descending']),
          status: v.picklist(['completed', 'failed', 'pending']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/actionBatches',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          confirmed: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
              ),
            ),
          ),
          synchronous: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
              ),
            ),
          ),
          actions: v.pipe(
            v.array(
              v.object({
                resource: v.pipe(
                  v.string(),
                  v.description('Unique identifier for the resource to be acted on'),
                ),
                operation: v.pipe(v.string(), v.description('The operation to be used')),
                body: v.pipe(v.optional(v.object({}), {}), v.description('The body of the action')),
              }),
            ),
            v.description(
              "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
            ),
          ),
          callback: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  url: v.pipe(
                    v.string(),
                    v.description(
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                    ),
                  ),
                  sharedSecret: v.pipe(
                    v.string(),
                    v.description(
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                    ),
                  ),
                  httpServer: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                          ),
                        ),
                      }),
                    ),
                    v.description('The webhook receiver used for the callback webhook.'),
                  ),
                  payloadTemplate: v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                          ),
                        ),
                      }),
                    ),
                    v.description('The payload template of the webhook used for the callback'),
                  ),
                }),
              ),
              v.description(
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              ),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator('param', v.object({ organizationId: v.string(), actionBatchId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator('param', v.object({ organizationId: v.string(), actionBatchId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            confirmed: v.pipe(
              v.boolean(),
              v.description(
                'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
              ),
            ),
            synchronous: v.pipe(
              v.boolean(),
              v.description(
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ confirmed: true, synchronous: false }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator('param', v.object({ organizationId: v.string(), actionBatchId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/acls',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/acls',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the adaptive policy ACL')),
          description: v.pipe(
            v.optional(v.string(), ''),
            v.description('Description of the adaptive policy ACL'),
          ),
          rules: v.pipe(
            v.array(
              v.object({
                policy: v.pipe(
                  v.picklist(['allow', 'deny']),
                  v.description("'allow' or 'deny' traffic specified by this rule."),
                ),
                protocol: v.pipe(
                  v.picklist(['any', 'icmp', 'tcp', 'udp']),
                  v.description("The type of protocol (must be 'tcp', 'udp', 'icmp' or 'any')."),
                ),
                srcPort: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Source port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                    ),
                  ),
                ),
                dstPort: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      "Destination port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                    ),
                  ),
                ),
                log: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'If enabled, when this rule is hit an entry will be logged to the event log\n',
                    ),
                  ),
                ),
                tcpEstablished: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      "If enabled, means TCP connection with this node must be established.\nCan only be enabled when policy protocol is 'allow tcp'\n",
                    ),
                  ),
                ),
              }),
            ),
            v.description('An ordered array of the adaptive policy ACL rules.'),
          ),
          ipVersion: v.pipe(
            v.picklist(['any', 'ipv4', 'ipv6']),
            v.description("IP version of adpative policy ACL. One of: 'any', 'ipv4' or 'ipv6'"),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/acls/:aclId',
    sValidator('param', v.object({ organizationId: v.string(), aclId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/acls/:aclId',
    sValidator('param', v.object({ organizationId: v.string(), aclId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('Name of the adaptive policy ACL')),
            description: v.pipe(
              v.string(),
              v.description('Description of the adaptive policy ACL'),
            ),
            rules: v.pipe(
              v.array(
                v.object({
                  policy: v.pipe(
                    v.picklist(['allow', 'deny']),
                    v.description("'allow' or 'deny' traffic specified by this rule."),
                  ),
                  protocol: v.pipe(
                    v.picklist(['any', 'icmp', 'tcp', 'udp']),
                    v.description("The type of protocol (must be 'tcp', 'udp', 'icmp' or 'any')."),
                  ),
                  srcPort: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        "Source port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                      ),
                    ),
                  ),
                  dstPort: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        "Destination port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                      ),
                    ),
                  ),
                  log: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'If enabled, when this rule is hit an entry will be logged to the event log\n',
                      ),
                    ),
                  ),
                  tcpEstablished: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        "If enabled, means TCP connection with this node must be established.\nCan only be enabled when policy protocol is 'allow tcp'\n",
                      ),
                    ),
                  ),
                }),
              ),
              v.description(
                'An ordered array of the adaptive policy ACL rules. An empty array will clear the rules.',
              ),
            ),
            ipVersion: v.pipe(
              v.picklist(['any', 'ipv4', 'ipv6']),
              v.description("IP version of adpative policy ACL. One of: 'any', 'ipv4' or 'ipv6'"),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/adaptivePolicy/acls/:aclId',
    sValidator('param', v.object({ organizationId: v.string(), aclId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/groups',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/groups',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the group')),
          sgt: v.pipe(v.pipe(v.number(), v.integer()), v.description('SGT value of the group')),
          description: v.optional(
            v.pipe(v.string(), v.description('Description of the group (default: "")')),
          ),
          policyObjects: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('The ID of the policy object')),
                    name: v.pipe(v.string(), v.description('The name of the policy object')),
                  }),
                ),
              ),
              v.description(
                "The policy objects that belong to this group; traffic from addresses specified by these policy objects will be tagged with this group's SGT value if no other tagging scheme is being used (each requires one unique attribute) (default: [])",
              ),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/groups/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/groups/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('Name of the group')),
            sgt: v.pipe(v.pipe(v.number(), v.integer()), v.description('SGT value of the group')),
            description: v.pipe(v.string(), v.description('Description of the group')),
            policyObjects: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('The ID of the policy object')),
                    name: v.pipe(v.string(), v.description('The name of the policy object')),
                  }),
                ),
              ),
              v.description(
                "The policy objects that belong to this group; traffic from addresses specified by these policy objects will be tagged with this group's SGT value if no other tagging scheme is being used (each requires one unique attribute)",
              ),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/adaptivePolicy/groups/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/overview',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/policies',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/policies',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          sourceGroup: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('The ID of the source adaptive policy group')),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the source adaptive policy group'),
                ),
                sgt: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The SGT of the source adaptive policy group'),
                ),
              }),
            ),
            v.description('The source adaptive policy group (requires one unique attribute)'),
          ),
          destinationGroup: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The ID of the destination adaptive policy group'),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the destination adaptive policy group'),
                ),
                sgt: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The SGT of the destination adaptive policy group'),
                ),
              }),
            ),
            v.description('The destination adaptive policy group (requires one unique attribute)'),
          ),
          acls: v.optional(
            v.pipe(
              v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('The ID of the adaptive policy ACL')),
                    name: v.pipe(v.string(), v.description('The name of the adaptive policy ACL')),
                  }),
                ),
              ),
              v.description(
                'An ordered array of adaptive policy ACLs (each requires one unique attribute) that apply to this policy (default: [])',
              ),
            ),
          ),
          lastEntryRule: v.optional(
            v.pipe(
              v.picklist(['allow', 'default', 'deny']),
              v.description('The rule to apply if there is no matching ACL (default: "default")'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/policies/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/policies/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            sourceGroup: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of the source adaptive policy group'),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the source adaptive policy group'),
                  ),
                  sgt: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The SGT of the source adaptive policy group'),
                  ),
                }),
              ),
              v.description('The source adaptive policy group (requires one unique attribute)'),
            ),
            destinationGroup: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of the destination adaptive policy group'),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the destination adaptive policy group'),
                  ),
                  sgt: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The SGT of the destination adaptive policy group'),
                  ),
                }),
              ),
              v.description(
                'The destination adaptive policy group (requires one unique attribute)',
              ),
            ),
            acls: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    id: v.pipe(v.string(), v.description('The ID of the adaptive policy ACL')),
                    name: v.pipe(v.string(), v.description('The name of the adaptive policy ACL')),
                  }),
                ),
              ),
              v.description(
                'An ordered array of adaptive policy ACLs (each requires one unique attribute) that apply to this policy',
              ),
            ),
            lastEntryRule: v.pipe(
              v.picklist(['allow', 'default', 'deny']),
              v.description('The rule to apply if there is no matching ACL'),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/adaptivePolicy/policies/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/settings',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/settings',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            enabledNetworks: v.pipe(
              v.array(v.string()),
              v.description('List of network IDs with adaptive policy enabled'),
            ),
          }),
        ),
        v.metadata({
          examples: [{ enabledNetworks: ['L_11111111', 'L_22222222', 'N_33333333', 'L_44444444'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/admins',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/admins',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          email: v.pipe(
            v.string(),
            v.description(
              'The email of the dashboard administrator. This attribute can not be updated.',
            ),
          ),
          name: v.pipe(v.string(), v.description('The name of the dashboard administrator')),
          orgAccess: v.pipe(
            v.picklist(['enterprise', 'full', 'none', 'read-only']),
            v.description(
              "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
            ),
          ),
          tags: v.optional(
            v.pipe(
              v.array(
                v.object({
                  tag: v.pipe(v.string(), v.description('The name of the tag')),
                  access: v.pipe(
                    v.picklist(['full', 'guest-ambassador', 'monitor-only', 'read-only']),
                    v.description(
                      "The privilege of the dashboard administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only'",
                    ),
                  ),
                }),
              ),
              v.description('The list of tags that the dashboard administrator has privileges on'),
            ),
          ),
          networks: v.optional(
            v.pipe(
              v.array(
                v.object({
                  id: v.pipe(v.string(), v.description('The network ID')),
                  access: v.pipe(
                    v.string(),
                    v.description(
                      "The privilege of the dashboard administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'switchport' or 'switch-port-manager'",
                    ),
                  ),
                  packetCaptureAllowed: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'True if admin has access to the packet capture utility. Only allowed if switch-port-manager or switchport is the access value',
                      ),
                    ),
                  ),
                  switchPortTags: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Switch port tags the admin will have access to. Only allowed if switch-port-manager or switchport is the access value',
                      ),
                    ),
                  ),
                }),
              ),
              v.description(
                'The list of networks that the dashboard administrator has privileges on',
              ),
            ),
          ),
          authenticationMethod: v.optional(
            v.pipe(
              v.literal('Email'),
              v.description(
                "No longer used as of Cisco SecureX end-of-life. Can be one of 'Email'. The default is Email authentication.",
              ),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/admins/:adminId',
    sValidator('param', v.object({ organizationId: v.string(), adminId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the dashboard administrator')),
            orgAccess: v.pipe(
              v.picklist(['enterprise', 'full', 'none', 'read-only']),
              v.description(
                "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
              ),
            ),
            tags: v.pipe(
              v.array(
                v.object({
                  tag: v.pipe(v.string(), v.description('The name of the tag')),
                  access: v.pipe(
                    v.picklist(['full', 'guest-ambassador', 'monitor-only', 'read-only']),
                    v.description(
                      "The privilege of the dashboard administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only'",
                    ),
                  ),
                }),
              ),
              v.description('The list of tags that the dashboard administrator has privileges on'),
            ),
            networks: v.pipe(
              v.array(
                v.object({
                  id: v.pipe(v.string(), v.description('The network ID')),
                  access: v.pipe(
                    v.string(),
                    v.description(
                      "The privilege of the dashboard administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'switchport' or 'switch-port-manager'",
                    ),
                  ),
                  packetCaptureAllowed: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'True if admin has access to the packet capture utility. Only allowed if switch-port-manager or switchport is the access value',
                      ),
                    ),
                  ),
                  switchPortTags: v.optional(
                    v.pipe(
                      v.array(v.string()),
                      v.description(
                        'Switch port tags the admin will have access to. Only allowed if switch-port-manager or switchport is the access value',
                      ),
                    ),
                  ),
                }),
              ),
              v.description(
                'The list of networks that the dashboard administrator has privileges on',
              ),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/admins/:adminId',
    sValidator('param', v.object({ organizationId: v.string(), adminId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/alerts/profiles',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/alerts/profiles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          type: v.pipe(
            v.picklist([
              'appOutage',
              'voipJitter',
              'voipMos',
              'voipPacketLoss',
              'wanLatency',
              'wanPacketLoss',
              'wanStatus',
              'wanUtilization',
            ]),
            v.description('The alert type'),
          ),
          alertCondition: v.pipe(
            v.partial(
              v.object({
                duration: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The total duration in seconds that the threshold should be crossed before alerting',
                  ),
                ),
                window: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The look back period in seconds for sensing the alert'),
                ),
                bit_rate_bps: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The threshold the metric must cross to be valid for alerting. Used only for WAN Utilization alerts.',
                  ),
                ),
                loss_ratio: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The threshold the metric must cross to be valid for alerting. Used only for Packet Loss alerts.',
                  ),
                ),
                latency_ms: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The threshold the metric must cross to be valid for alerting. Used only for WAN Latency alerts.',
                  ),
                ),
                jitter_ms: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The threshold the metric must cross to be valid for alerting. Used only for VoIP Jitter alerts.',
                  ),
                ),
                mos: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description(
                    'The threshold the metric must drop below to be valid for alerting. Used only for VoIP MOS alerts.',
                  ),
                ),
                interface: v.pipe(
                  v.picklist(['cellular', 'wan1', 'wan2', 'wan3', 'wan4']),
                  v.description(
                    'The uplink observed for the alert.  interface must be one of the following: wan1, wan2, wan3, cellular, wan4',
                  ),
                ),
              }),
            ),
            v.description('The conditions that determine if the alert triggers'),
          ),
          recipients: v.pipe(
            v.partial(
              v.object({
                emails: v.pipe(
                  v.array(v.string()),
                  v.description('A list of emails that will receive information about the alert'),
                ),
                httpServerIds: v.pipe(
                  v.array(v.string()),
                  v.description(
                    'A list base64 encoded urls of webhook endpoints that will receive information about the alert',
                  ),
                ),
              }),
            ),
            v.description('List of recipients that will recieve the alert.'),
          ),
          networkTags: v.pipe(
            v.array(v.string()),
            v.description('Networks with these tags will be monitored for the alert'),
          ),
          description: v.optional(
            v.pipe(v.string(), v.description('User supplied description of the alert')),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/alerts/profiles/:alertConfigId',
    sValidator('param', v.object({ organizationId: v.string(), alertConfigId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(v.boolean(), v.description('Is the alert config enabled')),
            type: v.pipe(
              v.picklist([
                'appOutage',
                'voipJitter',
                'voipMos',
                'voipPacketLoss',
                'wanLatency',
                'wanPacketLoss',
                'wanStatus',
                'wanUtilization',
              ]),
              v.description('The alert type'),
            ),
            alertCondition: v.pipe(
              v.partial(
                v.object({
                  duration: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The total duration in seconds that the threshold should be crossed before alerting',
                    ),
                  ),
                  window: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The look back period in seconds for sensing the alert'),
                  ),
                  bit_rate_bps: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The threshold the metric must cross to be valid for alerting. Used only for WAN Utilization alerts.',
                    ),
                  ),
                  loss_ratio: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description(
                      'The threshold the metric must cross to be valid for alerting. Used only for Packet Loss alerts.',
                    ),
                  ),
                  latency_ms: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The threshold the metric must cross to be valid for alerting. Used only for WAN Latency alerts.',
                    ),
                  ),
                  jitter_ms: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'The threshold the metric must cross to be valid for alerting. Used only for VoIP Jitter alerts.',
                    ),
                  ),
                  mos: v.pipe(
                    v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                    v.description(
                      'The threshold the metric must drop below to be valid for alerting. Used only for VoIP MOS alerts.',
                    ),
                  ),
                  interface: v.pipe(
                    v.picklist(['cellular', 'wan1', 'wan2', 'wan3', 'wan4']),
                    v.description(
                      'The uplink observed for the alert.  interface must be one of the following: wan1, wan2, wan3, cellular, wan4',
                    ),
                  ),
                }),
              ),
              v.description('The conditions that determine if the alert triggers'),
            ),
            recipients: v.pipe(
              v.partial(
                v.object({
                  emails: v.pipe(
                    v.array(v.string()),
                    v.description('A list of emails that will receive information about the alert'),
                  ),
                  httpServerIds: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'A list base64 encoded urls of webhook endpoints that will receive information about the alert',
                    ),
                  ),
                }),
              ),
              v.description('List of recipients that will recieve the alert.'),
            ),
            networkTags: v.pipe(
              v.array(v.string()),
              v.description('Networks with these tags will be monitored for the alert'),
            ),
            description: v.pipe(
              v.string(),
              v.description('User supplied description of the alert'),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/alerts/profiles/:alertConfigId',
    sValidator('param', v.object({ organizationId: v.string(), alertConfigId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          sortOrder: v.picklist(['ascending', 'descending']),
          status: v.picklist(['active', 'error', 'pending', 'success']),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2592000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(2592000),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines/jobs',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          pipelineIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          status: v.picklist([
            'complete',
            'deferred',
            'failed',
            'new',
            'ready',
            'running',
            'scheduled',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines/jobs/overviews/byPipeline',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          pipelineIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          adminId: v.string(),
          path: v.string(),
          method: v.picklist(['DELETE', 'GET', 'POST', 'PUT']),
          responseCode: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sourceIp: v.string(),
          userAgent: v.string(),
          version: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
          operationIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview/responseCodes/byInterval',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          interval: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          version: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
          operationIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sourceIps: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          adminIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          userAgent: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/l3',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/ports/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          interfaces: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.description('The interface name of the port')),
                  slot: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                    v.description('The slot of the port'),
                  ),
                  subslot: v.pipe(
                    v.pipe(
                      v.unknown(),
                      v.transform((input) => (input === 'null' ? null : input)),
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                        ),
                      ),
                    ),
                    v.description('The subslot of the port'),
                  ),
                  number: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.description('The number of the port'),
                  ),
                }),
              ),
            ),
          ),
          numbers: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/ports/profiles/assignments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/ports/transceivers/readings/history/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2592000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2592000),
          ),
          interval: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          portIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/redundancy/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/profiles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          profileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({ name: v.pipe(v.string(), v.description('Name of profile')) }),
        v.metadata({ examples: [{ name: 'Default profile' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          profileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments/bulkCreate',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          items: v.pipe(
            v.array(
              v.partial(
                v.object({
                  network: v.pipe(
                    v.partial(
                      v.object({ id: v.pipe(v.string(), v.description('ID of the network')) }),
                    ),
                    v.description('The network attached to the profile'),
                  ),
                  profile: v.pipe(
                    v.partial(
                      v.object({ id: v.pipe(v.string(), v.description('ID of the profile')) }),
                    ),
                    v.description('The profile the network is attached to'),
                  ),
                }),
              ),
            ),
            v.description('List containing the network ID and Profile ID'),
          ),
        }),
        v.metadata({
          examples: [{ items: [{ network: { id: 'N_123456' }, profile: { id: '1234' } }] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments/bulkDelete',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          items: v.pipe(
            v.array(
              v.partial(
                v.object({
                  assignmentId: v.pipe(v.string(), v.description('ID of the assignment')),
                }),
              ),
            ),
            v.description('List containing the assignment ID'),
          ),
        }),
        v.metadata({ examples: [{ items: [{ assignmentId: '123456' }] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/local/profiles/:profileId',
    sValidator('param', v.object({ organizationId: v.string(), profileId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({ name: v.pipe(v.string(), v.description('Name of profile')) }),
        v.metadata({ examples: [{ name: 'Default profile' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/local/profiles/:profileId',
    sValidator('param', v.object({ organizationId: v.string(), profileId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/records',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          profileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/records',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          hostname: v.pipe(v.string(), v.description('Hostname for the DNS record')),
          address: v.pipe(v.string(), v.description('IP for the DNS record')),
          profile: v.pipe(
            v.object({ id: v.pipe(v.string(), v.description('Profile ID')) }),
            v.description('The profile the DNS record is associated with'),
          ),
        }),
        v.metadata({
          examples: [{ hostname: 'www.test.com', address: '10.1.1.0', profile: { id: '1' } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/local/records/:recordId',
    sValidator('param', v.object({ organizationId: v.string(), recordId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            hostname: v.pipe(v.string(), v.description('Hostname for the DNS record')),
            address: v.pipe(v.string(), v.description('IP for the DNS record')),
            profile: v.pipe(
              v.partial(v.object({ id: v.pipe(v.string(), v.description('Profile ID')) })),
              v.description('The profile the DNS record is associated with'),
            ),
          }),
        ),
        v.metadata({
          examples: [{ hostname: 'www.test.com', address: '10.1.1.0', profile: { id: '1' } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/local/records/:recordId',
    sValidator('param', v.object({ organizationId: v.string(), recordId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/split/profiles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          profileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('Name of profile')),
          hostnames: v.pipe(
            v.array(v.string()),
            v.description(
              'The hostname patterns to match for redirection. For more information on Split DNS hostname pattern formatting, please consult the Split DNS KB.',
            ),
          ),
          nameservers: v.pipe(
            v.object({
              addresses: v.pipe(
                v.array(v.string()),
                v.description(
                  'The nameserver address(es) to use for redirection. A maximum of one address is supported.',
                ),
              ),
            }),
            v.description('Contains the nameserver information for redirection.'),
          ),
        }),
        v.metadata({
          examples: [
            {
              name: 'Default profile',
              hostnames: ['*.test1.com', '*.test2.com'],
              nameservers: { addresses: ['12.1.10.1'] },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          profileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments/bulkCreate',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          items: v.pipe(
            v.array(
              v.partial(
                v.object({
                  network: v.pipe(
                    v.partial(
                      v.object({ id: v.pipe(v.string(), v.description('ID of the network')) }),
                    ),
                    v.description('The network attached to the profile'),
                  ),
                  profile: v.pipe(
                    v.partial(
                      v.object({ id: v.pipe(v.string(), v.description('ID of the profile')) }),
                    ),
                    v.description('The profile the network is attached to'),
                  ),
                }),
              ),
            ),
            v.description('List containing the network ID and Profile ID'),
          ),
        }),
        v.metadata({
          examples: [{ items: [{ network: { id: 'N_123456' }, profile: { id: '1234' } }] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments/bulkDelete',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          items: v.pipe(
            v.array(
              v.partial(
                v.object({
                  assignmentId: v.pipe(v.string(), v.description('ID of the assignment')),
                }),
              ),
            ),
            v.description('List containing the assignment ID'),
          ),
        }),
        v.metadata({ examples: [{ items: [{ assignmentId: '123456' }] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/split/profiles/:profileId',
    sValidator('param', v.object({ organizationId: v.string(), profileId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('Name of profile')),
            hostnames: v.pipe(
              v.array(v.string()),
              v.description(
                'The hostname patterns to match for redirection. For more information on Split DNS hostname pattern formatting, please consult the Split DNS KB.',
              ),
            ),
            nameservers: v.pipe(
              v.partial(
                v.object({
                  addresses: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'The nameserver address(es) to use for redirection. A maximum of one address is supported.',
                    ),
                  ),
                }),
              ),
              v.description('Contains the nameserver information for redirection.'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              name: 'Default profile',
              hostnames: ['*.test1.com', '*.test2.com'],
              nameservers: { addresses: ['12.1.10.1'] },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/split/profiles/:profileId',
    sValidator('param', v.object({ organizationId: v.string(), profileId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/firewall/multicastForwarding/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/interfaces/packets/overviews/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 1209600 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(1209600),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/routing/vrfs/settings',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/routing/vrfs/settings',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          enabled: v.pipe(
            v.boolean(),
            v.description('Boolean indicating whether VRFs are enabled for the organization.'),
          ),
        }),
        v.metadata({ examples: [{ enabled: false }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/events',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 31536000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(31536000),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          sortOrder: v.picklist(['ascending', 'descending']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/httpsInspection/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/httpsi',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/httpsi/certificates',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          contents: v.pipe(
            v.string(),
            v.description(
              'The private key and certificate used to inspect HTTPS traffic. The certificate must be in .pem format.',
            ),
          ),
          serials: v.pipe(
            v.array(v.string()),
            v.description(
              'Serial numbers of the security appliances that will receive the new HTTPS certificate for HTTPS Inspection',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              contents:
                '---BEGIN PRIVATE KEY---\nhello world\n---END PRIVATE KEY---\n---BEGIN CERTIFICATE---\nhello world\n---END CERTIFICATE---\n',
              serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          allowedRules: v.pipe(
            v.array(
              v.object({
                ruleId: v.pipe(
                  v.string(),
                  v.description(
                    'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
                  ),
                ),
                message: v.optional(
                  v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
                    ),
                  ),
                ),
              }),
            ),
            v.description('Sets a list of specific SNORT signatures to allow'),
          ),
        }),
        v.metadata({
          examples: [
            {
              allowedRules: [
                { ruleId: 'meraki:intrusion/snort/GID/01/SID/688', message: 'SQL sa login failed' },
              ],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/policies',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          mode: v.picklist(['base', 'intrusion']),
          policyIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            policy: v.pipe(
              v.object({
                name: v.pipe(v.string(), v.description('Display name for the policy')),
                description: v.optional(
                  v.pipe(v.nullable(v.string()), v.description('Description of the policy')),
                ),
                basePolicy: v.pipe(
                  v.object({
                    id: v.pipe(
                      v.string(),
                      v.description('Identifier of the base policy the intrusion rules extend'),
                    ),
                  }),
                  v.description('Base policy metadata'),
                ),
              }),
              v.description('Attributes for the intrusion policy'),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/policies/overviews',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          policyIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId',
    sValidator('param', v.object({ organizationId: v.string(), policyId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          policy: v.pipe(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('Display name for the policy')),
                description: v.pipe(
                  v.nullable(v.string()),
                  v.description('Description of the policy'),
                ),
                basePolicy: v.pipe(
                  v.nullable(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Identifier for the base policy the intrusion rules extend.',
                          ),
                        ),
                      }),
                    ),
                  ),
                  v.description('Base policy metadata'),
                ),
              }),
            ),
            v.description('Attributes for the intrusion policy'),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId',
    sValidator('param', v.object({ organizationId: v.string(), policyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/overrides/declare',
    sValidator('param', v.object({ organizationId: v.string(), policyId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          mode: v.optional(
            v.pipe(
              v.picklist(['complete', 'partial']),
              v.description(
                'Controls how the configuration payload in the request body is applied to the resource. This parameter dictates the declarative mode:\n\n* **`complete`**: The request body represents the entire desired configuration for this resource. Any existing configurations that are not included in the payload will be removed.\n* **`partial` (default)**: The request body contains only the configurations to be created or modified. Existing configurations that are not specified in the payload will be preserved.\n',
              ),
            ),
          ),
          recursive: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Controls how the configuration payload in the request body applies to the rule group hierarchy. When true, the API applies each declared override to the rule group itself and its descendants unless the payload explicitly sets a descendant override. When false (default), the API applies overrides only to the rule groups listed in the payload.\n',
              ),
            ),
          ),
          items: v.pipe(
            v.array(
              v.object({
                group: v.pipe(
                  v.object({
                    id: v.pipe(v.string(), v.description('Identifier of the rule group')),
                  }),
                  v.description('Rule group reference'),
                ),
                security: v.pipe(
                  v.object({
                    level: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Security level override'),
                    ),
                  }),
                  v.description('Security metadata'),
                ),
              }),
            ),
            v.description('Desired overrides state'),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/:ruleGroupId/override',
    sValidator(
      'param',
      v.object({ organizationId: v.string(), policyId: v.string(), ruleGroupId: v.string() }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          override: v.pipe(
            v.object({
              security: v.pipe(
                v.object({
                  level: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Security level override'),
                  ),
                }),
                v.description('Security metadata'),
              ),
            }),
            v.description('Attributes for the override for a rule group in a intrusion policy'),
          ),
        }),
        v.metadata({ examples: [{ override: { security: { level: 3 } } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/:ruleGroupId/override',
    sValidator(
      'param',
      v.object({ organizationId: v.string(), policyId: v.string(), ruleGroupId: v.string() }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          override: v.pipe(
            v.object({
              security: v.pipe(
                v.object({
                  level: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Security level override'),
                  ),
                }),
                v.description('Security metadata'),
              ),
            }),
            v.description('Attributes for the override for a rule group in a intrusion policy'),
          ),
        }),
        v.metadata({ examples: [{ override: { security: { level: 3 } } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/overrides/declare',
    sValidator('param', v.object({ organizationId: v.string(), policyId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          mode: v.optional(
            v.pipe(
              v.picklist(['complete', 'partial']),
              v.description(
                "Controls how the configuration payload in the request body is applied to the resource. This parameter dictates the declarative mode:\n\n* **`complete`**: The request body represents the entire desired configuration for this resource. Any existing configurations that are not included in the payload will be removed. This effectively performs a full replacement or overwrite of the resource's configuration.\n* **`partial` (default)**: The request body contains only the configurations to be created or modified. Existing configurations that are not specified in the payload will be preserved. This performs a merge or partial update, applying only the changes specified.\n",
              ),
            ),
          ),
          items: v.pipe(
            v.array(
              v.object({
                rule: v.pipe(
                  v.object({ id: v.pipe(v.string(), v.description('Identifier of the IPS rule')) }),
                  v.description('IPS rule reference'),
                ),
                action: v.pipe(
                  v.picklist(['alert', 'block', 'disable', 'drop', 'log', 'pass', 'reset']),
                  v.description('Override action'),
                ),
              }),
            ),
            v.description('Desired overrides state'),
          ),
        }),
        v.metadata({
          examples: [
            { mode: 'partial', items: [{ rule: { id: 'ntd-ips-rule-123' }, action: 'disable' }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/:ruleId/override',
    sValidator(
      'param',
      v.object({ organizationId: v.string(), policyId: v.string(), ruleId: v.string() }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          override: v.pipe(
            v.object({
              action: v.pipe(
                v.picklist(['alert', 'block', 'disable', 'drop', 'log', 'pass', 'reset']),
                v.description('Override action'),
              ),
            }),
            v.description('Override attributes'),
          ),
        }),
        v.metadata({ examples: [{ override: { action: 'disable' } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/:ruleId/override',
    sValidator(
      'param',
      v.object({ organizationId: v.string(), policyId: v.string(), ruleId: v.string() }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          override: v.pipe(
            v.object({
              action: v.pipe(
                v.picklist(['alert', 'block', 'disable', 'drop', 'log', 'pass', 'reset']),
                v.description('Override action for the rule'),
              ),
            }),
            v.description('Rule override to create'),
          ),
        }),
        v.metadata({ examples: [{ override: { action: 'disable' } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          policyIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          parentRuleGroupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overrides',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          policyIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overrides/:overrideId',
    sValidator('param', v.object({ organizationId: v.string(), overrideId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overviews',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          policyIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          parentRuleGroupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/rules',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          policyIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          parentRuleGroupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/rules/overrides',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          policyIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/rules/overrides/:overrideId',
    sValidator('param', v.object({ organizationId: v.string(), overrideId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/trafficShaping/vpnExclusions/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplink/statuses',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          iccids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/nat/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          interfaces: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/statuses/overview',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/usage/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 1209600 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(1209600),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/siteToSite/ipsec/peers/slas',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/siteToSite/ipsec/peers/slas',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            items: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.description('SLA policy name')),
                    uri: v.pipe(v.string(), v.description('Endpoint for testing SLA')),
                  }),
                ),
              ),
              v.description('List of IPsec SLA policies'),
            ),
          }),
        ),
        v.metadata({
          examples: [{ items: [{ name: 'sla policy', uri: 'http://checkthisendpoint.com' }] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/stats',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/statuses',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/thirdPartyVPNPeers',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/thirdPartyVPNPeers',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          peers: v.pipe(
            v.array(
              v.object({
                peerId: v.optional(v.pipe(v.string(), v.description('The ID of the IPsec peer'))),
                name: v.pipe(v.string(), v.description('The name of the VPN peer')),
                publicIp: v.optional(
                  v.pipe(v.string(), v.description('[optional] The public IP of the VPN peer')),
                ),
                publicHostname: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('[optional] The public hostname of the VPN peer'),
                  ),
                ),
                privateSubnets: v.pipe(
                  v.array(v.string()),
                  v.description('The list of the private subnets of the VPN peer'),
                ),
                localId: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      '[optional] The local ID is used to identify the MX to the peer. This will apply to all MXs this peer applies to.',
                    ),
                  ),
                ),
                remoteId: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
                    ),
                  ),
                ),
                ipsecPolicies: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        ikeCipherAlgo: v.pipe(
                          v.array(v.picklist(['aes128', 'aes192', 'aes256', 'des', 'tripledes'])),
                          v.description(
                            "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                          ),
                        ),
                        ikeAuthAlgo: v.pipe(
                          v.array(v.picklist(['md5', 'sha1', 'sha256'])),
                          v.description(
                            "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                          ),
                        ),
                        ikePrfAlgo: v.pipe(
                          v.array(v.picklist(['default', 'prfmd5', 'prfsha1', 'prfsha256'])),
                          v.description(
                            "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                          ),
                        ),
                        ikeDiffieHellmanGroup: v.pipe(
                          v.array(v.string()),
                          v.description(
                            "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                          ),
                        ),
                        ikeLifetime: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The lifetime of the Phase 1 SA in seconds.'),
                        ),
                        childCipherAlgo: v.pipe(
                          v.array(
                            v.picklist(['aes128', 'aes192', 'aes256', 'des', 'null', 'tripledes']),
                          ),
                          v.description(
                            "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                          ),
                        ),
                        childAuthAlgo: v.pipe(
                          v.array(v.picklist(['md5', 'sha1', 'sha256'])),
                          v.description(
                            "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                          ),
                        ),
                        childPfsGroup: v.pipe(
                          v.array(v.string()),
                          v.description(
                            "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                          ),
                        ),
                        childLifetime: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The lifetime of the Phase 2 SA in seconds.'),
                        ),
                      }),
                    ),
                    v.description(
                      'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
                    ),
                  ),
                ),
                ipsecPoliciesPreset: v.optional(
                  v.pipe(
                    v.picklist([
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
                    ]),
                    v.description(
                      "One of the following available presets: 'default (insecure)', 'secure', 'aws (insecure)', 'aws_v2', 'azure (insecure)', 'azure_v2', 'umbrella (insecure)', 'umbrella_v2', 'umbrella (deprecated)', 'zscaler (insecure)', 'zscaler_v2'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
                    ),
                  ),
                ),
                slaPolicy: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(v.string(), v.description('The ID of the SLA policy')),
                      }),
                    ),
                    v.description(
                      '[optional] Information about the SLA policy to be applied to the peer',
                    ),
                  ),
                ),
                secret: v.pipe(v.string(), v.description('The shared secret with the VPN peer')),
                ikeVersion: v.pipe(
                  v.optional(v.picklist(['1', '2']), '1'),
                  v.description(
                    "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
                  ),
                ),
                networkTags: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
                    ),
                  ),
                ),
                network: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        ids: v.pipe(
                          v.array(v.string()),
                          v.description('[optional] A list of network IDs.'),
                        ),
                      }),
                    ),
                    v.description(
                      '[optional] A list of network Names and IDs that will connect with this peer. Supported only for MX 19.1 and above.',
                    ),
                  ),
                ),
                isRouteBased: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      '[optional] If true, the VPN peer is route-based. If not included, the default is false. Supported only for MX 19.1 and above.',
                    ),
                  ),
                ),
                ebgpNeighbor: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        neighborIp: v.pipe(
                          v.string(),
                          v.description('IPv4/IPv6 address of the neighbor'),
                        ),
                        ipVersion: v.pipe(
                          v.union([v.literal(4), v.literal(6)]),
                          v.description('The IP version of the neighbor'),
                        ),
                        remoteAsNumber: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Remote ASN of the neighbor. The remote ASN must be an integer between 1 and 4294967295.',
                          ),
                        ),
                        ebgpHoldTimer: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'The eBGP hold timer in seconds for each neighbor. The eBGP hold timer must be an integer between 12 and 240.',
                          ),
                        ),
                        ebgpMultihop: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Configure this if the neighbor is not adjacent. The eBGP multi-hop must be an integer between 1 and 255.',
                          ),
                        ),
                        sourceIp: v.pipe(v.string(), v.description('Source IP of eBGP neighbor')),
                        vrf: v.pipe(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.description(
                                'VRF ID for the Catalyst BGP neighbor. Use 0 for the default VRF.',
                              ),
                            ),
                            name: v.optional(
                              v.pipe(
                                v.string(),
                                v.description('VRF name for the Catalyst BGP neighbor.'),
                              ),
                            ),
                          }),
                          v.description(
                            'The VRF associated with the BGP neighbor. Required for Catalyst BGP peers, including an explicit default VRF (id 0); optional for existing MX peers, which use the default VRF when omitted.',
                          ),
                        ),
                        pathPrepend: v.pipe(
                          v.array(v.pipe(v.number(), v.integer())),
                          v.description(
                            'Prepends the AS_PATH BGP Attribute associated with routes received from the remote peer. Configurable value of ASNs to prepend. Length of the array may not exceed 10, and each ASN in the array must be an integer between 1 and 4294967295. AS_PATH is 4th in the decision tree when identical routes from multiple peers exist.',
                          ),
                        ),
                        multiExitDiscriminator: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Configures the local metric associated with routes received from the remote peer. Routes from peers with lower metrics are will be preferred. Must be an integer between 0 and 4294967295. MED is 6th in the decision tree when identical routes from multiple peers exist.',
                          ),
                        ),
                        weight: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Configures the local metric associated with routes received from the remote peer. Routes from peers with lower metrics are will be preferred. Must be an integer between 0 and 4294967295. MED is 6th in the decision tree when identical routes from multiple peers exist.',
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      '[optional] The BGP neighbor configuration for the VPN peer. Supported only for MX 19.1 and above.',
                    ),
                  ),
                ),
                ecmpUplinkConfigs: v.optional(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('ID of the ECMP uplink configuration'),
                          ),
                          wan: v.pipe(
                            v.picklist(['WAN 1', 'WAN 2', 'WAN 3', 'WAN 4']),
                            v.description(
                              'The WAN uplink associated with this ECMP configuration.',
                            ),
                          ),
                          privateSubnets: v.pipe(
                            v.array(v.string()),
                            v.description('The list of the private subnets of the VPN peer'),
                          ),
                          ebgpNeighbor: v.pipe(
                            v.partial(
                              v.object({
                                neighborIp: v.pipe(
                                  v.string(),
                                  v.description('IPv4/IPv6 address of the neighbor'),
                                ),
                                sourceIp: v.pipe(
                                  v.string(),
                                  v.description('Source IP of eBGP neighbor'),
                                ),
                              }),
                            ),
                            v.description(
                              '[optional] The BGP neighbor configuration for the VPN peer. Supported only for MX 19.1 and above.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      '[optional] The ECMP per-uplink BGP-over-IPsec configuration for the VPN peer.',
                    ),
                  ),
                ),
                priorityInGroup: v.optional(
                  v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      '[optional] Represents the order of peer inside a group. If you submit a request with the numbers [1, 9, 999], these numbers will be automatically adjusted to a sequential order starting from 1. So, they will be changed to [1, 2, 3] to reflect their positions in the sequence.',
                    ),
                  ),
                ),
                group: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        number: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            '[optional] Represents the ordering of primary and backup tunnels group. primary and backup tunnels are grouped by this number. If you submit a request with the numbers [1, 9, 999], these numbers will be automatically adjusted to a sequential order starting from 1. So, they will be changed to [1, 2, 3] to reflect their positions in the sequence.',
                          ),
                        ),
                        failover: v.pipe(
                          v.partial(
                            v.object({
                              directToInternet: v.pipe(
                                v.boolean(),
                                v.description(
                                  '[optional] When both primary and backup tunnels are down, direct traffic to the internet. Traffic will be routed via the WAN',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            '[optional] Contains the failover configuration for the group.',
                          ),
                        ),
                        activeActiveTunnel: v.pipe(
                          v.boolean(),
                          v.description('[optional] Both primary and backup tunnels are active.'),
                        ),
                      }),
                    ),
                    v.description(
                      '[optional] Contains the mapping between primary tunnel and backup tunnels.',
                    ),
                  ),
                ),
              }),
            ),
            v.description('The list of VPN peers'),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/vpnFirewallRules',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/vpnFirewallRules',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            rules: v.pipe(
              v.array(
                v.object({
                  comment: v.optional(
                    v.pipe(v.string(), v.description('Description of the rule (optional)')),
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
                  srcPort: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                      ),
                    ),
                  ),
                  srcCidr: v.pipe(
                    v.string(),
                    v.description(
                      "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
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
                  destCidr: v.pipe(
                    v.string(),
                    v.description(
                      "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          sortOrder: v.picklist(['ascending', 'descending']),
          networkId: v.string(),
          severity: v.string(),
          types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          tsStart: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          tsEnd: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          category: v.picklist([
            'configuration',
            'connectivity',
            'device_health',
            'experience_metrics',
            'insights',
          ]),
          sortBy: v.picklist(['category', 'dismissedAt', 'resolvedAt', 'severity', 'startedAt']),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          deviceTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          deviceTags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          dismissed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          resolved: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          suppressAlertsForOfflineNodes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/dismiss',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          alertIds: v.pipe(
            v.array(v.string()),
            v.description(
              'Array of alert IDs in this organization to dismiss. Missing or inaccessible alert IDs return 404.',
            ),
          ),
        }),
        v.metadata({ examples: [{ alertIds: ['1234', '4567'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkId: v.string(),
          severity: v.string(),
          types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          tsStart: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          tsEnd: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          category: v.picklist([
            'configuration',
            'connectivity',
            'device_health',
            'experience_metrics',
            'insights',
          ]),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          deviceTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          deviceTags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          dismissed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          resolved: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          suppressAlertsForOfflineNodes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          sortOrder: v.picklist(['ascending', 'descending']),
          networkId: v.string(),
          severity: v.string(),
          types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          tsStart: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          tsEnd: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          category: v.picklist([
            'configuration',
            'connectivity',
            'device_health',
            'experience_metrics',
            'insights',
          ]),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          deviceTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          deviceTags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          dismissed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          resolved: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          suppressAlertsForOfflineNodes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/byType',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          sortOrder: v.picklist(['ascending', 'descending']),
          networkId: v.string(),
          severity: v.string(),
          types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          tsStart: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          tsEnd: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          category: v.picklist([
            'configuration',
            'connectivity',
            'device_health',
            'experience_metrics',
            'insights',
          ]),
          sortBy: v.picklist(['count', 'lastAlertedAt', 'networkCount', 'severity', 'startedAt']),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          deviceTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          deviceTags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          active: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          dismissed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          resolved: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includeDeviceTags: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includeNetworks: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          suppressAlertsForOfflineNodes: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/historical',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.object({
        segmentDuration: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        networkId: v.optional(v.string()),
        severity: v.optional(v.string()),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        ),
        tsStart: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        tsEnd: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        category: v.optional(
          v.picklist([
            'configuration',
            'connectivity',
            'device_health',
            'experience_metrics',
            'insights',
          ]),
        ),
        serials: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deviceTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/profiles',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/profiles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the alert profile')),
          networkIds: v.pipe(
            v.array(v.string()),
            v.description('Networks associated with this alert profile'),
          ),
          alertTypes: v.pipe(
            v.array(v.string()),
            v.description('Alert types associated with this alert profile'),
          ),
          alertScheduleId: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('ID of the alert schedule associated with this profile'),
            ),
          ),
          configuration: v.pipe(
            v.object({
              enabled: v.pipe(v.boolean(), v.description('Whether the alerts are enabled')),
              maintenance: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      silencing: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether silencing is enabled in maintenance mode'),
                            ),
                          }),
                        ),
                        v.description('Silencing configuration for maintenance'),
                      ),
                    }),
                  ),
                  v.description('Maintenance configuration for this profile'),
                ),
              ),
              alertDestinations: v.pipe(
                v.object({
                  email: v.pipe(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether or not the email channel is enabled for this alert type',
                        ),
                      ),
                      recipients: v.optional(
                        v.pipe(
                          v.array(v.string()),
                          v.description('List of email addresses to receive the notifications'),
                        ),
                      ),
                    }),
                    v.description('Email channel configuration'),
                  ),
                  sms: v.optional(
                    v.pipe(
                      v.object({
                        enabled: v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether or not the sms channel is enabled for this alert type',
                          ),
                        ),
                        recipients: v.optional(
                          v.pipe(
                            v.array(v.string()),
                            v.description(
                              'List of sms recipient phone numbers to receive the notifications',
                            ),
                          ),
                        ),
                      }),
                      v.description('SMS channel configuration'),
                    ),
                  ),
                  webhook: v.pipe(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether or not the webhook channel is enabled for this alert type',
                        ),
                      ),
                      recipients: v.optional(
                        v.pipe(v.array(v.string()), v.description('List of webhook recipient ids')),
                      ),
                    }),
                    v.description('Webhook channel configuration'),
                  ),
                }),
                v.description('List of alert channels and destinations for the alert type'),
              ),
            }),
            v.description('Alert configuration for this profile'),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/assurance/alerts/profiles/:profileId',
    sValidator('param', v.object({ organizationId: v.string(), profileId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the alert profile')),
          networkIds: v.pipe(
            v.array(v.string()),
            v.description('Networks associated with this alert profile'),
          ),
          alertTypes: v.pipe(
            v.array(v.string()),
            v.description('Alert types associated with this alert profile'),
          ),
          alertScheduleId: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('ID of the alert schedule associated with this profile'),
            ),
          ),
          configuration: v.pipe(
            v.object({
              enabled: v.pipe(v.boolean(), v.description('Whether the alerts are enabled')),
              maintenance: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      silencing: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether silencing is enabled in maintenance mode'),
                            ),
                          }),
                        ),
                        v.description('Silencing configuration for maintenance'),
                      ),
                    }),
                  ),
                  v.description('Maintenance configuration for this profile'),
                ),
              ),
              alertDestinations: v.pipe(
                v.object({
                  email: v.pipe(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether or not the email channel is enabled for this alert type',
                        ),
                      ),
                      recipients: v.optional(
                        v.pipe(
                          v.array(v.string()),
                          v.description('List of email addresses to receive the notifications'),
                        ),
                      ),
                    }),
                    v.description('Email channel configuration'),
                  ),
                  sms: v.optional(
                    v.pipe(
                      v.object({
                        enabled: v.pipe(
                          v.boolean(),
                          v.description(
                            'Whether or not the sms channel is enabled for this alert type',
                          ),
                        ),
                        recipients: v.optional(
                          v.pipe(
                            v.array(v.string()),
                            v.description(
                              'List of sms recipient phone numbers to receive the notifications',
                            ),
                          ),
                        ),
                      }),
                      v.description('SMS channel configuration'),
                    ),
                  ),
                  webhook: v.pipe(
                    v.object({
                      enabled: v.pipe(
                        v.boolean(),
                        v.description(
                          'Whether or not the webhook channel is enabled for this alert type',
                        ),
                      ),
                      recipients: v.optional(
                        v.pipe(v.array(v.string()), v.description('List of webhook recipient ids')),
                      ),
                    }),
                    v.description('Webhook channel configuration'),
                  ),
                }),
                v.description('List of alert channels and destinations for the alert type'),
              ),
            }),
            v.description('Alert configuration for this profile'),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/assurance/alerts/profiles/:profileId',
    sValidator('param', v.object({ organizationId: v.string(), profileId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/restore',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          alertIds: v.pipe(
            v.array(v.string()),
            v.description(
              'Array of alert IDs in this organization to restore. Missing or inaccessible alert IDs return 404.',
            ),
          ),
        }),
        v.metadata({ examples: [{ alertIds: ['1234', '4567'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/taxonomy/categories',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/taxonomy/types',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/impactedDevice/wireless/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkGroupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 7200, maximum: 1209600 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(7200),
            v.maxValue(1209600),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/wireless/experience/successfulConnections/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(100),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(100),
          ),
          ssidNumbers: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                  v.literal(8),
                  v.literal(9),
                  v.literal(10),
                  v.literal(11),
                  v.literal(12),
                  v.literal(13),
                  v.literal(14),
                ]),
              ),
            ),
            v.maxLength(100),
          ),
          bands: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['2.4', '5', '6'])),
            v.maxLength(3),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 900, maximum: 1209600 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(900),
            v.maxValue(1209600),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/brandingPolicies',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/brandingPolicies',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the Dashboard branding policy.')),
          enabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Boolean indicating whether this policy is enabled.'),
            ),
          ),
          appearance: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  dashboardMenuTheme: v.pipe(
                    v.picklist(['dark', 'light']),
                    v.description('Dashboard menu theme.'),
                  ),
                }),
              ),
              v.description('Dashboard appearance settings.'),
            ),
          ),
          adminSettings: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  appliesTo: v.pipe(
                    v.picklist([
                      'All SAML admins',
                      'All admins',
                      'All admins of networks tagged...',
                      'All admins of networks...',
                      'All enterprise admins',
                      'All network admins',
                      'All organization admins',
                      'Specific admins...',
                    ]),
                    v.description(
                      "Which kinds of admins this policy applies to. Can be one of 'All organization admins', 'All enterprise admins', 'All network admins', 'All admins of networks...', 'All admins of networks tagged...', 'Specific admins...', 'All admins' or 'All SAML admins'.",
                    ),
                  ),
                  values: v.pipe(
                    v.array(v.string()),
                    v.description(
                      "      If 'appliesTo' is set to one of 'Specific admins...', 'All admins of networks...' or 'All admins of networks tagged...', then you must specify this 'values' property to provide the set of\n      entities to apply the branding policy to. For 'Specific admins...', specify an array of admin IDs. For 'All admins of\n      networks...', specify an array of network IDs and/or configuration template IDs. For 'All admins of networks tagged...',\n      specify an array of tag names.\n",
                    ),
                  ),
                }),
              ),
              v.description(
                'Settings for describing which kinds of admins this policy applies to.',
              ),
            ),
          ),
          helpSettings: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  helpTab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The Help tab, under which all support information resides. If this tab is hidden, no other 'Help' branding\n      customizations will be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  getHelpSubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> Get Help' subtab on which Cisco Meraki KB, Product Manuals, and Support/Case Information are displayed. Note\n      that if this subtab is hidden, branding customizations for the KB on 'Get help', Cisco Meraki product documentation,\n      and support contact info will not be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  communitySubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> Community' subtab which provides a link to Meraki Community. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  casesSubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> Cases' Dashboard subtab on which Cisco Meraki support cases for this organization can be managed. Can be one\n      of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  dataProtectionRequestsSubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> Data protection requests' Dashboard subtab on which requests to delete, restrict, or export end-user data can\n      be audited. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  getHelpSubtabKnowledgeBaseSearch: v.pipe(
                    v.string(),
                    v.description(
                      "      The KB search box which appears on the Help page. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                    ),
                  ),
                  universalSearchKnowledgeBaseSearch: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The universal search box always visible on Dashboard will, by default, present results from the Meraki KB. This configures\n      whether these Meraki KB results should be returned. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  ciscoMerakiProductDocumentation: v.pipe(
                    v.string(),
                    v.description(
                      "      The 'Product Manuals' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                    ),
                  ),
                  supportContactInfo: v.pipe(
                    v.string(),
                    v.description(
                      "      The 'Contact Meraki Support' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                    ),
                  ),
                  newFeaturesSubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> New features' subtab where new Dashboard features are detailed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  firewallInfoSubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> Firewall info' subtab where necessary upstream firewall rules for communication to the Cisco Meraki cloud are\n      listed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  apiDocsSubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> API docs' subtab where a detailed description of the Dashboard API is listed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  hardwareReplacementsSubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> Replacement info' subtab where important information regarding device replacements is detailed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  smForums: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'SM Forums' subtab which links to community-based support for Cisco Meraki Systems Manager. Only configurable for\n      organizations that contain Systems Manager networks. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  helpWidget: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help Widget' is a support widget which provides access to live chat, documentation links, Sales contact info,\n      and other contact avenues to reach Meraki Support. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                }),
              ),
              v.description(
                "      Settings for describing the modifications to various Help page features. Each property in this object accepts one of\n      'default or inherit' (do not modify functionality), 'hide' (remove the section from Dashboard), or 'show' (always show\n      the section on Dashboard). Some properties in this object also accept custom HTML used to replace the section on\n      Dashboard; see the documentation for each property to see the allowed values.\n Each property defaults to 'default or inherit' when not provided.",
              ),
            ),
          ),
          customLogo: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Whether or not there is a custom logo enabled.'),
                  ),
                  image: v.pipe(
                    v.partial(
                      v.object({
                        contents: v.pipe(
                          v.string(),
                          v.description(
                            'The file contents (a base 64 encoded string) of your new logo.',
                          ),
                        ),
                        format: v.pipe(
                          v.picklist(['gif', 'jpg', 'png']),
                          v.description(
                            "The format of the encoded contents.  Supported formats are 'png', 'gif', and jpg'.",
                          ),
                        ),
                      }),
                    ),
                    v.description('Properties for setting the image.'),
                  ),
                }),
              ),
              v.description(
                'Properties describing the custom logo attached to the branding policy.',
              ),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/brandingPolicies/priorities',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/brandingPolicies/priorities',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            brandingPolicyIds: v.pipe(
              v.array(v.string()),
              v.description(
                '      An ordered list of branding policy IDs that determines the priority order of how to apply the policies\n',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ brandingPolicyIds: ['123', '456', '789'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    sValidator('param', v.object({ organizationId: v.string(), brandingPolicyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    sValidator('param', v.object({ organizationId: v.string(), brandingPolicyId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the Dashboard branding policy.')),
          enabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Boolean indicating whether this policy is enabled.'),
            ),
          ),
          appearance: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  dashboardMenuTheme: v.pipe(
                    v.picklist(['dark', 'light']),
                    v.description('Dashboard menu theme.'),
                  ),
                }),
              ),
              v.description('Dashboard appearance settings.'),
            ),
          ),
          adminSettings: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  appliesTo: v.pipe(
                    v.picklist([
                      'All SAML admins',
                      'All admins',
                      'All admins of networks tagged...',
                      'All admins of networks...',
                      'All enterprise admins',
                      'All network admins',
                      'All organization admins',
                      'Specific admins...',
                    ]),
                    v.description(
                      "Which kinds of admins this policy applies to. Can be one of 'All organization admins', 'All enterprise admins', 'All network admins', 'All admins of networks...', 'All admins of networks tagged...', 'Specific admins...', 'All admins' or 'All SAML admins'.",
                    ),
                  ),
                  values: v.pipe(
                    v.array(v.string()),
                    v.description(
                      "      If 'appliesTo' is set to one of 'Specific admins...', 'All admins of networks...' or 'All admins of networks tagged...', then you must specify this 'values' property to provide the set of\n      entities to apply the branding policy to. For 'Specific admins...', specify an array of admin IDs. For 'All admins of\n      networks...', specify an array of network IDs and/or configuration template IDs. For 'All admins of networks tagged...',\n      specify an array of tag names.\n",
                    ),
                  ),
                }),
              ),
              v.description(
                'Settings for describing which kinds of admins this policy applies to.',
              ),
            ),
          ),
          helpSettings: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  helpTab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The Help tab, under which all support information resides. If this tab is hidden, no other 'Help' branding\n      customizations will be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  getHelpSubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> Get Help' subtab on which Cisco Meraki KB, Product Manuals, and Support/Case Information are displayed. Note\n      that if this subtab is hidden, branding customizations for the KB on 'Get help', Cisco Meraki product documentation,\n      and support contact info will not be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  communitySubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> Community' subtab which provides a link to Meraki Community. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  casesSubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> Cases' Dashboard subtab on which Cisco Meraki support cases for this organization can be managed. Can be one\n      of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  dataProtectionRequestsSubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> Data protection requests' Dashboard subtab on which requests to delete, restrict, or export end-user data can\n      be audited. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  getHelpSubtabKnowledgeBaseSearch: v.pipe(
                    v.string(),
                    v.description(
                      "      The KB search box which appears on the Help page. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                    ),
                  ),
                  universalSearchKnowledgeBaseSearch: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The universal search box always visible on Dashboard will, by default, present results from the Meraki KB. This configures\n      whether these Meraki KB results should be returned. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  ciscoMerakiProductDocumentation: v.pipe(
                    v.string(),
                    v.description(
                      "      The 'Product Manuals' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                    ),
                  ),
                  supportContactInfo: v.pipe(
                    v.string(),
                    v.description(
                      "      The 'Contact Meraki Support' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                    ),
                  ),
                  newFeaturesSubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> New features' subtab where new Dashboard features are detailed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  firewallInfoSubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> Firewall info' subtab where necessary upstream firewall rules for communication to the Cisco Meraki cloud are\n      listed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  apiDocsSubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> API docs' subtab where a detailed description of the Dashboard API is listed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  hardwareReplacementsSubtab: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help -> Replacement info' subtab where important information regarding device replacements is detailed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  smForums: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'SM Forums' subtab which links to community-based support for Cisco Meraki Systems Manager. Only configurable for\n      organizations that contain Systems Manager networks. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                  helpWidget: v.pipe(
                    v.picklist(['default or inherit', 'hide', 'show']),
                    v.description(
                      "      The 'Help Widget' is a support widget which provides access to live chat, documentation links, Sales contact info,\n      and other contact avenues to reach Meraki Support. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    ),
                  ),
                }),
              ),
              v.description(
                "      Settings for describing the modifications to various Help page features. Each property in this object accepts one of\n      'default or inherit' (do not modify functionality), 'hide' (remove the section from Dashboard), or 'show' (always show\n      the section on Dashboard). Some properties in this object also accept custom HTML used to replace the section on\n      Dashboard; see the documentation for each property to see the allowed values.\n",
              ),
            ),
          ),
          customLogo: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Whether or not there is a custom logo enabled.'),
                  ),
                  image: v.pipe(
                    v.partial(
                      v.object({
                        contents: v.pipe(
                          v.string(),
                          v.description(
                            'The file contents (a base 64 encoded string) of your new logo.',
                          ),
                        ),
                        format: v.pipe(
                          v.picklist(['gif', 'jpg', 'png']),
                          v.description(
                            "The format of the encoded contents.  Supported formats are 'png', 'gif', and jpg'.",
                          ),
                        ),
                      }),
                    ),
                    v.description('Properties for setting the image.'),
                  ),
                }),
              ),
              v.description(
                'Properties describing the custom logo attached to the branding policy.',
              ),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    sValidator('param', v.object({ organizationId: v.string(), brandingPolicyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/boundaries/areas/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/boundaries/lines/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/customAnalytics/artifacts',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/camera/customAnalytics/artifacts',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({ name: v.pipe(v.string(), v.description('Unique name of the artifact')) }),
        ),
        v.metadata({ examples: [{ name: 'example' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/customAnalytics/artifacts/:artifactId',
    sValidator('param', v.object({ organizationId: v.string(), artifactId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/camera/customAnalytics/artifacts/:artifactId',
    sValidator('param', v.object({ organizationId: v.string(), artifactId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/detections/history/byBoundary/byInterval',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.object({
        boundaryIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        ranges: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.object({
              startTime: v.pipe(v.string(), v.description('The range start time')),
              endTime: v.pipe(v.string(), v.description('The range end time')),
              interval: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer' }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                ),
                v.description('The range interval in seconds'),
              ),
            }),
          ),
        ),
        duration: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        perPage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        boundaryTypes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['person', 'vehicle'])),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/onboarding/statuses',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/camera/onboarding/statuses',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            serial: v.pipe(v.string(), v.description('Serial of camera')),
            wirelessCredentialsSent: v.pipe(
              v.boolean(),
              v.description('Note whether credentials were sent successfully'),
            ),
          }),
        ),
        v.metadata({ examples: [{ serial: 'Q234-ABCD-5678', wirelessCredentialsSent: true }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/permissions',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/permissions/:permissionScopeId',
    sValidator('param', v.object({ organizationId: v.string(), permissionScopeId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/roles',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/camera/roles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the new role. Must be unique. This parameter is required.'),
          ),
          appliedOnDevices: v.optional(
            v.pipe(
              v.array(
                v.object({
                  tag: v.optional(v.pipe(v.string(), v.description('Device tag.'))),
                  id: v.optional(v.pipe(v.string(), v.description('Device id.'))),
                  inNetworksWithTag: v.optional(
                    v.pipe(v.string(), v.description('Network tag scope')),
                  ),
                  inNetworksWithId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Network ID scope. Legacy numeric IDs are also accepted.'),
                    ),
                  ),
                  permissionScopeId: v.pipe(v.string(), v.description('Permission scope id')),
                }),
              ),
              v.description('Device tag on which this specified permission is applied.'),
            ),
          ),
          appliedOnNetworks: v.optional(
            v.pipe(
              v.array(
                v.object({
                  tag: v.optional(v.pipe(v.string(), v.description('Network tag'))),
                  id: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Network ID. Legacy numeric IDs are also accepted.'),
                    ),
                  ),
                  permissionScopeId: v.pipe(v.string(), v.description('Permission scope id')),
                }),
              ),
              v.description('Network tag on which this specified permission is applied.'),
            ),
          ),
          appliedOrgWide: v.optional(
            v.pipe(
              v.array(
                v.object({
                  permissionScopeId: v.pipe(v.string(), v.description('Permission scope id')),
                }),
              ),
              v.description('Permissions to be applied org wide.'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/roles/:roleId',
    sValidator('param', v.object({ organizationId: v.string(), roleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/camera/roles/:roleId',
    sValidator('param', v.object({ organizationId: v.string(), roleId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the new role. Must be unique.')),
            appliedOnDevices: v.pipe(
              v.array(
                v.object({
                  tag: v.optional(v.pipe(v.string(), v.description('Device tag.'))),
                  id: v.optional(v.pipe(v.string(), v.description('Device id.'))),
                  inNetworksWithTag: v.optional(
                    v.pipe(v.string(), v.description('Network tag scope')),
                  ),
                  inNetworksWithId: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Network ID scope. Legacy numeric IDs are also accepted.'),
                    ),
                  ),
                  permissionScopeId: v.pipe(v.string(), v.description('Permission scope id')),
                }),
              ),
              v.description('Device tag on which this specified permission is applied.'),
            ),
            appliedOnNetworks: v.pipe(
              v.array(
                v.object({
                  tag: v.optional(v.pipe(v.string(), v.description('Network tag'))),
                  id: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Network ID. Legacy numeric IDs are also accepted.'),
                    ),
                  ),
                  permissionScopeId: v.pipe(v.string(), v.description('Permission scope id')),
                }),
              ),
              v.description('Network tag on which this specified permission is applied.'),
            ),
            appliedOrgWide: v.pipe(
              v.array(
                v.object({
                  permissionScopeId: v.pipe(v.string(), v.description('Permission scope id')),
                }),
              ),
              v.description('Permissions to be applied org wide.'),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/camera/roles/:roleId',
    sValidator('param', v.object({ organizationId: v.string(), roleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clients/usage/byNetwork/byCluster',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 3600, maximum: 604800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(3600),
            v.maxValue(604800),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkGroupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          clusterIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          usageUnits: v.picklist(['GB', 'KB', 'MB', 'TB']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/failover/targets',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          clusterIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/failover/targets/byCluster',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          clusterIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/networks/overviews',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          clusterIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          siteIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tunnelingSources: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['configured', 'roaming'])),
          ),
          search: v.string(),
          sortBy: v.picklist([
            'clients',
            'clusterId',
            'connections',
            'name',
            'networkId',
            'siteName',
            'ssids',
          ]),
          sortOrder: v.picklist(['asc', 'desc']),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/campusGateway/clusters/provision',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          clusterId: v.pipe(v.string(), v.description('ID of the cluster to be provisioned')),
          network: v.pipe(
            v.object({
              id: v.pipe(v.string(), v.description('ID of the network to be provisioned')),
            }),
            v.description('Network to be provisioned'),
          ),
          name: v.pipe(v.string(), v.description('Name of the new cluster')),
          uplinks: v.pipe(
            v.array(
              v.object({
                interface: v.pipe(
                  v.string(),
                  v.description('Interface identifier, should be set to man1'),
                ),
                vlan: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('VLAN ID of the interface'),
                ),
                addresses: v.pipe(
                  v.array(
                    v.object({
                      assignmentMode: v.pipe(
                        v.picklist(['dynamic', 'static']),
                        v.description('Assignment mode of the interface'),
                      ),
                      protocol: v.optional(
                        v.pipe(
                          v.literal('ipv4'),
                          v.description('Protocol of the interface when assignment mode is static'),
                        ),
                      ),
                      gateway: v.optional(
                        v.pipe(
                          v.string(),
                          v.description('Gateway of the interface when assignment mode is static'),
                        ),
                      ),
                      subnetMask: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Subnet mask of the interface when assignment mode is static',
                          ),
                        ),
                      ),
                    }),
                  ),
                  v.description('Addresses of the interface'),
                ),
              }),
            ),
            v.description('Uplink interface settings of the cluster'),
          ),
          tunnels: v.pipe(
            v.array(
              v.partial(
                v.object({
                  uplink: v.pipe(
                    v.object({
                      interface: v.pipe(v.string(), v.description('Uplink interface identifier')),
                    }),
                    v.description('Uplink interface details if uplink is reused as tunnel'),
                  ),
                  interface: v.pipe(
                    v.string(),
                    v.description(
                      "Interface identifier, should be set to tun1. Specify this interface only if uplink isn't reused as tunnel",
                    ),
                  ),
                  vlan: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('VLAN ID of the interface'),
                  ),
                  addresses: v.pipe(
                    v.array(
                      v.object({
                        protocol: v.pipe(
                          v.literal('ipv4'),
                          v.description('Protocol of the interface'),
                        ),
                        gateway: v.pipe(v.string(), v.description('Gateway of the interface')),
                        subnetMask: v.pipe(
                          v.string(),
                          v.description('Subnet mask of the interface'),
                        ),
                      }),
                    ),
                    v.description('Addresses of the interface'),
                  ),
                }),
              ),
            ),
            v.description(
              'Tunnel interface settings of the cluster: Reuse uplink or specify tunnel interface',
            ),
          ),
          nameservers: v.pipe(
            v.object({
              addresses: v.pipe(v.array(v.string()), v.description('Addresses of the nameservers')),
            }),
            v.description('Nameservers of the cluster'),
          ),
          portChannels: v.pipe(
            v.array(
              v.object({
                id: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'ID of the port channel(If not specified, system will create Port Channel)',
                    ),
                  ),
                ),
                name: v.pipe(v.string(), v.description('Name of the port channel')),
                vlan: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('VLAN ID of the port channel'),
                ),
                allowedVlans: v.pipe(
                  v.string(),
                  v.description('Allowed VLANs of the port channel'),
                ),
              }),
            ),
            v.description('Port channel settings of the cluster'),
          ),
          devices: v.optional(
            v.pipe(
              v.array(
                v.object({
                  serial: v.pipe(v.string(), v.description('Serial of the device')),
                  uplinks: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          interface: v.pipe(v.string(), v.description('Uplink interface name')),
                          addresses: v.pipe(
                            v.array(
                              v.object({
                                protocol: v.pipe(
                                  v.literal('ipv4'),
                                  v.description('Protocol of the interface'),
                                ),
                                address: v.pipe(
                                  v.string(),
                                  v.description('IP address of the interface'),
                                ),
                              }),
                            ),
                            v.description('Uplink IP addresses of the device'),
                          ),
                        }),
                      ),
                      v.description(
                        'Uplink settings of the device when uplink assignment mode of cluster is static',
                      ),
                    ),
                  ),
                  tunnels: v.optional(
                    v.pipe(
                      v.array(
                        v.object({
                          interface: v.pipe(v.string(), v.description('Tunnel interface name')),
                          addresses: v.pipe(
                            v.array(
                              v.object({
                                protocol: v.pipe(
                                  v.literal('ipv4'),
                                  v.description('Protocol of the interface'),
                                ),
                                address: v.pipe(
                                  v.string(),
                                  v.description('IP address of the interface'),
                                ),
                              }),
                            ),
                            v.description('Tunnel IP addresses of the device'),
                          ),
                        }),
                      ),
                      v.description(
                        'Tunnel settings of the device when tunnel interface of cluster is specified',
                      ),
                    ),
                  ),
                }),
              ),
              v.description('Devices to be added to the cluster'),
            ),
          ),
          failover: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  targets: v.pipe(
                    v.array(
                      v.object({
                        clusterId: v.pipe(
                          v.string(),
                          v.description('ID of the failover target cluster'),
                        ),
                        priority: v.optional(
                          v.pipe(
                            v.literal(1),
                            v.description('Priority of the failover target cluster'),
                          ),
                        ),
                      }),
                    ),
                    v.description('Failover targets for the cluster'),
                  ),
                }),
              ),
              v.description('Failover targets for the cluster'),
            ),
          ),
          notes: v.optional(
            v.pipe(
              v.string(),
              v.description('Notes about cluster with max size of 511 characters allowed'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/ssids',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          clusterIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          search: v.string(),
          sortBy: v.picklist(['clusterId', 'name', 'networkId', 'ssidId']),
          sortOrder: v.picklist(['asc', 'desc']),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/tunnelable',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.object({
        fromNetworkIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        excludeSsidNumbers: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        perPage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        startingAfter: v.optional(v.string()),
        endingBefore: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/campusGateway/clusters/tunneling/batchUpdate',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          items: v.pipe(
            v.array(
              v.object({
                cluster: v.pipe(
                  v.object({ id: v.pipe(v.string(), v.description('Cluster ID')) }),
                  v.description('MCG cluster information'),
                ),
                network: v.pipe(
                  v.object({ id: v.pipe(v.string(), v.description('Network ID')) }),
                  v.description('Network information'),
                ),
                data: v.pipe(
                  v.object({
                    encryption: v.pipe(
                      v.object({
                        enabled: v.pipe(
                          v.boolean(),
                          v.description('Whether or not tunnel traffic should be encrypted'),
                        ),
                      }),
                      v.description('Encryption settings of the data plane to be configured'),
                    ),
                  }),
                  v.description('Attributes related to the data plane'),
                ),
              }),
            ),
            v.description('MCG cluster-network tunnel settings'),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/tunneling/byCluster/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          clusterIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          dataEncryptionEnabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/connections',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          campusGatewaySerials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          campusGatewayClusterIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          campusGatewayTunnelStatuses: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          campusGatewayPriorities: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
            ),
          ),
          search: v.string(),
          models: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          dataEncryptionStatuses: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['down', 'up'])),
          ),
          sortBy: v.picklist([
            'clients',
            'dataEncryption',
            'interfaces',
            'name',
            'networkName',
            'serial',
            'status',
          ]),
          sortOrder: v.picklist(['asc', 'desc']),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/connections/overview',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          campusGatewaySerials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          campusGatewayClusterIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          campusGatewayTunnelStatuses: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          campusGatewayPriorities: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', enum: [0, 1] }),
                v.transform((input) => Number(input)),
                v.union([v.literal(0), v.literal(1)]),
              ),
            ),
          ),
          search: v.string(),
          models: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          dataEncryptionStatuses: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['down', 'up'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/devices/system/cpu/load',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/devices/uplinks/localOverrides/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/inventory',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          eids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/inventory/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            status: v.pipe(v.string(), v.description('Status the eSIM will be updated to')),
          }),
        ),
        v.metadata({ examples: [{ status: 'activated' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          accountIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          accountId: v.pipe(v.string(), v.description('Service provider account ID')),
          apiKey: v.pipe(v.string(), v.description('Service provider account API key')),
          serviceProvider: v.pipe(
            v.object({ name: v.pipe(v.string(), v.description('Service provider name')) }),
            v.description('Service Provider information'),
          ),
          title: v.pipe(v.string(), v.description('Service provider account name')),
          username: v.pipe(v.string(), v.description('Service provider account username')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/communicationPlans',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.object({
        accountIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/ratePlans',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.object({
        accountIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/:accountId',
    sValidator('param', v.object({ organizationId: v.string(), accountId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            title: v.pipe(
              v.string(),
              v.description('Service provider account name used on the Meraki UI'),
            ),
            apiKey: v.pipe(v.string(), v.description('Service provider account API key')),
          }),
        ),
        v.metadata({
          examples: [{ title: 'My AT&T account', apiKey: 'foobarfoobarfoobarfoobarfoobarfoobar' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/:accountId',
    sValidator('param', v.object({ organizationId: v.string(), accountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/cellularGateway/esims/swap',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          swaps: v.pipe(
            v.array(
              v.object({
                eid: v.pipe(v.string(), v.description('eSIM EID')),
                target: v.optional(
                  v.pipe(
                    v.object({
                      accountId: v.pipe(
                        v.string(),
                        v.description(
                          'ID of the target account; can be the account currently tied to the eSIM',
                        ),
                      ),
                      communicationPlan: v.pipe(
                        v.string(),
                        v.description('Name of the target communication plan'),
                      ),
                      ratePlan: v.pipe(v.string(), v.description('Name of the target rate plan')),
                    }),
                    v.description('Target Profile attributes'),
                  ),
                ),
              }),
            ),
            v.description('Each object represents a swap for one eSIM'),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/swap/:id',
    sValidator('param', v.object({ id: v.string(), organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/uplink/statuses',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          iccids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/authorities',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          authorityIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sortBy: v.picklist(['authorityId', 'featureType', 'status']),
          direction: v.picklist(['asc', 'desc']),
          includeChain: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/certificates/authorities',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          authorityId: v.pipe(
            v.string(),
            v.description(
              'ID of the certificate authority to trust. The CA must currently be untrusted.',
            ),
          ),
        }),
        v.metadata({ examples: [{ authorityId: '5409' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/certificates/authorities',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          featureType: v.pipe(
            v.string(),
            v.description('Feature this CA serves (e.g., radsec, openroaming, zigbee)'),
          ),
        }),
        v.metadata({ examples: [{ featureType: 'radsec' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/certificates/authorities',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          authorityId: v.pipe(
            v.string(),
            v.description('ID of the certificate authority to delete'),
          ),
          name: v.pipe(v.string(), v.description('Certificate authority name')),
        }),
        v.metadata({ examples: [{ authorityId: '5409', name: 'radsec-123' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/authorities/jobs/:jobId',
    sValidator('param', v.object({ organizationId: v.string(), jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/certificates/authorities/revoke',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          authorityId: v.pipe(
            v.string(),
            v.description('ID of the feature certificate authority to revoke'),
          ),
        }),
        v.metadata({ examples: [{ authorityId: '5409' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/revocationLists',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          certificateAuthorityIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/claim',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            orders: v.pipe(
              v.array(v.string()),
              v.description('The numbers of the orders that should be claimed'),
            ),
            serials: v.pipe(
              v.array(v.string()),
              v.description('The serials of the devices that should be claimed'),
            ),
            licenses: v.pipe(
              v.array(
                v.object({
                  key: v.pipe(v.string(), v.description('The key of the license')),
                  mode: v.optional(
                    v.pipe(
                      v.picklist(['addDevices', 'renew']),
                      v.description(
                        "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
                      ),
                    ),
                  ),
                }),
              ),
              v.description('The licenses that should be claimed'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              orders: ['4CXXXXXXX'],
              serials: ['Q234-ABCD-5678'],
              licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/clients/bandwidthUsageHistory',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkTag: v.string(),
          deviceTag: v.string(),
          ssidName: v.string(),
          usageUplink: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 16070400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(16070400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/clients/overview',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/clients/search',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.object({
        perPage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        startingAfter: v.optional(v.string()),
        endingBefore: v.optional(v.string()),
        mac: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/clone',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({ name: v.pipe(v.string(), v.description('The name of the new organization')) }),
        v.metadata({ examples: [{ name: 'My organization' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/configTemplates',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the configuration template')),
          timeZone: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The timezone of the configuration template. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article</a>. Not applicable if copying from existing network or template",
              ),
            ),
          ),
          copyFromNetworkId: v.optional(
            v.pipe(
              v.string(),
              v.description('The ID of the network or config template to copy configuration from'),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              name: 'My config template',
              timeZone: 'America/Los_Angeles',
              copyFromNetworkId: 'N_24329156',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    sValidator('param', v.object({ organizationId: v.string(), configTemplateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    sValidator('param', v.object({ organizationId: v.string(), configTemplateId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the configuration template')),
            timeZone: v.pipe(
              v.string(),
              v.description(
                "The timezone of the configuration template. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ name: 'My config template', timeZone: 'America/Los_Angeles' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    sValidator('param', v.object({ organizationId: v.string(), configTemplateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles',
    sValidator('param', v.object({ organizationId: v.string(), configTemplateId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports',
    sValidator(
      'param',
      v.object({ organizationId: v.string(), configTemplateId: v.string(), profileId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports/:portId',
    sValidator(
      'param',
      v.object({
        organizationId: v.string(),
        configTemplateId: v.string(),
        profileId: v.string(),
        portId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports/:portId',
    sValidator(
      'param',
      v.object({
        organizationId: v.string(),
        configTemplateId: v.string(),
        profileId: v.string(),
        portId: v.string(),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The name of the switch template port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
              ),
            ),
            tags: v.pipe(
              v.array(v.string()),
              v.description('The list of tags of the switch template port.'),
            ),
            enabled: v.pipe(v.boolean(), v.description('The status of the switch template port.')),
            poeEnabled: v.pipe(
              v.boolean(),
              v.description('The PoE status of the switch template port.'),
            ),
            perpetualPoe: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether Perpetual PoE is enabled on the switch template port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                    ),
                  ),
                }),
              ),
              v.description('Perpetual PoE settings for the switch template port.'),
            ),
            fastPoe: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'Whether Fast PoE is enabled on the switch template port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                    ),
                  ),
                }),
              ),
              v.description('Fast PoE settings for the switch template port.'),
            ),
            type: v.pipe(
              v.picklist(['access', 'dad', 'routed', 'stack', 'svl', 'trunk']),
              v.description(
                "The type of the switch template port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
              ),
            ),
            vlan: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'The VLAN of the switch template port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
              ),
            ),
            voiceVlan: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                'The voice VLAN of the switch template port. Only applicable to access ports.',
              ),
            ),
            allowedVlans: v.pipe(
              v.string(),
              v.description(
                'The VLANs allowed on the switch template port. Only applicable to trunk ports.',
              ),
            ),
            isolationEnabled: v.pipe(
              v.boolean(),
              v.description('The isolation status of the switch template port.'),
            ),
            rstpEnabled: v.pipe(
              v.boolean(),
              v.description('The rapid spanning tree protocol status.'),
            ),
            stpGuard: v.pipe(
              v.picklist(['bpdu guard', 'disabled', 'loop guard', 'root guard']),
              v.description(
                "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
              ),
            ),
            stpPortFastTrunk: v.pipe(
              v.boolean(),
              v.description('The state of STP PortFast Trunk on the switch template port.'),
            ),
            linkNegotiation: v.pipe(
              v.string(),
              v.description('The link speed for the switch template port.'),
            ),
            portScheduleId: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The ID of the port schedule. A value of null will clear the port schedule.',
              ),
            ),
            udld: v.pipe(
              v.picklist(['Alert only', 'Enforce']),
              v.description(
                'The action to take when Unidirectional Link is detected (Alert only, Enforce). Default configuration is Alert only.',
              ),
            ),
            accessPolicyType: v.pipe(
              v.picklist([
                'Custom access policy',
                'MAC allow list',
                'Open',
                'Sticky MAC allow list',
              ]),
              v.description(
                "The type of the access policy of the switch template port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
              ),
            ),
            accessPolicyNumber: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "The number of a custom access policy to configure on the switch template port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
              ),
            ),
            macAllowList: v.pipe(
              v.array(v.string()),
              v.description(
                "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
              ),
            ),
            macWhitelistLimit: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description(
                "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
              ),
            ),
            stickyMacAllowList: v.pipe(
              v.array(v.string()),
              v.description(
                "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
              ),
            ),
            stickyMacAllowListLimit: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
              ),
            ),
            stormControlEnabled: v.pipe(
              v.boolean(),
              v.description('The storm control status of the switch template port.'),
            ),
            flexibleStackingEnabled: v.pipe(
              v.boolean(),
              v.description(
                'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
              ),
            ),
            daiTrusted: v.pipe(
              v.boolean(),
              v.description(
                'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
              ),
            ),
            profile: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      "When enabled, override this port's configuration with a port profile.",
                    ),
                  ),
                  id: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "When enabled, the ID of the port profile used to override the port's configuration.",
                    ),
                  ),
                  iname: v.pipe(
                    v.nullable(v.string()),
                    v.description('When enabled, the IName of the profile.'),
                  ),
                }),
              ),
              v.description('Profile attributes'),
            ),
            dot3az: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description(
                      'The Energy Efficient Ethernet status of the switch template port.',
                    ),
                  ),
                }),
              ),
              v.description('dot3az settings for the port'),
            ),
            highSpeed: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Whether the high-speed logical port is enabled.'),
                  ),
                }),
              ),
              v.description('High speed port enablement settings for a high-speed logical port.'),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configurationChanges',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 31536000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(31536000),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkId: v.string(),
          adminId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          configurationUpdatedAfter: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          productTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tagsFilterType: v.picklist(['withAllTags', 'withAnyTags']),
          name: v.string(),
          mac: v.string(),
          serial: v.string(),
          model: v.string(),
          macs: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sensorMetrics: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          sensorAlertProfileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          models: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/availabilities',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          productTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tagsFilterType: v.picklist(['withAllTags', 'withAnyTags']),
          statuses: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['alerting', 'dormant', 'offline', 'online'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/availabilities/changeHistory',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          productTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          statuses: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['alerting', 'dormant', 'offline', 'online'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/devices',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          includeAssigned: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          includedSerials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          excludedSerials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          includedProfileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          excludedProfileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          deviceTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          slots: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['esim', 'sim1', 'sim2'])),
          ),
          name: v.string(),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/profiles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          profileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the profile to be added. This must be unique.'),
          ),
          description: v.pipe(v.string(), v.description('Description of the profile to be added.')),
          rules: v.pipe(
            v.array(
              v.object({
                slot: v.pipe(
                  v.picklist(['esim', 'sim1', 'sim2']),
                  v.description(
                    "The logical SIM identifier that the rule is applied to. One of: 'sim1', 'sim2', or 'esim'. Devices included in this group must have an active card/profile with the defined SIM slot in order to use this rule.",
                  ),
                ),
                uplink: v.pipe(
                  v.object({
                    priority: v.pipe(
                      v.union([v.literal(1), v.literal(2)]),
                      v.description(
                        'The uplink priority for this rule. One of: 1 or 2, where 1 is the highest priority.',
                      ),
                    ),
                    isPreferred: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether this uplink is the preferred one to use once all rules have been exhausted.',
                      ),
                    ),
                  }),
                  v.description('Configuration for the uplink governed by this rule.'),
                ),
                cap: v.pipe(
                  v.object({
                    value: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024000)),
                      v.description(
                        'The total bandwidth available for the specified term in megabytes.',
                      ),
                    ),
                    threshold: v.optional(
                      v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                          v.minValue(0.01),
                          v.maxValue(1),
                        ),
                        v.description(
                          'The data usage threshold at which the rule should be triggered. This is expressed as a float between 0.01 and 1.0 (where 0.01 is equal to 1% of total and 1.0 is equal to 100%). By default this will be 1.0.',
                        ),
                      ),
                    ),
                    term: v.pipe(
                      v.object({
                        resets: v.pipe(
                          v.picklist(['daily', 'monthly', 'weekly']),
                          v.description(
                            "How often the device resets the aggregated data count. One of: 'daily', 'weekly', or 'monthly'.",
                          ),
                        ),
                        starts: v.pipe(
                          v.partial(
                            v.object({
                              hourOfDay: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                                v.description(
                                  'When the data usage term is to be reset daily, the hour the accounted bandwidth usage for the term should be reset. This can be between 0 and 23 (where 0 is 0:00 GMT and 23 is 23:00 GMT).',
                                ),
                              ),
                              dayOfWeek: v.pipe(
                                v.picklist(['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed']),
                                v.description(
                                  "When the data usage term resets weekly, the day of week that the accounted bandwidth usage should reset. Uses the lowercase three-letter weekday abbreviation: 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', or 'sun'. Requests are normalized case-insensitively to this form.",
                                ),
                              ),
                              dayOfMonth: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(31)),
                                v.description(
                                  'When the data usage term is to be reset monthly, the day of month that the accounted bandwidth usage for the term should be reset. This can be between 1 and 31 (months that have a number of days less than the value for dayOfMonth will begin on the last day of the month).',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            "The reset point for the selected term. Exactly one of the nested values must be set depending on the selected reset frequency. Use 'hourOfDay' for a daily reset, 'dayOfWeek' for a weekly reset, and 'dayOfMonth' for a monthly reset.",
                          ),
                        ),
                      }),
                      v.description(
                        'The data usage term configuration that determines when the aggregated data count resets on the device.',
                      ),
                    ),
                  }),
                  v.description('The data cap values to be set with this rule.'),
                ),
                actions: v.optional(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          type: v.pipe(
                            v.picklist(['failover', 'send_message']),
                            v.description(
                              "The type of action to be undertaken. One of: 'send_message' or 'failover'.",
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'The defined actions that will occur when the profile rule is triggered. No more than two actions may be defined for a rule.',
                    ),
                  ),
                ),
              }),
            ),
            v.description(
              'The rules associated with this profile. At least one rule and no more than two rules may be defined for a profile.',
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          profileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(1000),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(1000),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments/batchCreate',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          items: v.pipe(
            v.pipe(
              v.array(
                v.object({
                  profile: v.pipe(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('ID of the profile to be assigned to the device'),
                      ),
                    }),
                    v.description('Profile to assign to the device'),
                  ),
                  device: v.pipe(
                    v.object({
                      serial: v.pipe(
                        v.string(),
                        v.description('Serial of the device to be assigned to the profile'),
                      ),
                    }),
                    v.description('Device to assign to the profile'),
                  ),
                }),
              ),
              v.maxLength(100),
            ),
            v.description('List of device-to-profile assignments to create.'),
          ),
        }),
        v.metadata({
          examples: [{ items: [{ profile: { id: '42' }, device: { serial: 'Q234-ABCD-5678' } }] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments/bulkDelete',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          items: v.pipe(
            v.pipe(
              v.array(
                v.object({
                  profile: v.pipe(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('ID of the profile to be unassigned from the device'),
                      ),
                    }),
                    v.description('Profile to unassign from the device'),
                  ),
                  device: v.pipe(
                    v.object({
                      serial: v.pipe(
                        v.string(),
                        v.description('Serial of the device to be unassigned from the profile'),
                      ),
                    }),
                    v.description('Device to unassign from the profile'),
                  ),
                }),
              ),
              v.maxLength(100),
            ),
            v.description('List of device-to-profile assignments to remove.'),
          ),
        }),
        v.metadata({
          examples: [{ items: [{ profile: { id: '42' }, device: { serial: 'Q234-ABCD-5678' } }] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/devices/cellular/data/profiles/:profileId',
    sValidator('param', v.object({ organizationId: v.string(), profileId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          profileId: v.optional(v.pipe(v.string(), v.description('ID of the profile.'))),
          description: v.optional(
            v.pipe(v.string(), v.description('New description of the profile.')),
          ),
          rules: v.pipe(
            v.array(
              v.object({
                slot: v.pipe(
                  v.picklist(['esim', 'sim1', 'sim2']),
                  v.description(
                    "The logical SIM identifier that the rule is applied to. One of: 'sim1', 'sim2', or 'esim'. Devices included in this group must have an active card/profile with the defined SIM slot in order to use this rule.",
                  ),
                ),
                uplink: v.pipe(
                  v.object({
                    priority: v.pipe(
                      v.union([v.literal(1), v.literal(2)]),
                      v.description(
                        'The uplink priority for this rule. One of: 1 or 2, where 1 is the highest priority.',
                      ),
                    ),
                    isPreferred: v.pipe(
                      v.boolean(),
                      v.description(
                        'Whether this uplink is the preferred one to use once all rules have been exhausted.',
                      ),
                    ),
                  }),
                  v.description('Configuration for the uplink governed by this rule.'),
                ),
                cap: v.pipe(
                  v.object({
                    value: v.pipe(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024000)),
                      v.description(
                        'The total bandwidth available for the specified term in megabytes.',
                      ),
                    ),
                    threshold: v.optional(
                      v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                          v.minValue(0.01),
                          v.maxValue(1),
                        ),
                        v.description(
                          'The data usage threshold at which the rule should be triggered. This is expressed as a float between 0.01 and 1.0 (where 0.01 is equal to 1% of total and 1.0 is equal to 100%). By default this will be 1.0.',
                        ),
                      ),
                    ),
                    term: v.pipe(
                      v.object({
                        resets: v.pipe(
                          v.picklist(['daily', 'monthly', 'weekly']),
                          v.description(
                            "How often the device resets the aggregated data count. One of: 'daily', 'weekly', or 'monthly'.",
                          ),
                        ),
                        starts: v.pipe(
                          v.partial(
                            v.object({
                              hourOfDay: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(23)),
                                v.description(
                                  'When the data usage term is to be reset daily, the hour the accounted bandwidth usage for the term should be reset. This can be between 0 and 23 (where 0 is 0:00 GMT and 23 is 23:00 GMT).',
                                ),
                              ),
                              dayOfWeek: v.pipe(
                                v.picklist(['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed']),
                                v.description(
                                  "When the data usage term resets weekly, the day of week that the accounted bandwidth usage should reset. Uses the lowercase three-letter weekday abbreviation: 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', or 'sun'. Requests are normalized case-insensitively to this form.",
                                ),
                              ),
                              dayOfMonth: v.pipe(
                                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(31)),
                                v.description(
                                  'When the data usage term is to be reset monthly, the day of month that the accounted bandwidth usage for the term should be reset. This can be between 1 and 31 (months that have a number of days less than the value for dayOfMonth will begin on the last day of the month).',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            "The reset point for the selected term. Exactly one of the nested values must be set depending on the selected reset frequency. Use 'hourOfDay' for a daily reset, 'dayOfWeek' for a weekly reset, and 'dayOfMonth' for a monthly reset.",
                          ),
                        ),
                      }),
                      v.description(
                        'The data usage term configuration that determines when the aggregated data count resets on the device.',
                      ),
                    ),
                  }),
                  v.description('The data cap values to be set with this rule.'),
                ),
                actions: v.optional(
                  v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          type: v.pipe(
                            v.picklist(['failover', 'send_message']),
                            v.description(
                              "The type of action to be undertaken. One of: 'send_message' or 'failover'.",
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'The defined actions that will occur when the profile rule is triggered. No more than two actions may be defined for a rule.',
                    ),
                  ),
                ),
              }),
            ),
            v.description(
              'The rules associated with this profile. At least one rule and no more than two rules may be defined for a profile.',
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/devices/cellular/data/profiles/:profileId',
    sValidator('param', v.object({ organizationId: v.string(), profileId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/usage/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(1000),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/usage/history/byDevice/byInterval',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.object({
        serials: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.maxLength(10),
        ),
        perPage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        startingAfter: v.optional(v.string()),
        endingBefore: v.optional(v.string()),
        t0: v.optional(v.string()),
        t1: v.optional(v.string()),
        timespan: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
        ),
        interval: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/geolocations',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/uplinks/bands/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/uplinks/towers/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/certificates',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          featureTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['openroaming', 'radsec', 'zigbee'])),
          ),
          sortBy: v.picklist(['authorityId', 'featureType', 'status']),
          direction: v.picklist(['asc', 'desc']),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/controller/migrations',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          target: v.literal('wirelessController'),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/controller/migrations',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          serials: v.pipe(
            v.array(v.string()),
            v.description('A list of Meraki Serials to migrate'),
          ),
          target: v.pipe(
            v.literal('wirelessController'),
            v.description(
              'The controller or management mode to which the devices will be migrated',
            ),
          ),
        }),
        v.metadata({ examples: [{ serials: ['QABC-DEFG-HIJK'], target: 'wirelessController' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/details/bulkUpdate',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          serials: v.pipe(
            v.array(v.string()),
            v.description('A list of serials of devices to update'),
          ),
          details: v.pipe(
            v.array(
              v.object({
                name: v.pipe(v.string(), v.description('Name of device detail')),
                value: v.optional(v.pipe(v.string(), v.description('Value of device detail'))),
              }),
            ),
            v.description('An array of details'),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/overview/byModel',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          models: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          productTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/packetCapture/captures',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          captureIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          process: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          captureStatus: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          name: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          clientMac: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          notes: v.string(),
          deviceName: v.string(),
          adminName: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 31536000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(31536000),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          sortOrder: v.picklist(['ascending', 'descending']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          serials: v.pipe(v.array(v.string()), v.description('The serial(s) of the device(s)')),
          name: v.pipe(v.string(), v.description('Name of packet capture file')),
          outputType: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Output type of packet capture file. Possible values: text, pcap, cloudshark, or upload_to_cloud',
              ),
            ),
          ),
          destination: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Destination of packet capture file. Possible values: [upload_to_cloud]',
              ),
            ),
          ),
          ports: v.optional(
            v.pipe(v.string(), v.description('Ports of packet capture file, comma-separated')),
          ),
          notes: v.optional(
            v.pipe(v.string(), v.description('Reason for taking the packet capture')),
          ),
          duration: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Duration in seconds of packet capture'),
            ),
          ),
          filterExpression: v.optional(
            v.pipe(v.string(), v.description('Filter expression for packet capture')),
          ),
          interface: v.optional(v.pipe(v.string(), v.description('Interface of the device'))),
          advanced: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  physicalInterfaceDirection: v.pipe(
                    v.picklist(['both', 'in', 'out']),
                    v.description('Direction for physical interface capture'),
                  ),
                  controlPlaneDirection: v.pipe(
                    v.picklist(['both', 'in', 'out']),
                    v.description('Direction for control plane capture'),
                  ),
                  innerFilterMacs: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Inner MAC address filter for tunneled traffic (up to 5 MAC addresses for Campus Gateway devices)',
                    ),
                  ),
                  bufferFiles: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Number of buffer files for circular buffer capture (1-5 for Campus Gateway devices)',
                    ),
                  ),
                  maxFilesize: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Maximum file size in megabytes (MB). Range: 1-100 MB when bufferFiles=1, 1-500 MB when bufferFiles=2-5',
                    ),
                  ),
                  captureType: v.pipe(
                    v.string(),
                    v.description('Type of capture. Possible values: linear (default), circular'),
                  ),
                  packetsPerSecond: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Packets per second limit for Campus Gateway devices (1-1000000).',
                    ),
                  ),
                }),
              ),
              v.description(
                'Advanced filters for IOSXE devices (supported for Campus Gateway devices only)',
              ),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/bulkCreate',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          devices: v.pipe(
            v.array(
              v.partial(
                v.object({
                  serial: v.pipe(
                    v.string(),
                    v.description('Serial of the devices to schedule packet capture'),
                  ),
                  switchports: v.pipe(v.string(), v.description('switchports to capture')),
                  interface: v.pipe(v.string(), v.description('interfaces to capture')),
                }),
              ),
            ),
            v.description('Device details (maximum of 20 devices allowed)'),
          ),
          notes: v.optional(v.pipe(v.string(), v.description('Reason for capture'))),
          duration: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Duration of the capture in seconds'),
            ),
          ),
          filterExpression: v.optional(
            v.pipe(v.string(), v.description('Filter expression for the capture')),
          ),
          name: v.pipe(v.string(), v.description('Name of packet capture file')),
          advanced: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  physicalInterfaceDirection: v.pipe(
                    v.picklist(['both', 'in', 'out']),
                    v.description('Direction for physical interface capture'),
                  ),
                  controlPlaneDirection: v.pipe(
                    v.picklist(['both', 'in', 'out']),
                    v.description('Direction for control plane capture'),
                  ),
                  innerFilterMac: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Inner MAC address filter for tunneled traffic (up to 5 MAC addresses for Campus Gateway devices)',
                    ),
                  ),
                  bufferFiles: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Number of buffer files for circular buffer capture (1-5 for Campus Gateway devices)',
                    ),
                  ),
                  maxFilesize: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Maximum file size in megabytes (MB). Range: 1-100 MB when bufferFiles=1, 1-500 MB when bufferFiles=2-5',
                    ),
                  ),
                  captureType: v.pipe(
                    v.string(),
                    v.description('Type of capture. Possible values: linear (default), circular'),
                  ),
                }),
              ),
              v.description('Advanced capture options (optional)'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/bulkDelete',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          captureIds: v.pipe(
            v.array(v.string()),
            v.description('Delete the packet captures of the specified capture ids'),
          ),
        }),
        v.metadata({ examples: [{ captureIds: ['1234', '4567'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId',
    sValidator('param', v.object({ organizationId: v.string(), captureId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId/downloadUrl/generate',
    sValidator('param', v.object({ organizationId: v.string(), captureId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId/stop',
    sValidator('param', v.object({ organizationId: v.string(), captureId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          serials: v.pipe(
            v.array(v.string()),
            v.description('The serial(s) of the device(s) to stop the capture on'),
          ),
        }),
        v.metadata({ examples: [{ serials: ['Q234-ABCD-5678'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/packetCapture/schedules',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          scheduleIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          deviceIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/schedules',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          devices: v.pipe(
            v.array(
              v.partial(
                v.object({
                  serial: v.pipe(
                    v.string(),
                    v.description('Serial of the devices to schedule packet capture'),
                  ),
                  switchports: v.pipe(v.string(), v.description('switchports to capture')),
                  interface: v.pipe(v.string(), v.description('interface to capture')),
                }),
              ),
            ),
            v.description('device details'),
          ),
          name: v.optional(v.pipe(v.string(), v.description('Name of the packet capture file'))),
          notes: v.optional(v.pipe(v.string(), v.description('Reason for capture'))),
          duration: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Duration of the capture in seconds'),
            ),
          ),
          filterExpression: v.optional(
            v.pipe(v.string(), v.description('Filter expression for the capture')),
          ),
          enabled: v.optional(v.pipe(v.boolean(), v.description('Enable or disable the schedule'))),
          schedule: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.description('Name of the schedule')),
                  startTs: v.pipe(
                    v.string(),
                    v.description('Start date and time of the recurring schedule entry'),
                  ),
                  endTs: v.pipe(
                    v.string(),
                    v.description('End date and time of the recurring schedule entry'),
                  ),
                  frequency: v.pipe(
                    v.string(),
                    v.description(
                      'Frequency of the recurring schedule entry (hour, week, month, day, minute)',
                    ),
                  ),
                  weekdays: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Weekdays for the schedule: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday',
                    ),
                  ),
                  recurrence: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Cardinality of the schedule frequency, ex. 1 = every day, 2 = every other day (when frequency = day)',
                    ),
                  ),
                }),
              ),
              v.description('Schedule details'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/schedules/reorder',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          order: v.pipe(
            v.array(
              v.partial(
                v.object({
                  scheduleId: v.pipe(
                    v.string(),
                    v.description('ID of the schedule to update to the specified priority'),
                  ),
                  priority: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('The priority of the schedule'),
                  ),
                }),
              ),
            ),
            v.description('Array of schedule IDs and their priorities to reorder.'),
          ),
        }),
        v.metadata({ examples: [{ order: [{ scheduleId: '1234', priority: 1 }] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/devices/packetCapture/schedules/:scheduleId',
    sValidator('param', v.object({ organizationId: v.string(), scheduleId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          devices: v.pipe(
            v.array(
              v.partial(
                v.object({
                  serial: v.pipe(
                    v.string(),
                    v.description('Serial of the devices to schedule packet capture'),
                  ),
                  switchports: v.pipe(v.string(), v.description('switchports to capture')),
                  interface: v.pipe(v.string(), v.description('interface to capture')),
                }),
              ),
            ),
            v.description('device details'),
          ),
          name: v.optional(v.pipe(v.string(), v.description('Name of the packet capture file'))),
          notes: v.optional(v.pipe(v.string(), v.description('Reason for capture'))),
          duration: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Duration of the capture in seconds'),
            ),
          ),
          filterExpression: v.optional(
            v.pipe(v.string(), v.description('Filter expression for the capture')),
          ),
          enabled: v.optional(v.pipe(v.boolean(), v.description('Enable or disable the schedule'))),
          schedule: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.description('Name of the schedule')),
                  startTs: v.pipe(
                    v.string(),
                    v.description('Start date and time of the recurring schedule entry'),
                  ),
                  endTs: v.pipe(
                    v.string(),
                    v.description('End date and time of the recurring schedule entry'),
                  ),
                  frequency: v.pipe(
                    v.string(),
                    v.description(
                      'Frequency of the recurring schedule entry (hour, week, month, day, minute)',
                    ),
                  ),
                  weekdays: v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Weekdays for the schedule: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday',
                    ),
                  ),
                  recurrence: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Cardinality of the schedule frequency, ex. 1 = every day, 2 = every other day (when frequency = day)',
                    ),
                  ),
                }),
              ),
              v.description('Schedule details'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/devices/packetCapture/schedules/:scheduleId',
    sValidator('param', v.object({ organizationId: v.string(), scheduleId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          scheduleId: v.pipe(
            v.string(),
            v.description('Delete the capture schedules of the specified capture schedule id'),
          ),
        }),
        v.metadata({ examples: [{ scheduleId: '1234' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/powerModules/statuses/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          productTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tagsFilterType: v.picklist(['withAllTags', 'withAnyTags']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/provisioning/statuses',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          productTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          status: v.picklist(['complete', 'incomplete', 'unprovisioned']),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tagsFilterType: v.picklist(['withAllTags', 'withAnyTags']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/statuses',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          statuses: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['alerting', 'dormant', 'offline', 'online'])),
          ),
          productTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          models: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tagsFilterType: v.picklist(['withAllTags', 'withAnyTags']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/statuses/overview',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          productTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/syslog/servers/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/syslog/servers/roles/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/system/memory/usage/history/byInterval',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          interval: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          productTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/uplinks/addresses/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          productTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tagsFilterType: v.picklist(['withAllTags', 'withAnyTags']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/uplinksLossAndLatency',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 300 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(300),
          ),
          uplink: v.picklist(['cellular', 'wan1', 'wan2', 'wan3']),
          ip: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features/optIns',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/earlyAccess/features/optIns',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          shortName: v.pipe(v.string(), v.description('Short name of the early access feature')),
          limitScopeToNetworks: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('A list of network IDs to apply the opt-in to'),
            ),
          ),
        }),
        v.metadata({
          examples: [{ shortName: 'has_beta_api', limitScopeToNetworks: ['N_12345'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    sValidator('param', v.object({ organizationId: v.string(), optInId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    sValidator('param', v.object({ organizationId: v.string(), optInId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            limitScopeToNetworks: v.pipe(
              v.array(v.string()),
              v.description('A list of network IDs to apply the opt-in to'),
            ),
          }),
        ),
        v.metadata({ examples: [{ limitScopeToNetworks: ['N_12345'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    sValidator('param', v.object({ organizationId: v.string(), optInId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/firmware/upgrades',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          productTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/firmware/upgrades/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          macs: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          firmwareUpgradeBatchIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          upgradeStatuses: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['canceled', 'completed', 'scheduled', 'started'])),
          ),
          currentUpgradesOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          limitPerDevice: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/floorPlans/autoLocate/devices',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          floorPlanIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/floorPlans/autoLocate/statuses',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          floorPlanIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/applications',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the VoIP provider')),
          address: v.pipe(
            v.string(),
            v.description('The IP address (IPv4 only) or hostname of the media server to monitor'),
          ),
          bestEffortMonitoringEnabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                "Indicates that if the media server doesn't respond to ICMP pings, the nearest hop will be used in its stead.",
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              name: 'Sample VoIP Provider',
              address: '123.123.123.1',
              bestEffortMonitoringEnabled: true,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator(
      'param',
      v.object({ organizationId: v.string(), monitoredMediaServerId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator(
      'param',
      v.object({ organizationId: v.string(), monitoredMediaServerId: v.string() }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the VoIP provider')),
            address: v.pipe(
              v.string(),
              v.description(
                'The IP address (IPv4 only) or hostname of the media server to monitor',
              ),
            ),
            bestEffortMonitoringEnabled: v.pipe(
              v.boolean(),
              v.description(
                "Indicates that if the media server doesn't respond to ICMP pings, the nearest hop will be used in its stead.",
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              name: 'Sample VoIP Provider',
              address: '123.123.123.1',
              bestEffortMonitoringEnabled: true,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator(
      'param',
      v.object({ organizationId: v.string(), monitoredMediaServerId: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/deployable',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/deployed',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/xdr/networks',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/integrations/xdr/networks/disable',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          networks: v.pipe(
            v.array(
              v.object({
                networkId: v.pipe(v.string(), v.description('Network ID')),
                productTypes: v.pipe(
                  v.array(v.literal('appliance')),
                  v.description('List of products for which to disable XDR'),
                ),
              }),
            ),
            v.description('List containing the network ID and the product type to disable XDR on'),
          ),
        }),
        v.metadata({
          examples: [{ networks: [{ networkId: 'N_1234567', productTypes: ['appliance'] }] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/integrations/xdr/networks/enable',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          networks: v.pipe(
            v.array(
              v.object({
                networkId: v.pipe(v.string(), v.description('Network ID')),
                productTypes: v.pipe(
                  v.array(v.literal('appliance')),
                  v.description('List of products for which to enable XDR'),
                ),
              }),
            ),
            v.description('List containing the network ID and the product type to enable XDR on'),
          ),
        }),
        v.metadata({
          examples: [{ networks: [{ networkId: 'N_1234567', productTypes: ['appliance'] }] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/claim',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            orders: v.pipe(
              v.array(v.string()),
              v.description('The numbers of the orders that should be claimed'),
            ),
            serials: v.pipe(
              v.array(v.string()),
              v.description('The serials of the devices that should be claimed'),
            ),
            licenses: v.pipe(
              v.array(
                v.object({
                  key: v.pipe(v.string(), v.description('The key of the license')),
                  mode: v.optional(
                    v.pipe(
                      v.picklist(['addDevices', 'renew']),
                      v.description(
                        "Co-term licensing only: either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. Does not apply to organizations using per-device licensing model.",
                      ),
                    ),
                  ),
                }),
              ),
              v.description('The licenses that should be claimed'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              orders: ['4CXXXXXXX'],
              serials: ['Q234-ABCD-5678'],
              licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          usedState: v.picklist(['unused', 'used']),
          search: v.string(),
          macs: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          models: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          orderNumbers: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tagsFilterType: v.picklist(['withAllTags', 'withAnyTags']),
          productTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          eoxStatuses: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['endOfSale', 'endOfSupport', 'nearEndOfSupport', 'null'])),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices/eox/overview',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/devices/swaps/bulk',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          swaps: v.pipe(
            v.array(
              v.object({
                devices: v.pipe(
                  v.object({
                    old: v.pipe(
                      v.string(),
                      v.description('The serial of the device to be cloned.'),
                    ),
                    new: v.pipe(
                      v.string(),
                      v.description(
                        "The serial of the device that the old device's settings will be cloned to.",
                      ),
                    ),
                  }),
                  v.description('The devices involved in the swap.'),
                ),
                afterAction: v.pipe(
                  v.picklist(['release from organization inventory', 'remove from network']),
                  v.description(
                    "What action to perform on devices.old after the device cloning is complete. 'remove from network' will return the device to inventory, while 'release from organization inventory' will free up the license attached to the device.",
                  ),
                ),
              }),
            ),
            v.description('List of replacments to perform'),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices/swaps/bulk/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices/:serial',
    sValidator('param', v.object({ organizationId: v.string(), serial: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/orders/claim',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          claimId: v.pipe(v.string(), v.description('The unique order claim id')),
          subscriptions: v.optional(
            v.pipe(
              v.array(
                v.object({
                  subscriptionId: v.pipe(v.string(), v.description('Subscription ID')),
                  name: v.optional(v.pipe(v.string(), v.description('Subscription name'))),
                  description: v.optional(
                    v.pipe(v.string(), v.description('Subscription description')),
                  ),
                }),
              ),
              v.description('The individual subscriptions to claim'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/orders/preview',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({ claimId: v.pipe(v.string(), v.description('The unique order claim id')) }),
        v.metadata({ examples: [{ claimId: '12345' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/release',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            serials: v.pipe(
              v.array(v.string()),
              v.description('Serials of the devices that should be released'),
            ),
          }),
        ),
        v.metadata({ examples: [{ serials: ['Q234-ABCD-5678'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          deviceSerial: v.string(),
          networkId: v.string(),
          state: v.picklist([
            'active',
            'expired',
            'expiring',
            'recentlyQueued',
            'unused',
            'unusedActive',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/assignSeats',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          licenseId: v.pipe(
            v.string(),
            v.description('The ID of the SM license to assign seats from'),
          ),
          networkId: v.pipe(
            v.string(),
            v.description('The ID of the SM network to assign the seats to'),
          ),
          seatCount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
            ),
          ),
        }),
        v.metadata({ examples: [{ licenseId: '1234', networkId: 'N_24329156', seatCount: 20 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/move',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          destOrganizationId: v.pipe(
            v.string(),
            v.description('The ID of the organization to move the licenses to'),
          ),
          licenseIds: v.pipe(
            v.array(v.string()),
            v.description('A list of IDs of licenses to move to the new organization'),
          ),
        }),
        v.metadata({ examples: [{ destOrganizationId: '2930418', licenseIds: ['123', '456'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/moveSeats',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          destOrganizationId: v.pipe(
            v.string(),
            v.description('The ID of the organization to move the SM seats to'),
          ),
          licenseId: v.pipe(
            v.string(),
            v.description('The ID of the SM license to move the seats from'),
          ),
          seatCount: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
            ),
          ),
        }),
        v.metadata({
          examples: [{ destOrganizationId: '2930418', licenseId: '1234', seatCount: 20 }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/overview',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/renewSeats',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          licenseIdToRenew: v.pipe(
            v.string(),
            v.description(
              'The ID of the SM license to renew. This license must already be assigned to an SM network',
            ),
          ),
          unusedLicenseId: v.pipe(
            v.string(),
            v.description(
              "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
            ),
          ),
        }),
        v.metadata({ examples: [{ licenseIdToRenew: '123', unusedLicenseId: '1234' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/:licenseId',
    sValidator('param', v.object({ organizationId: v.string(), licenseId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/licenses/:licenseId',
    sValidator('param', v.object({ organizationId: v.string(), licenseId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            deviceSerial: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The serial number of the device to assign this license to. Set this to  null to unassign the license. If a different license is already active on the device, this parameter will control queueing/dequeuing this license.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ deviceSerial: 'Q234-ABCD-5678' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licensing/coterm/licenses',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          invalidated: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          expired: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licensing/coterm/licenses/move',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          destination: v.pipe(
            v.object({
              organizationId: v.pipe(
                v.string(),
                v.description('The organization to move the license to'),
              ),
              mode: v.pipe(
                v.picklist(['addDevices', 'renew']),
                v.description('The claim mode of the moved license'),
              ),
            }),
            v.description('Destination data for the license move'),
          ),
          licenses: v.pipe(
            v.array(
              v.object({
                key: v.pipe(v.string(), v.description('The license key to move counts from')),
                counts: v.pipe(
                  v.array(
                    v.object({
                      model: v.pipe(
                        v.string(),
                        v.description('The license model type to move counts of'),
                      ),
                      count: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The number of counts to move'),
                      ),
                    }),
                  ),
                  v.description('The counts to move from the license by model type'),
                ),
              }),
            ),
            v.description('The list of licenses to move'),
          ),
        }),
        v.metadata({
          examples: [
            {
              destination: { organizationId: '123', mode: 'addDevices' },
              licenses: [{ key: 'Z2AA-BBBB-CCCC', counts: [{ model: 'MR Enterprise', count: 5 }] }],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/loginSecurity',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/loginSecurity',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            enforcePasswordExpiration: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating whether users are forced to change their password every X number of days.',
              ),
            ),
            passwordExpirationDays: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of days after which users will be forced to change their password.',
              ),
            ),
            enforceDifferentPasswords: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating whether users, when setting a new password, are forced to choose a new password that is different from any past passwords.',
              ),
            ),
            numDifferentPasswords: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of recent passwords that new password must be distinct from.'),
            ),
            enforceStrongPasswords: v.pipe(
              v.boolean(),
              v.description("Deprecated. Values of 'false' are always ignored."),
            ),
            minimumPasswordLength: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(8), v.maxValue(16)),
              v.description("Minimum number of characters required in admins' passwords."),
            ),
            enforceAccountLockout: v.pipe(
              v.boolean(),
              v.description(
                "Boolean indicating whether users' Dashboard accounts will be locked out after a specified number of consecutive failed login attempts.",
              ),
            ),
            accountLockoutAttempts: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "Number of consecutive failed login attempts after which users' accounts will be locked.",
              ),
            ),
            enforceIdleTimeout: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating whether users will be logged out after being idle for the specified number of minutes.',
              ),
            ),
            idleTimeoutMinutes: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'Number of minutes users can remain idle before being logged out of their accounts.',
              ),
            ),
            enforceTwoFactorAuth: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating whether users in this organization will be required to use an extra verification code when logging in to Dashboard. This code will be sent to their mobile phone via SMS, or can be generated by the authenticator application.',
              ),
            ),
            enforceLoginIpRanges: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating whether organization will restrict access to Dashboard (including the API) from certain IP addresses.',
              ),
            ),
            loginIpRanges: v.pipe(
              v.array(v.string()),
              v.description(
                'List of acceptable IP ranges. Entries can be single IP addresses, IP address ranges, and CIDR subnets.',
              ),
            ),
            enforceLockedIpSessions: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating whether Dashboard sessions are locked to the IP address from which they were established. Only applicable to organizations that support locked-IP sessions; otherwise the parameter is ignored.',
              ),
            ),
            apiAuthentication: v.pipe(
              v.partial(
                v.object({
                  ipRestrictionsForKeys: v.pipe(
                    v.partial(
                      v.object({
                        enabled: v.pipe(
                          v.boolean(),
                          v.description(
                            'Boolean indicating whether the organization will restrict API key (not Dashboard GUI) usage to a specific list of IP addresses or CIDR ranges.',
                          ),
                        ),
                        ranges: v.pipe(
                          v.array(v.string()),
                          v.description(
                            'List of acceptable IP ranges. Entries can be single IP addresses, IP address ranges, and CIDR subnets.',
                          ),
                        ),
                      }),
                    ),
                    v.description('Details for API-only IP restrictions.'),
                  ),
                }),
              ),
              v.description(
                'Details for indicating whether organization will restrict access to API (but not Dashboard) to certain IP addresses.',
              ),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          configTemplateId: v.string(),
          isBoundToConfigTemplate: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          tags: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          tagsFilterType: v.picklist(['withAllTags', 'withAnyTags']),
          productTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the new network')),
          productTypes: v.pipe(
            v.array(
              v.picklist([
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
            v.description(
              'The product type(s) of the new network. If more than one type is included, the network will be a combined network.',
            ),
          ),
          tags: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('A list of tags to be applied to the network'),
            ),
          ),
          timeZone: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
              ),
            ),
          ),
          copyFromNetworkId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
              ),
            ),
          ),
          notes: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Add any notes or additional information about this network here.'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/combine',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the combined network')),
          networkIds: v.pipe(
            v.array(v.string()),
            v.description(
              'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
            ),
          ),
          enrollmentString: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              name: 'Long Island Office',
              networkIds: ['N_1234', 'N_5678'],
              enrollmentString: 'my-enrollment-string',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks/groups',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          groupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          search: v.string(),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({ name: v.pipe(v.string(), v.description('The name of the network group')) }),
        v.metadata({ examples: [{ name: 'Main campus' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks/groups/overview/byGroup',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          sortBy: v.literal('status'),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/networks/groups/:groupId',
    sValidator('param', v.object({ organizationId: v.string(), groupId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({ name: v.pipe(v.string(), v.description('The new name of the network group')) }),
        v.metadata({ examples: [{ name: 'Main campus' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/networks/groups/:groupId',
    sValidator('param', v.object({ organizationId: v.string(), groupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups/:groupId/bulkAssign',
    sValidator('param', v.object({ organizationId: v.string(), groupId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          networkIds: v.pipe(
            v.array(v.string()),
            v.description('A list of network IDs to add to the network group'),
          ),
        }),
        v.metadata({ examples: [{ networkIds: ['N_839506', 'N_17389'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups/:groupId/bulkUnassign',
    sValidator('param', v.object({ organizationId: v.string(), groupId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          networkIds: v.pipe(
            v.array(v.string()),
            v.description('A list of network IDs to remove from the network group'),
          ),
        }),
        v.metadata({ examples: [{ networkIds: ['N_839506', 'N_17389'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks/moves',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          moveIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/moves',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          network: v.pipe(
            v.object({ id: v.pipe(v.string(), v.description('ID of the network to move')) }),
            v.description('Network to be moved'),
          ),
          organizations: v.pipe(
            v.object({
              target: v.pipe(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('ID of the organization to which the network is moving'),
                  ),
                }),
                v.description('The organization to which the network is moving'),
              ),
            }),
            v.description('Organizations involved in the network move'),
          ),
          simulate: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'If true, simulates the network move and validates the operation without committing changes. The network will remain in the source organization.',
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              network: { id: 'N_569142402909112097' },
              organizations: { target: { id: '146308' } },
              simulate: false,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/openapiSpec',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          version: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [2, 3] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(2), v.literal(3)]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/assignments/byClient',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.object({
        perPage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        startingAfter: v.optional(v.string()),
        endingBefore: v.optional(v.string()),
        t0: v.optional(v.string()),
        timespan: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
        ),
        includeUndetectedClients: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        networkIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/applicationCategories',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/rulesets',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          rulesetIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          name: v.string(),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/firewall/rulesets',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the firewall ruleset')),
          description: v.optional(
            v.pipe(v.string(), v.description('Description of the firewall ruleset')),
          ),
        }),
        v.metadata({
          examples: [{ name: 'Block Social Media', description: 'Block all Social Media' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          rulesetIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          ruleIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the firewall rule')),
          rulesetId: v.pipe(
            v.string(),
            v.description('Firewall ruleset ID to associate the rule with'),
          ),
          policy: v.pipe(
            v.picklist(['allow', 'deny']),
            v.description('Rule policy - allow or deny traffic'),
          ),
          enabled: v.optional(v.pipe(v.boolean(), v.description('Whether the rule is enabled'))),
          priority: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Rule priority (lower numbers = higher priority)'),
            ),
          ),
          description: v.optional(
            v.pipe(v.string(), v.description('Description of the firewall rule')),
          ),
          logging: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Whether logging is enabled for traffic matching this rule'),
                  ),
                }),
              ),
              v.description('Logging settings for the rule'),
            ),
          ),
          sources: v.pipe(
            v.object({
              matchCriteria: v.pipe(
                v.array(
                  v.picklist([
                    'addressRanges',
                    'any',
                    'applianceVlans',
                    'policyObjectGroups',
                    'policyObjects',
                    'ports',
                    'siteSpecificVlans',
                  ]),
                ),
                v.description('Source match criteria types'),
              ),
              criteria: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      addressRanges: v.pipe(
                        v.array(v.string()),
                        v.description('Address ranges or addresses'),
                      ),
                      ports: v.pipe(v.array(v.string()), v.description('Port numbers or ranges')),
                      policyObjects: v.pipe(
                        v.array(
                          v.object({ id: v.pipe(v.string(), v.description('Policy object ID')) }),
                        ),
                        v.description('Policy objects'),
                      ),
                      policyObjectGroups: v.pipe(
                        v.array(
                          v.object({
                            id: v.pipe(v.string(), v.description('Policy object group ID')),
                          }),
                        ),
                        v.description('Policy object groups'),
                      ),
                      applianceVlans: v.pipe(
                        v.array(
                          v.object({
                            interfaceId: v.pipe(v.string(), v.description('Interface ID')),
                          }),
                        ),
                        v.description('Appliance VLANs'),
                      ),
                      siteSpecificVlans: v.pipe(
                        v.array(
                          v.object({
                            id: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('VLAN ID (1-4094)'),
                            ),
                            address: v.optional(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    offsets: v.pipe(
                                      v.partial(
                                        v.object({
                                          ipv4: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                            ),
                                          ),
                                          ipv6: v.pipe(
                                            v.string(),
                                            v.description(
                                              "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  "Address offsets added to the VLAN's base network address to form the target host address",
                                ),
                              ),
                            ),
                          }),
                        ),
                        v.description('Site-specific VLANs with address offset configuration.'),
                      ),
                    }),
                  ),
                  v.description(
                    "Source criteria values (not present if 'any' is in matchCriteria)",
                  ),
                ),
              ),
            }),
            v.description(
              'Source traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
            ),
          ),
          destinations: v.pipe(
            v.object({
              matchCriteria: v.pipe(
                v.array(
                  v.picklist([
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
                ),
                v.description('Destination match criteria types'),
              ),
              criteria: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      addressRanges: v.pipe(
                        v.array(v.string()),
                        v.description('Address ranges or addresses'),
                      ),
                      ports: v.pipe(v.array(v.string()), v.description('Port numbers or ranges')),
                      services: v.pipe(
                        v.array(
                          v.object({
                            protocol: v.pipe(v.string(), v.description('Protocol (tcp, udp, etc)')),
                            ports: v.pipe(
                              v.array(v.string()),
                              v.description('Port numbers or ranges'),
                            ),
                          }),
                        ),
                        v.description('Protocol and port services'),
                      ),
                      applicationCategories: v.pipe(
                        v.array(
                          v.object({
                            id: v.pipe(v.string(), v.description('Category ID')),
                            name: v.optional(v.pipe(v.string(), v.description('Category name'))),
                            applications: v.optional(
                              v.pipe(
                                v.array(
                                  v.object({
                                    id: v.pipe(v.string(), v.description('Application ID')),
                                    name: v.optional(
                                      v.pipe(v.string(), v.description('Application name')),
                                    ),
                                  }),
                                ),
                                v.description('Applications in this category'),
                              ),
                            ),
                          }),
                        ),
                        v.description('Application categories'),
                      ),
                      applications: v.pipe(
                        v.array(
                          v.object({
                            id: v.pipe(v.string(), v.description('Application ID')),
                            name: v.optional(v.pipe(v.string(), v.description('Application name'))),
                          }),
                        ),
                        v.description('Applications'),
                      ),
                      policyObjects: v.pipe(
                        v.array(
                          v.object({ id: v.pipe(v.string(), v.description('Policy object ID')) }),
                        ),
                        v.description('Policy objects'),
                      ),
                      policyObjectGroups: v.pipe(
                        v.array(
                          v.object({
                            id: v.pipe(v.string(), v.description('Policy object group ID')),
                          }),
                        ),
                        v.description('Policy object groups'),
                      ),
                      adaptivePolicyGroups: v.pipe(
                        v.array(
                          v.object({
                            id: v.pipe(v.string(), v.description('Adaptive policy group ID')),
                          }),
                        ),
                        v.description('Adaptive policy groups'),
                      ),
                      applianceVlans: v.pipe(
                        v.array(
                          v.object({
                            interfaceId: v.pipe(v.string(), v.description('Interface ID')),
                          }),
                        ),
                        v.description('Appliance VLANs'),
                      ),
                      countries: v.pipe(
                        v.array(
                          v.object({
                            code: v.pipe(
                              v.picklist([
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
                              ]),
                              v.description('Country code (ISO 3166-1 alpha-2)'),
                            ),
                          }),
                        ),
                        v.description('Countries'),
                      ),
                      fqdns: v.pipe(
                        v.array(v.string()),
                        v.description('Fully qualified domain names or wildcard patterns.'),
                      ),
                      siteSpecificVlans: v.pipe(
                        v.array(
                          v.object({
                            id: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('VLAN ID (1-4094)'),
                            ),
                            address: v.optional(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    offsets: v.pipe(
                                      v.partial(
                                        v.object({
                                          ipv4: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                            ),
                                          ),
                                          ipv6: v.pipe(
                                            v.string(),
                                            v.description(
                                              "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                                      ),
                                    ),
                                  }),
                                ),
                                v.description(
                                  "Address offsets added to the VLAN's base network address to form the target host address",
                                ),
                              ),
                            ),
                          }),
                        ),
                        v.description('Site-specific VLANs with address offset configuration.'),
                      ),
                    }),
                  ),
                  v.description(
                    "Destination criteria values (not present if 'any' is in matchCriteria)",
                  ),
                ),
              ),
            }),
            v.description(
              'Destination traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules/:ruleId',
    sValidator('param', v.object({ organizationId: v.string(), ruleId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('Name of the firewall rule')),
            rulesetId: v.pipe(
              v.string(),
              v.description('Firewall ruleset ID to associate the rule with'),
            ),
            policy: v.pipe(
              v.picklist(['allow', 'deny']),
              v.description('Rule policy - allow or deny traffic'),
            ),
            enabled: v.pipe(v.boolean(), v.description('Whether the rule is enabled')),
            priority: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Rule priority (lower numbers = higher priority)'),
            ),
            description: v.pipe(v.string(), v.description('Description of the firewall rule')),
            logging: v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(
                    v.boolean(),
                    v.description('Whether logging is enabled for traffic matching this rule'),
                  ),
                }),
              ),
              v.description('Logging settings for the rule'),
            ),
            sources: v.pipe(
              v.object({
                matchCriteria: v.pipe(
                  v.array(
                    v.picklist([
                      'addressRanges',
                      'any',
                      'applianceVlans',
                      'policyObjectGroups',
                      'policyObjects',
                      'ports',
                      'siteSpecificVlans',
                    ]),
                  ),
                  v.description('Source match criteria types'),
                ),
                criteria: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        addressRanges: v.pipe(
                          v.array(v.string()),
                          v.description('Address ranges or addresses'),
                        ),
                        ports: v.pipe(v.array(v.string()), v.description('Port numbers or ranges')),
                        policyObjects: v.pipe(
                          v.array(
                            v.object({ id: v.pipe(v.string(), v.description('Policy object ID')) }),
                          ),
                          v.description('Policy objects'),
                        ),
                        policyObjectGroups: v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(v.string(), v.description('Policy object group ID')),
                            }),
                          ),
                          v.description('Policy object groups'),
                        ),
                        applianceVlans: v.pipe(
                          v.array(
                            v.object({
                              interfaceId: v.pipe(v.string(), v.description('Interface ID')),
                            }),
                          ),
                          v.description('Appliance VLANs'),
                        ),
                        siteSpecificVlans: v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('VLAN ID (1-4094)'),
                              ),
                              address: v.optional(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      offsets: v.pipe(
                                        v.partial(
                                          v.object({
                                            ipv4: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description(
                                                'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                              ),
                                            ),
                                            ipv6: v.pipe(
                                              v.string(),
                                              v.description(
                                                "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                              ),
                                            ),
                                          }),
                                        ),
                                        v.description(
                                          "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    "Address offsets added to the VLAN's base network address to form the target host address",
                                  ),
                                ),
                              ),
                            }),
                          ),
                          v.description('Site-specific VLANs with address offset configuration.'),
                        ),
                      }),
                    ),
                    v.description(
                      "Source criteria values (not present if 'any' is in matchCriteria)",
                    ),
                  ),
                ),
              }),
              v.description(
                'Source traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
              ),
            ),
            destinations: v.pipe(
              v.object({
                matchCriteria: v.pipe(
                  v.array(
                    v.picklist([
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
                  ),
                  v.description('Destination match criteria types'),
                ),
                criteria: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        addressRanges: v.pipe(
                          v.array(v.string()),
                          v.description('Address ranges or addresses'),
                        ),
                        ports: v.pipe(v.array(v.string()), v.description('Port numbers or ranges')),
                        services: v.pipe(
                          v.array(
                            v.object({
                              protocol: v.pipe(
                                v.string(),
                                v.description('Protocol (tcp, udp, etc)'),
                              ),
                              ports: v.pipe(
                                v.array(v.string()),
                                v.description('Port numbers or ranges'),
                              ),
                            }),
                          ),
                          v.description('Protocol and port services'),
                        ),
                        applicationCategories: v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(v.string(), v.description('Category ID')),
                              name: v.optional(v.pipe(v.string(), v.description('Category name'))),
                              applications: v.optional(
                                v.pipe(
                                  v.array(
                                    v.object({
                                      id: v.pipe(v.string(), v.description('Application ID')),
                                      name: v.optional(
                                        v.pipe(v.string(), v.description('Application name')),
                                      ),
                                    }),
                                  ),
                                  v.description('Applications in this category'),
                                ),
                              ),
                            }),
                          ),
                          v.description('Application categories'),
                        ),
                        applications: v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(v.string(), v.description('Application ID')),
                              name: v.optional(
                                v.pipe(v.string(), v.description('Application name')),
                              ),
                            }),
                          ),
                          v.description('Applications'),
                        ),
                        policyObjects: v.pipe(
                          v.array(
                            v.object({ id: v.pipe(v.string(), v.description('Policy object ID')) }),
                          ),
                          v.description('Policy objects'),
                        ),
                        policyObjectGroups: v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(v.string(), v.description('Policy object group ID')),
                            }),
                          ),
                          v.description('Policy object groups'),
                        ),
                        adaptivePolicyGroups: v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(v.string(), v.description('Adaptive policy group ID')),
                            }),
                          ),
                          v.description('Adaptive policy groups'),
                        ),
                        applianceVlans: v.pipe(
                          v.array(
                            v.object({
                              interfaceId: v.pipe(v.string(), v.description('Interface ID')),
                            }),
                          ),
                          v.description('Appliance VLANs'),
                        ),
                        countries: v.pipe(
                          v.array(
                            v.object({
                              code: v.pipe(
                                v.picklist([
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
                                ]),
                                v.description('Country code (ISO 3166-1 alpha-2)'),
                              ),
                            }),
                          ),
                          v.description('Countries'),
                        ),
                        fqdns: v.pipe(
                          v.array(v.string()),
                          v.description('Fully qualified domain names or wildcard patterns.'),
                        ),
                        siteSpecificVlans: v.pipe(
                          v.array(
                            v.object({
                              id: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('VLAN ID (1-4094)'),
                              ),
                              address: v.optional(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      offsets: v.pipe(
                                        v.partial(
                                          v.object({
                                            ipv4: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description(
                                                'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                              ),
                                            ),
                                            ipv6: v.pipe(
                                              v.string(),
                                              v.description(
                                                "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                              ),
                                            ),
                                          }),
                                        ),
                                        v.description(
                                          "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    "Address offsets added to the VLAN's base network address to form the target host address",
                                  ),
                                ),
                              ),
                            }),
                          ),
                          v.description('Site-specific VLANs with address offset configuration.'),
                        ),
                      }),
                    ),
                    v.description(
                      "Destination criteria values (not present if 'any' is in matchCriteria)",
                    ),
                  ),
                ),
              }),
              v.description(
                'Destination traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
              ),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules/:ruleId',
    sValidator('param', v.object({ organizationId: v.string(), ruleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/firewall/rulesets/:rulesetId',
    sValidator('param', v.object({ organizationId: v.string(), rulesetId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('Name of the firewall ruleset')),
            description: v.pipe(v.string(), v.description('Description of the firewall ruleset')),
          }),
        ),
        v.metadata({
          examples: [{ name: 'Block Social Media', description: 'Block all Social Media' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/firewall/rulesets/:rulesetId',
    sValidator('param', v.object({ organizationId: v.string(), rulesetId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          policyIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the policy')),
          description: v.optional(v.pipe(v.string(), v.description('Description of the policy'))),
        }),
        v.metadata({ examples: [{ name: 'My policy', description: 'My policy description' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/assign',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          policy: v.pipe(
            v.object({ id: v.pipe(v.string(), v.description('Policy ID')) }),
            v.description('Policy to assign adaptive policy groups to'),
          ),
          adaptivePolicyGroups: v.pipe(
            v.array(
              v.object({ id: v.pipe(v.string(), v.description('Adaptive policy group ID')) }),
            ),
            v.description('Adaptive policy groups to assign'),
          ),
        }),
        v.metadata({
          examples: [{ policy: { id: '123' }, adaptivePolicyGroups: [{ id: '1234' }] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/assignments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          assignmentIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          policyIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          adaptivePolicyGroupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/remove',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          policy: v.pipe(
            v.object({ id: v.pipe(v.string(), v.description('Policy ID')) }),
            v.description('Policy to remove adaptive policy groups from'),
          ),
          adaptivePolicyGroups: v.pipe(
            v.array(
              v.object({ id: v.pipe(v.string(), v.description('Adaptive policy group ID')) }),
            ),
            v.description('Adaptive policy groups to remove'),
          ),
        }),
        v.metadata({
          examples: [{ policy: { id: '123' }, adaptivePolicyGroups: [{ id: '1234' }] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assign',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          policy: v.pipe(
            v.object({ id: v.pipe(v.string(), v.description('Policy ID')) }),
            v.description('Policy to assign VLANs to'),
          ),
          vlans: v.pipe(
            v.array(
              v.object({
                interfaceId: v.pipe(v.string(), v.description('Interface ID of the VLAN')),
              }),
            ),
            v.description('VLANs to assign'),
          ),
        }),
        v.metadata({
          examples: [
            { policy: { id: '123' }, vlans: [{ interfaceId: 'L_123456789012345678_vlan_4' }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assignments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          assignmentIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          policyIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          interfaceIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assignments/byVlan',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          search: v.string(),
          vlanIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          interfaceIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/remove',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          policy: v.pipe(
            v.object({ id: v.pipe(v.string(), v.description('Policy ID')) }),
            v.description('Policy to remove VLANs from'),
          ),
          vlans: v.pipe(
            v.array(
              v.object({
                interfaceId: v.pipe(v.string(), v.description('Interface ID of the VLAN')),
              }),
            ),
            v.description('VLANs to remove'),
          ),
        }),
        v.metadata({
          examples: [
            { policy: { id: '123' }, vlans: [{ interfaceId: 'L_123456789012345678_vlan_4' }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          rulesetIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          policyIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          assignmentIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          rulesetId: v.pipe(v.string(), v.description('ID of the ruleset to assign')),
          policyId: v.pipe(v.string(), v.description('ID of the policy to assign the ruleset to')),
          priority: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 1),
            v.description('Priority of the ruleset assignment (lower numbers = higher priority)'),
          ),
          staged: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Stage an assignment without applying it immediately to the policy'),
            ),
          ),
        }),
        v.metadata({
          examples: [{ rulesetId: '456', policyId: '789', priority: 1, staged: false }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/commit',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          policy: v.pipe(
            v.object({ id: v.pipe(v.string(), v.description('Policy ID')) }),
            v.description('Policy in which all staged rulesets will be committed'),
          ),
        }),
        v.metadata({ examples: [{ policy: { id: '123' } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/:assignmentId',
    sValidator('param', v.object({ organizationId: v.string(), assignmentId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            rulesetId: v.pipe(v.string(), v.description('ID of the ruleset to assign')),
            policyId: v.pipe(
              v.string(),
              v.description('ID of the policy to assign the ruleset to'),
            ),
            priority: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Priority of the ruleset assignment (lower numbers = higher priority)'),
            ),
          }),
        ),
        v.metadata({ examples: [{ rulesetId: '456', policyId: '789', priority: 1 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/:assignmentId',
    sValidator('param', v.object({ organizationId: v.string(), assignmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/networks',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          policyIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          firewallTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('vpnInbound')),
          ),
          name: v.string(),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          assignmentIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          policyIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          firewallTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('vpnInbound')),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments/bulkAssign',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          policy: v.pipe(
            v.object({ id: v.pipe(v.string(), v.description('Policy ID')) }),
            v.description('Policy to assign network enforcement targets to'),
          ),
          targets: v.pipe(
            v.array(
              v.object({
                network: v.pipe(
                  v.object({ id: v.pipe(v.string(), v.description('Network ID')) }),
                  v.description('Network to assign to the policy'),
                ),
                firewall: v.pipe(
                  v.object({
                    type: v.pipe(
                      v.literal('vpnInbound'),
                      v.description(
                        "The type of network enforcement target that will determine where a policy's rules will be applied",
                      ),
                    ),
                  }),
                  v.description('Firewall configurations for the network enforcement target'),
                ),
              }),
            ),
            v.description(
              'Network enforcement targets to assign to the specified policy. Maximum 1000 per request.',
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments/bulkDelete',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          policy: v.pipe(
            v.object({ id: v.pipe(v.string(), v.description('Policy ID')) }),
            v.description('Policy to remove network enforcement targets from'),
          ),
          targets: v.pipe(
            v.array(
              v.object({
                network: v.pipe(
                  v.object({ id: v.pipe(v.string(), v.description('Network ID')) }),
                  v.description('Network to remove from the policy'),
                ),
                firewall: v.pipe(
                  v.object({
                    type: v.pipe(
                      v.literal('vpnInbound'),
                      v.description(
                        "The type of network enforcement target that determines where a policy's rules will be applied",
                      ),
                    ),
                  }),
                  v.description('Firewall to remove from the policy'),
                ),
              }),
            ),
            v.description(
              'Network enforcement targets to remove for the specified policy. Maximum 1000 per request.',
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/group/policies/:policyId',
    sValidator('param', v.object({ organizationId: v.string(), policyId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('Name of the policy')),
            description: v.pipe(v.string(), v.description('Description of the policy')),
          }),
        ),
        v.metadata({ examples: [{ name: 'My policy', description: 'My policy description' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/group/policies/:policyId',
    sValidator('param', v.object({ organizationId: v.string(), policyId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policyObjects',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              'Name of a policy object, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
            ),
          ),
          category: v.pipe(
            v.string(),
            v.description('Category of a policy object (one of: adaptivePolicy, network)'),
          ),
          type: v.pipe(
            v.picklist(['adaptivePolicyIpv4Cidr', 'cidr', 'fqdn']),
            v.description(
              'Type of a policy object (one of: adaptivePolicyIpv4Cidr, cidr, fqdn). DEPRECATED: `ipAndMask` is deprecated and will be removed in a future release. Use `cidr` instead.',
            ),
          ),
          cidr: v.optional(
            v.pipe(
              v.string(),
              v.description('CIDR Value of a policy object (e.g. 10.11.12.1/24")'),
            ),
          ),
          fqdn: v.optional(
            v.pipe(
              v.string(),
              v.description('Fully qualified domain name of policy object (e.g. "example.com")'),
            ),
          ),
          mask: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Mask of a policy object (e.g. "255.255.0.0"). Used only with deprecated `type=ipAndMask`.',
              ),
            ),
          ),
          ip: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'IP Address of a policy object (e.g. "1.2.3.4"). Used only with deprecated `type=ipAndMask`.',
              ),
            ),
          ),
          groupIds: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('The IDs of policy object groups the policy object belongs to'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects/groups',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policyObjects/groups',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(
            v.string(),
            v.description(
              'A name for the group of network addresses, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
            ),
          ),
          category: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Category of a policy object group (one of: NetworkObjectGroup, GeoLocationGroup, PortObjectGroup, ApplicationGroup)',
              ),
            ),
          ),
          objectIds: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                "A list of Policy Object ID's that this NetworkObjectGroup should be associated to (note: these ID's will replace the existing associated Policy Objects)",
              ),
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              name: 'Web Servers - Datacenter 10',
              category: 'NetworkObjectGroup',
              objectIds: ['100'],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    sValidator('param', v.object({ organizationId: v.string(), policyObjectGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    sValidator('param', v.object({ organizationId: v.string(), policyObjectGroupId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description(
                'A name for the group of network addresses, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
              ),
            ),
            objectIds: v.pipe(
              v.array(v.string()),
              v.description(
                "A list of Policy Object ID's that this NetworkObjectGroup should be associated to (note: these ID's will replace the existing associated Policy Objects)",
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ name: 'Web Servers - Datacenter 10', objectIds: ['100'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    sValidator('param', v.object({ organizationId: v.string(), policyObjectGroupId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects/:policyObjectId',
    sValidator('param', v.object({ organizationId: v.string(), policyObjectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policyObjects/:policyObjectId',
    sValidator('param', v.object({ organizationId: v.string(), policyObjectId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description(
                'Name of a policy object, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
              ),
            ),
            cidr: v.pipe(
              v.string(),
              v.description('CIDR Value of a policy object (e.g. 10.11.12.1/24")'),
            ),
            fqdn: v.pipe(
              v.string(),
              v.description('Fully qualified domain name of policy object (e.g. "example.com")'),
            ),
            mask: v.pipe(
              v.string(),
              v.description(
                'Mask of a policy object (e.g. "255.255.0.0"). Used only with deprecated `type=ipAndMask`.',
              ),
            ),
            ip: v.pipe(
              v.string(),
              v.description(
                'IP Address of a policy object (e.g. "1.2.3.4"). Used only with deprecated `type=ipAndMask`.',
              ),
            ),
            groupIds: v.pipe(
              v.array(v.string()),
              v.description('The IDs of policy object groups the policy object belongs to'),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policyObjects/:policyObjectId',
    sValidator('param', v.object({ organizationId: v.string(), policyObjectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/saml',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/saml',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            enabled: v.pipe(
              v.boolean(),
              v.description('Boolean for updating SAML SSO enabled settings.'),
            ),
            spInitiated: v.pipe(
              v.partial(
                v.object({
                  subdomain: v.pipe(
                    v.string(),
                    v.description("Organization's unique SSO identifier"),
                  ),
                  idpId: v.pipe(
                    v.string(),
                    v.description('SAML IdP ID for SP-Initiated SSO Authentication'),
                  ),
                }),
              ),
              v.description('SP-Initiated SSO settings'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            {
              enabled: true,
              spInitiated: { subdomain: 'example_subdomain', idpId: 'uu3H_bx28Nnd' },
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/saml/idps',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/saml/idps',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          x509certSha1Fingerprint: v.pipe(
            v.string(),
            v.description(
              'Fingerprint (SHA1) of the SAML certificate provided by your Identity Provider (IdP). This will be used for encryption / validation.',
            ),
          ),
          ssoLoginUrl: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Dashboard will redirect users to this URL to log in again when their sessions expire.',
              ),
            ),
          ),
          sloLogoutUrl: v.optional(
            v.pipe(
              v.string(),
              v.description('Dashboard will redirect users to this URL when they sign out.'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/saml/idps/:idpId',
    sValidator('param', v.object({ organizationId: v.string(), idpId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/saml/idps/:idpId',
    sValidator('param', v.object({ organizationId: v.string(), idpId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            x509certSha1Fingerprint: v.pipe(
              v.string(),
              v.description(
                'Fingerprint (SHA1) of the SAML certificate provided by your Identity Provider (IdP). This will be used for encryption / validation.',
              ),
            ),
            ssoLoginUrl: v.pipe(
              v.string(),
              v.description(
                'Dashboard will redirect users to this URL to log in again when their sessions expire.',
              ),
            ),
            sloLogoutUrl: v.pipe(
              v.string(),
              v.description('Dashboard will redirect users to this URL when they sign out.'),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/saml/idps/:idpId',
    sValidator('param', v.object({ organizationId: v.string(), idpId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/samlRoles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          role: v.pipe(v.string(), v.description('The role of the SAML administrator')),
          orgAccess: v.pipe(
            v.string(),
            v.description(
              "The privilege of the SAML administrator on the organization. Can be one of 'none', 'read-only', 'full' or 'enterprise' or a custom role in the format custom-role:ID:NAME.",
            ),
          ),
          tags: v.optional(
            v.pipe(
              v.array(
                v.object({
                  tag: v.pipe(v.string(), v.description('The name of the tag')),
                  access: v.pipe(
                    v.string(),
                    v.description(
                      "The privilege of the SAML administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only' or a custom role in the format custom-role:ID.",
                    ),
                  ),
                }),
              ),
              v.description('The list of tags that the SAML administrator has privileges on'),
            ),
          ),
          networks: v.optional(
            v.pipe(
              v.array(
                v.object({
                  id: v.pipe(v.string(), v.description('The network ID')),
                  access: v.pipe(
                    v.string(),
                    v.description(
                      "The privilege of the SAML administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'ssid-admin', 'port-tags', 'switchport' or 'switch-port-manager' or a custom role in the format custom-role:ID.",
                    ),
                  ),
                }),
              ),
              v.description('The list of networks that the SAML administrator has privileges on'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator('param', v.object({ organizationId: v.string(), samlRoleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator('param', v.object({ organizationId: v.string(), samlRoleId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            role: v.pipe(v.string(), v.description('The role of the SAML administrator')),
            orgAccess: v.pipe(
              v.string(),
              v.description(
                "The privilege of the SAML administrator on the organization. Can be one of 'none', 'read-only', 'full' or 'enterprise' or a custom role in the format custom-role:ID:NAME.",
              ),
            ),
            tags: v.pipe(
              v.array(
                v.object({
                  tag: v.pipe(v.string(), v.description('The name of the tag')),
                  access: v.pipe(
                    v.string(),
                    v.description(
                      "The privilege of the SAML administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only' or a custom role in the format custom-role:ID.",
                    ),
                  ),
                }),
              ),
              v.description('The list of tags that the SAML administrator has privileges on'),
            ),
            networks: v.pipe(
              v.array(
                v.object({
                  id: v.pipe(v.string(), v.description('The network ID')),
                  access: v.pipe(
                    v.string(),
                    v.description(
                      "The privilege of the SAML administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'ssid-admin', 'port-tags', 'switchport' or 'switch-port-manager' or a custom role in the format custom-role:ID.",
                    ),
                  ),
                }),
              ),
              v.description('The list of networks that the SAML administrator has privileges on'),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator('param', v.object({ organizationId: v.string(), samlRoleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/connectors',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/connectors/batchDelete',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            items: v.pipe(
              v.array(
                v.object({
                  connectorId: v.pipe(v.string(), v.description('Connector ID to delete')),
                }),
              ),
              v.description('List of connectors to delete (maximum 20 items)'),
            ),
          }),
        ),
        v.metadata({ examples: [{ items: [{ connectorId: '123' }] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/integrations',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          api: v.pipe(
            v.object({
              key: v.pipe(
                v.string(),
                v.description('The API key generated for the Secure Access org'),
              ),
              secret: v.pipe(
                v.string(),
                v.description('The API secret generated for the Secure Access org'),
              ),
            }),
            v.description('API credentials'),
          ),
        }),
        v.metadata({ examples: [{ api: { key: 'myApiKey', secret: 'myApiSecret' } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/integrations/:integrationId',
    sValidator('param', v.object({ organizationId: v.string(), integrationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/sase/integrations/:integrationId',
    sValidator('param', v.object({ organizationId: v.string(), integrationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/networks/eligible',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/regions',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          search: v.string(),
          status: v.picklist([
            'bad NAT',
            'bad tunnel',
            'dormant',
            'good',
            'many bad tunnels',
            'no registry',
            'offline',
          ]),
          siteId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/sites/attach',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          items: v.pipe(
            v.array(
              v.object({
                network: v.pipe(
                  v.object({
                    id: v.pipe(v.string(), v.description('Network ID of the site to attach')),
                  }),
                  v.description('Meraki SD-WAN Network to be attached.'),
                ),
                region: v.pipe(
                  v.object({
                    slug: v.pipe(
                      v.string(),
                      v.description(
                        'Unique identifying slug for the region to attach the site in.',
                      ),
                    ),
                  }),
                  v.description('Region metadata for the site.'),
                ),
              }),
            ),
            v.description(
              'List of Meraki SD-WAN sites with the associated regions to be attached.',
            ),
          ),
        }),
        v.metadata({
          examples: [
            { items: [{ network: { id: 'N_1234567890' }, region: { slug: 'us-west-1' } }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites/connectivity/history/bySite',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          siteIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          timespan: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites/connectivity/overview',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/sites/detach',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            items: v.pipe(
              v.array(
                v.object({
                  siteId: v.pipe(v.string(), v.description('Site IDs of the sites to detach')),
                }),
              ),
              v.description('List of Secure Access sites to be detached.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ items: [{ siteId: '1234567890' }] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sase/sites/:siteId',
    sValidator('param', v.object({ organizationId: v.string(), siteId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            siteId: v.pipe(v.string(), v.description('Site ID of the site to update')),
            routing: v.pipe(
              v.object({
                defaultRoute: v.pipe(
                  v.object({
                    enabled: v.pipe(
                      v.boolean(),
                      v.description('Whether the site has default route enabled'),
                    ),
                  }),
                  v.description('Default route configuration for the site'),
                ),
              }),
              v.description('Routing configuration for the site'),
            ),
          }),
        ),
        v.metadata({
          examples: [{ siteId: '1234', routing: { defaultRoute: { enabled: true } } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/gateways/connections/latest',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          sensorSerials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/readings/history',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 604800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(604800),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          metrics: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/readings/latest',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          metrics: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/admins/roles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sm/admins/roles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('The name of the Limited Access Role')),
          scope: v.optional(
            v.pipe(
              v.picklist(['all_tags', 'some', 'without_all_tags', 'without_some']),
              v.description('The scope of the Limited Access Role'),
            ),
          ),
          tags: v.optional(
            v.pipe(v.array(v.string()), v.description('The tags of the Limited Access Role')),
          ),
        }),
        v.metadata({ examples: [{ name: 'sample name', scope: 'all_tags', tags: ['tag'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    sValidator('param', v.object({ organizationId: v.string(), roleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    sValidator('param', v.object({ organizationId: v.string(), roleId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the Limited Access Role')),
            scope: v.pipe(
              v.picklist(['all_tags', 'some', 'without_all_tags', 'without_some']),
              v.description('The scope of the Limited Access Role'),
            ),
            tags: v.pipe(v.array(v.string()), v.description('The tags of the Limited Access Role')),
          }),
        ),
        v.metadata({ examples: [{ name: 'sample name', scope: 'all_tags', tags: ['tag'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    sValidator('param', v.object({ organizationId: v.string(), roleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/apnsCert',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sm/sentry/policies/assignments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          items: v.pipe(
            v.array(
              v.object({
                networkId: v.pipe(v.string(), v.description('The Id of the Network')),
                policies: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        policyId: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The Sentry Policy Id, if updating an existing Sentry Policy',
                            ),
                          ),
                        ),
                        smNetworkId: v.pipe(
                          v.string(),
                          v.description('The Id of the Systems Manager Network'),
                        ),
                        scope: v.pipe(
                          v.picklist([
                            'all',
                            'none',
                            'withAll',
                            'withAny',
                            'withoutAll',
                            'withoutAny',
                          ]),
                          v.description('The scope of the Sentry Policy'),
                        ),
                        tags: v.pipe(
                          v.array(v.string()),
                          v.description('The tags for the Sentry Policy'),
                        ),
                        groupPolicyId: v.pipe(v.string(), v.description('The Group Policy Id')),
                      }),
                    ),
                    v.description('Array of Sentry Group Policies for the Network'),
                  ),
                ),
              }),
            ),
            v.description('Sentry Group Policies for the Organization keyed by Network Id'),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/sentry/policies/assignments/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/vppAccounts',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/vppAccounts/:vppAccountId',
    sValidator('param', v.object({ organizationId: v.string(), vppAccountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/snmp',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/snmp',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            v2cEnabled: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating whether SNMP version 2c is enabled for the organization.',
              ),
            ),
            v3Enabled: v.pipe(
              v.boolean(),
              v.description(
                'Boolean indicating whether SNMP version 3 is enabled for the organization.',
              ),
            ),
            v3AuthMode: v.pipe(
              v.picklist(['MD5', 'SHA', 'SHA256', 'SHA384', 'SHA512']),
              v.description(
                "The SNMP version 3 authentication mode. Can be one of 'SHA', 'MD5', 'SHA256', 'SHA384', or 'SHA512'. MD5 is not supported in the Cisco Meraki US Government Region.",
              ),
            ),
            v3AuthPass: v.pipe(
              v.string(),
              v.description(
                'The SNMP version 3 authentication password. Must be at least 8 characters if specified.',
              ),
            ),
            v3PrivMode: v.pipe(
              v.picklist(['AES128', 'DES']),
              v.description("The SNMP version 3 privacy mode. Can be either 'DES' or 'AES128'."),
            ),
            v3PrivPass: v.pipe(
              v.string(),
              v.description(
                'The SNMP version 3 privacy password. Must be at least 8 characters if specified.',
              ),
            ),
            peerIps: v.pipe(
              v.array(v.string()),
              v.description(
                'The list of IPv4 addresses that are allowed to access the SNMP server.',
              ),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/spaces/integrate/status',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/spaces/integration/remove',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/splash/assets/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/splash/assets/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/splash/themes',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/splash/themes',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('theme name')),
            baseTheme: v.pipe(v.string(), v.description('base theme id ')),
          }),
        ),
        v.metadata({ examples: [{}] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/splash/themes/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/splash/themes/:themeIdentifier/assets',
    sValidator('param', v.object({ organizationId: v.string(), themeIdentifier: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('File name. Will overwrite files with same name.'),
            ),
            content: v.pipe(v.string(), v.description('a file containing the asset content')),
          }),
        ),
        v.metadata({ examples: [{}] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/dailyConsumerMetrics/networks',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2764800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2764800),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/deviceCategories',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/deviceCategories/aggregated',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2764800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2764800),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/devices',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2764800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2764800),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/networks',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2764800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2764800),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/networks/aggregated',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2764800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2764800),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/switch/power/history',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 16070400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(16070400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/appliances/byUtilization',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkTag: v.string(),
          deviceTag: v.string(),
          quantity: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ssidName: v.string(),
          usageUplink: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1500, maximum: 16070400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(1500),
            v.maxValue(16070400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/applications/byUsage',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkTag: v.string(),
          device: v.string(),
          networkId: v.string(),
          quantity: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ssidName: v.string(),
          usageUplink: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1500, maximum: 16070400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(1500),
            v.maxValue(16070400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/applications/categories/byUsage',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkTag: v.string(),
          deviceTag: v.string(),
          networkId: v.string(),
          quantity: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ssidName: v.string(),
          usageUplink: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1500, maximum: 16070400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(1500),
            v.maxValue(16070400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/clients/byUsage',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkTag: v.string(),
          deviceTag: v.string(),
          quantity: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ssidName: v.string(),
          usageUplink: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 28800, maximum: 16070400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(28800),
            v.maxValue(16070400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/clients/manufacturers/byUsage',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkTag: v.string(),
          deviceTag: v.string(),
          quantity: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ssidName: v.string(),
          usageUplink: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 16070400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(16070400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/devices/byUsage',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkTag: v.string(),
          deviceTag: v.string(),
          quantity: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ssidName: v.string(),
          usageUplink: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 28800, maximum: 16070400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(28800),
            v.maxValue(16070400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/devices/models/byUsage',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkTag: v.string(),
          deviceTag: v.string(),
          quantity: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ssidName: v.string(),
          usageUplink: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 28800, maximum: 16070400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(28800),
            v.maxValue(16070400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/networks/byStatus',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkTag: v.string(),
          deviceTag: v.string(),
          quantity: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ssidName: v.string(),
          usageUplink: v.string(),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/ssids/byUsage',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkTag: v.string(),
          deviceTag: v.string(),
          quantity: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ssidName: v.string(),
          usageUplink: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 28800, maximum: 16070400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(28800),
            v.maxValue(16070400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/switches/byEnergyUsage',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkTag: v.string(),
          deviceTag: v.string(),
          quantity: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          ssidName: v.string(),
          usageUplink: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1500, maximum: 16070400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(1500),
            v.maxValue(16070400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/switch/devices/clone',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          sourceSerial: v.pipe(
            v.string(),
            v.description(
              'Serial number of the source switch (must be on a network not bound to a template)',
            ),
          ),
          targetSerials: v.pipe(
            v.array(v.string()),
            v.description(
              'Array of serial numbers of one or more target switches (must be on a network not bound to a template)',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              sourceSerial: 'Q234-ABCD-5678',
              targetSerials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/bySwitch',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          configurationUpdatedAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          mac: v.string(),
          macs: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          name: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          portProfileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serial: v.string(),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/clients/overview/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          configurationUpdatedAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          mac: v.string(),
          macs: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          name: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          portProfileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serial: v.string(),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/overview',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 43200, maximum: 16070400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(43200),
            v.maxValue(16070400),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/statuses/bySwitch',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          configurationUpdatedAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          mac: v.string(),
          macs: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          name: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          portProfileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serial: v.string(),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/topology/discovery/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          configurationUpdatedAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          mac: v.string(),
          macs: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          name: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          portProfileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serial: v.string(),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/usage/history/byDevice/byInterval',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          interval: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          configurationUpdatedAfter: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          mac: v.string(),
          macs: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          name: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          portProfileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serial: v.string(),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/uplinks/statuses',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          iccids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/alertTypes',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          productType: v.picklist([
            'appliance',
            'camera',
            'cellularGateway',
            'platform',
            'sensor',
            'sm',
            'switch',
            'wireless',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/callbacks/statuses/:callbackId',
    sValidator('param', v.object({ organizationId: v.string(), callbackId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/logs',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2592000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2592000),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          url: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/airMarshal/rules',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/airMarshal/settings/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/connections/impacted/byNetwork/bySsid',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkGroupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 300, maximum: 604800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(300),
            v.maxValue(604800),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/overview/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          campusGatewayClusterIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 3600, maximum: 604800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(3600),
            v.maxValue(604800),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkGroupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          gatewayNetworkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          usageUnits: v.picklist(['GB', 'KB', 'MB', 'TB']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/byNetwork/bySsid',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 3600, maximum: 604800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(3600),
            v.maxValue(604800),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkGroupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          ssidIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          ssidNames: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          gatewayNetworkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          usageUnits: v.picklist(['GB', 'KB', 'MB', 'TB']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/bySsid',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 3600, maximum: 604800 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(3600),
            v.maxValue(604800),
          ),
          ssidNames: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkGroupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          gatewayNetworkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          usageUnits: v.picklist(['GB', 'KB', 'MB', 'TB']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 7776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(7776000),
          ),
          interval: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 7776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(7776000),
          ),
          interval: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/history/byDevice/byInterval',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          interval: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/history/byNetwork/byInterval',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          interval: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/ethernet/statuses',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byClient',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          ssids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          bands: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          macs: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 300, maximum: 7776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(300),
            v.maxValue(7776000),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          ssids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          bands: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 300, maximum: 7776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(300),
            v.maxValue(7776000),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          ssids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          bands: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 300, maximum: 7776000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.minValue(300),
            v.maxValue(7776000),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/power/mode/history',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 86400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(86400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          search: v.string(),
          sortBy: v.picklist(['afterAction', 'createdAt', 'deploymentId', 'name', 'status']),
          sortOrder: v.picklist(['asc', 'desc']),
          deploymentType: v.picklist(['deploy', 'replace']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          items: v.pipe(
            v.array(
              v.object({
                deploymentId: v.optional(
                  v.pipe(v.string(), v.description('zero touch deployment request identifier')),
                ),
                devices: v.pipe(
                  v.object({
                    old: v.optional(
                      v.pipe(
                        v.partial(
                          v.object({
                            serial: v.pipe(
                              v.string(),
                              v.description('Serial number of the old device'),
                            ),
                            afterAction: v.pipe(
                              v.string(),
                              v.description('Action to be taken on the old device'),
                            ),
                            name: v.pipe(v.string(), v.description('Name of the old device')),
                            model: v.pipe(v.string(), v.description('Model of the old device')),
                            mac: v.pipe(v.string(), v.description('MAC address of the old device')),
                            tags: v.pipe(
                              v.array(v.string()),
                              v.description('Tag(s) of the old device'),
                            ),
                            rfProfile: v.pipe(
                              v.partial(
                                v.object({
                                  id: v.pipe(v.string(), v.description('ID of the RF profile')),
                                  name: v.pipe(v.string(), v.description('Name of the RF profile')),
                                }),
                              ),
                              v.description('RF profile of the old device'),
                            ),
                          }),
                        ),
                        v.description('Old device'),
                      ),
                    ),
                    new: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(
                            v.string(),
                            v.description('Serial number of the new device'),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Name of the new device or serial number if not named'),
                          ),
                          model: v.pipe(v.string(), v.description('Model of the new device')),
                          mac: v.pipe(v.string(), v.description('MAC address of the new device')),
                          tags: v.pipe(
                            v.array(v.string()),
                            v.description('Tag(s) of the new device'),
                          ),
                          rfProfile: v.pipe(
                            v.partial(
                              v.object({
                                id: v.pipe(
                                  v.string(),
                                  v.description('ID of RfProfile for new device'),
                                ),
                                name: v.pipe(
                                  v.string(),
                                  v.description('Name of RfProfile for new device'),
                                ),
                              }),
                            ),
                            v.description('RF profile of the new device'),
                          ),
                        }),
                      ),
                      v.description('New device'),
                    ),
                  }),
                  v.description('An array composed of old and new devices'),
                ),
                status: v.pipe(
                  v.string(),
                  v.description(
                    'Status of the zero touch deployment request. enum = [ready, in progress, completed, failed]',
                  ),
                ),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'Type of the zero touch deployment request. enum = [deploy, replace]',
                  ),
                ),
                network: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description('ID of the network the device is being added to'),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('Name of the network the device is being added to'),
                        ),
                      }),
                    ),
                    v.description('Network information'),
                  ),
                ),
                createdAt: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'Timestamp of when the zero touch deployment request was created',
                    ),
                  ),
                ),
                requestedAt: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'Timestamp of when the zero touch deployment request was created',
                    ),
                  ),
                ),
                lastUpdatedAt: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'Timestamp of when the zero touch deployment request was last updated',
                    ),
                  ),
                ),
                completedAt: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'Timestamp of when the zero touch deployment request was completed',
                    ),
                  ),
                ),
                errors: v.optional(
                  v.pipe(v.array(v.string()), v.description('Array of error message(s) if any')),
                ),
              }),
            ),
            v.description('List of zero touch deployments to create'),
          ),
          meta: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  counts: v.pipe(
                    v.partial(
                      v.object({
                        items: v.pipe(
                          v.partial(
                            v.object({
                              total: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('The total number of items in the dataset'),
                              ),
                              remaining: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'The number of items in the dataset that are available on subsequent pages',
                                ),
                              ),
                            }),
                          ),
                          v.description('Counts relating to the paginated items'),
                        ),
                      }),
                    ),
                    v.description('Counts relating to the paginated dataset'),
                  ),
                }),
              ),
              v.description('Metadata relevant to the paginated dataset'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          items: v.pipe(
            v.array(
              v.object({
                deploymentId: v.optional(
                  v.pipe(v.string(), v.description('zero touch deployment request identifier')),
                ),
                devices: v.pipe(
                  v.object({
                    old: v.optional(
                      v.pipe(
                        v.partial(
                          v.object({
                            serial: v.pipe(
                              v.string(),
                              v.description('Serial number of the old device'),
                            ),
                            afterAction: v.pipe(
                              v.string(),
                              v.description('Action to be taken on the old device'),
                            ),
                            name: v.pipe(v.string(), v.description('Name of the old device')),
                            model: v.pipe(v.string(), v.description('Model of the old device')),
                            mac: v.pipe(v.string(), v.description('MAC address of the old device')),
                            tags: v.pipe(
                              v.array(v.string()),
                              v.description('Tag(s) of the old device'),
                            ),
                            rfProfile: v.pipe(
                              v.partial(
                                v.object({
                                  id: v.pipe(v.string(), v.description('ID of the RF profile')),
                                  name: v.pipe(v.string(), v.description('Name of the RF profile')),
                                }),
                              ),
                              v.description('RF profile of the old device'),
                            ),
                          }),
                        ),
                        v.description('Old device'),
                      ),
                    ),
                    new: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(
                            v.string(),
                            v.description('Serial number of the new device'),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('Name of the new device or serial number if not named'),
                          ),
                          model: v.pipe(v.string(), v.description('Model of the new device')),
                          mac: v.pipe(v.string(), v.description('MAC address of the new device')),
                          tags: v.pipe(
                            v.array(v.string()),
                            v.description('Tag(s) of the new device'),
                          ),
                          rfProfile: v.pipe(
                            v.partial(
                              v.object({
                                id: v.pipe(
                                  v.string(),
                                  v.description('ID of RfProfile for new device'),
                                ),
                                name: v.pipe(
                                  v.string(),
                                  v.description('Name of RfProfile for new device'),
                                ),
                              }),
                            ),
                            v.description('RF profile of the new device'),
                          ),
                        }),
                      ),
                      v.description('New device'),
                    ),
                  }),
                  v.description('An array composed of old and new devices'),
                ),
                status: v.pipe(
                  v.string(),
                  v.description(
                    'Status of the zero touch deployment request. enum = [ready, in progress, completed, failed]',
                  ),
                ),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'Type of the zero touch deployment request. enum = [deploy, replace]',
                  ),
                ),
                network: v.optional(
                  v.pipe(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description('ID of the network the device is being added to'),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description('Name of the network the device is being added to'),
                        ),
                      }),
                    ),
                    v.description('Network information'),
                  ),
                ),
                createdAt: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'Timestamp of when the zero touch deployment request was created',
                    ),
                  ),
                ),
                requestedAt: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'Timestamp of when the zero touch deployment request was created',
                    ),
                  ),
                ),
                lastUpdatedAt: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'Timestamp of when the zero touch deployment request was last updated',
                    ),
                  ),
                ),
                completedAt: v.optional(
                  v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description(
                      'Timestamp of when the zero touch deployment request was completed',
                    ),
                  ),
                ),
                errors: v.optional(
                  v.pipe(v.array(v.string()), v.description('Array of error message(s) if any')),
                ),
              }),
            ),
            v.description('List of zero touch deployments to create'),
          ),
          meta: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  counts: v.pipe(
                    v.partial(
                      v.object({
                        items: v.pipe(
                          v.partial(
                            v.object({
                              total: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('The total number of items in the dataset'),
                              ),
                              remaining: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'The number of items in the dataset that are available on subsequent pages',
                                ),
                              ),
                            }),
                          ),
                          v.description('Counts relating to the paginated items'),
                        ),
                      }),
                    ),
                    v.description('Counts relating to the paginated dataset'),
                  ),
                }),
              ),
              v.description('Metadata relevant to the paginated dataset'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments/:deploymentId',
    sValidator('param', v.object({ organizationId: v.string(), deploymentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          certificateAuthorityIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            status: v.pipe(
              v.string(),
              v.description(
                'The "status" to update the Certificate Authority to. Only valid option is "trusted".',
              ),
            ),
            certificateAuthorityId: v.pipe(
              v.string(),
              v.description('The ID of the Certificate Authority to update.'),
            ),
          }),
        ),
        v.metadata({ examples: [{ status: 'trusted', certificateAuthorityId: '1234' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities/crls',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          certificateAuthorityIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities/crls/deltas',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          certificateAuthorityIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/system/cpu/load/history',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 86400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(86400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/wirelessControllers/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          controllerSerials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/location/scanning/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/location/scanning/receivers',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/location/scanning/receivers',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          network: v.pipe(
            v.object({ id: v.pipe(v.string(), v.description('Network ID')) }),
            v.description('Add scanning API receiver for network'),
          ),
          url: v.pipe(v.string(), v.description('Receiver Url')),
          version: v.pipe(v.string(), v.description('Scanning API Version')),
          radio: v.pipe(
            v.object({
              type: v.pipe(v.string(), v.description('Radio Type whether WiFi or Bluetooth')),
            }),
            v.description('Add scanning API Radio'),
          ),
          sharedSecret: v.pipe(v.string(), v.description('Secret Value for Receiver')),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/location/scanning/receivers/:receiverId',
    sValidator('param', v.object({ organizationId: v.string(), receiverId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            url: v.pipe(v.string(), v.description('Receiver Url')),
            version: v.pipe(v.string(), v.description('Scanning API Version')),
            radio: v.pipe(
              v.partial(
                v.object({
                  type: v.pipe(v.string(), v.description('Radio Type whether WiFi or Bluetooth')),
                }),
              ),
              v.description('Add scanning API Radio'),
            ),
          }),
        ),
        v.metadata({
          examples: [{ url: 'https://www.myreceiver.com', version: '3', radio: { type: 'Wi-Fi' } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/location/scanning/receivers/:receiverId',
    sValidator('param', v.object({ organizationId: v.string(), receiverId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/mqtt/settings',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/mqtt/settings',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          network: v.pipe(
            v.object({ id: v.pipe(v.string(), v.description('Network ID')) }),
            v.description('Add MQTT Settings for network'),
          ),
          mqtt: v.pipe(
            v.object({
              enabled: v.pipe(v.boolean(), v.description('MQTT Enabled')),
              topic: v.optional(v.pipe(v.string(), v.description('MQTT Topic'))),
              messageFields: v.optional(
                v.pipe(
                  v.array(v.string()),
                  v.description(
                    'Select fields to populate in MQTT messages. Valid types are: RSSI, AP MAC address, Client MAC address, Timestamp, Radio, Network ID, Beacon type, Raw payload, Client UUID, Client major value, Client minor value, Signal power, Band, Slot ID',
                  ),
                ),
              ),
              publishing: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      frequency: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'MQTT Publishing Frequency in seconds. Will be between 1 and 2147483647. Default is 1 second',
                        ),
                      ),
                      qos: v.pipe(
                        v.union([v.literal(0), v.literal(1), v.literal(2)]),
                        v.description('MQTT Publishing QoS. Valid types are: 0, 1, 2'),
                      ),
                    }),
                  ),
                  v.description('MQTT Publishing Settings'),
                ),
              ),
              broker: v.optional(
                v.pipe(
                  v.partial(
                    v.object({ name: v.pipe(v.string(), v.description('Broker Config Name')) }),
                  ),
                  v.description('MQTT Broker Settings for network'),
                ),
              ),
            }),
            v.description('MQTT Settings for network'),
          ),
          ble: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(v.boolean(), v.description('BLE Enabled')),
                  type: v.pipe(
                    v.picklist(['all', 'eddystone', 'ibeacon', 'unknown']),
                    v.description(
                      'BLE type of clients to publish telemetry. Valid types are: all, ibeacon, eddystone, unknown',
                    ),
                  ),
                  flush: v.pipe(
                    v.partial(
                      v.object({
                        frequency: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'BLE Flush frequency in seconds. Will be between 1 and 2147483647. Default is 60 seconds',
                          ),
                        ),
                      }),
                    ),
                    v.description('BLE Flush frequency'),
                  ),
                  allowLists: v.pipe(
                    v.partial(
                      v.object({
                        uuids: v.pipe(v.array(v.string()), v.description('Allowed UUID List')),
                        macs: v.pipe(v.array(v.string()), v.description('Allowed MAC List')),
                      }),
                    ),
                    v.description('Allowed List for MAC and UUID'),
                  ),
                  hysteresis: v.pipe(
                    v.partial(
                      v.object({
                        enabled: v.pipe(v.boolean(), v.description('BLE Hysteresis Enabled')),
                        threshold: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'BLE Threshold. Will be between 1 and 2147483647. Default is 1 second',
                          ),
                        ),
                      }),
                    ),
                    v.description('BLE Hysteresis Settings for network'),
                  ),
                }),
              ),
              v.description('MQTT BLE Settings for network'),
            ),
          ),
          wifi: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  enabled: v.pipe(v.boolean(), v.description('Wi-Fi Enabled')),
                  type: v.pipe(
                    v.picklist(['associated', 'visible']),
                    v.description('Wi-Fi client type. Valid types are: visible, associated'),
                  ),
                  flush: v.pipe(
                    v.partial(
                      v.object({
                        frequency: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Wi-Fi Flush frequency in seconds. Will be between 1 and 2147483647. Default is 60 seconds',
                          ),
                        ),
                      }),
                    ),
                    v.description('BLE Flush frequency'),
                  ),
                  allowLists: v.pipe(
                    v.partial(
                      v.object({
                        macs: v.pipe(v.array(v.string()), v.description('Allowed MAC List')),
                      }),
                    ),
                    v.description('Allowed List for MAC and UUID'),
                  ),
                  hysteresis: v.pipe(
                    v.partial(
                      v.object({
                        enabled: v.pipe(v.boolean(), v.description('Wi-Fi Hysteresis Enabled ')),
                        threshold: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Wi-Fi Threshold. Will be between 1 and 2147483647. Default is 1 second',
                          ),
                        ),
                      }),
                    ),
                    v.description('Wi-Fi Hysteresis Settings for network'),
                  ),
                }),
              ),
              v.description('MQTT Wi-Fi Settings for network'),
            ),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/radio/autoRf/channels/recalculate',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          networkIds: v.pipe(
            v.array(v.string()),
            v.description('A list of network ids (limit: 15).'),
          ),
        }),
        v.metadata({ examples: [{ networkIds: ['N_678910', 'L_12345'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/radio/overrides/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/radio/rrm/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sortOrder: v.picklist(['ascending', 'descending']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/rfProfiles/assignments/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          productTypes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
          ),
          name: v.string(),
          mac: v.string(),
          serial: v.string(),
          model: v.string(),
          macs: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          models: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          ssids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  enum: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
                }),
                v.transform((input) => Number(input)),
                v.union([
                  v.literal(0),
                  v.literal(1),
                  v.literal(2),
                  v.literal(3),
                  v.literal(4),
                  v.literal(5),
                  v.literal(6),
                  v.literal(7),
                  v.literal(8),
                  v.literal(9),
                  v.literal(10),
                  v.literal(11),
                  v.literal(12),
                  v.literal(13),
                  v.literal(14),
                ]),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          description: v.optional(
            v.pipe(v.string(), v.description('The description of mac address')),
          ),
          client: v.pipe(
            v.object({ mac: v.pipe(v.string(), v.description('L2 Isolation mac address')) }),
            v.description('The client of allowlist'),
          ),
          ssid: v.pipe(
            v.object({
              number: v.pipe(v.pipe(v.number(), v.integer()), v.description('The number of SSID')),
            }),
            v.description('The SSID that allowlist belongs to'),
          ),
          network: v.pipe(
            v.object({ id: v.pipe(v.string(), v.description('The ID of network')) }),
            v.description('The Network that allowlist belongs to'),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries/:entryId',
    sValidator('param', v.object({ organizationId: v.string(), entryId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            description: v.pipe(v.string(), v.description('The description of mac address')),
            client: v.pipe(
              v.partial(
                v.object({ mac: v.pipe(v.string(), v.description('L2 Isolation mac address')) }),
              ),
              v.description('The client of allowlist'),
            ),
          }),
        ),
        v.metadata({
          examples: [{ description: 'Example mac address', client: { mac: 'A1:B2:C3:D4:E5:F6' } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries/:entryId',
    sValidator('param', v.object({ organizationId: v.string(), entryId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/openRoaming/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          includeDisabledSsids: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/owe/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          sortBy: v.literal('name'),
          sortOrder: v.picklist(['asc', 'desc']),
          profileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/profiles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          name: v.pipe(v.string(), v.description('Name of the SSID profile')),
          precedence: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  radius: v.pipe(
                    v.picklist(['network', 'profile']),
                    v.description(
                      "Source of RADIUS configuration - 'profile' means profile-level config takes precedence, 'network' means SSID-level config takes precedence",
                    ),
                  ),
                }),
              ),
              v.description('Precedence configuration for the SSID profile'),
            ),
          ),
          ssid: v.pipe(
            v.object({
              name: v.pipe(v.string(), v.description('SSID name')),
              advertisement: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      enabled: v.pipe(v.boolean(), v.description('Whether the SSID is advertised')),
                    }),
                  ),
                  v.description('SSID advertisement settings'),
                ),
              ),
              security: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      mode: v.pipe(
                        v.picklist([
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
                        ]),
                        v.description('Security mode of the SSID'),
                      ),
                      protocol: v.pipe(
                        v.picklist([
                          'WPA1 and WPA2',
                          'WPA2 only',
                          'WPA3 192-bit Security',
                          'WPA3 Transition Mode',
                          'WPA3 only',
                        ]),
                        v.description('Security protocol used by the SSID'),
                      ),
                      encryption: v.pipe(
                        v.partial(
                          v.object({
                            ciphers: v.pipe(
                              v.array(v.picklist(['CCMP 128', 'GCMP 256'])),
                              v.description(
                                'Encryption ciphers used by the SSID (applicable for WPA3 only)',
                              ),
                            ),
                            akms: v.pipe(
                              v.array(v.picklist(['SAE', 'SAE-EXT'])),
                              v.description(
                                'Authentication key management systems used by the SSID (applicable for WPA3 only)',
                              ),
                            ),
                            passphrase: v.pipe(
                              v.string(),
                              v.description('Passphrase for the SSID'),
                            ),
                            dot11w: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description('Whether 802.11w is enabled'),
                                  ),
                                  required: v.pipe(
                                    v.boolean(),
                                    v.description('Whether 802.11w is required'),
                                  ),
                                }),
                              ),
                              v.description('802.11w settings'),
                            ),
                            dot11r: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description('Whether 802.11r is enabled'),
                                  ),
                                  adaptive: v.pipe(
                                    v.boolean(),
                                    v.description('Whether 802.11r is adaptive'),
                                  ),
                                }),
                              ),
                              v.description('802.11r settings'),
                            ),
                          }),
                        ),
                        v.description('Encryption settings for the SSID'),
                      ),
                      identityPassphrase: v.pipe(
                        v.partial(
                          v.object({
                            personalNetwork: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description('Whether personal network is enabled'),
                                  ),
                                }),
                              ),
                              v.description('Personal network settings'),
                            ),
                          }),
                        ),
                        v.description('Identity passphrase settings'),
                      ),
                    }),
                  ),
                  v.description('Security settings for the SSID'),
                ),
              ),
              radius: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      servers: v.pipe(
                        v.array(
                          v.partial(
                            v.object({ id: v.pipe(v.string(), v.description('RADIUS server ID')) }),
                          ),
                        ),
                        v.description('Organization RADIUS servers, ordered by priority'),
                      ),
                      accounting: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether RADIUS accounting is enabled'),
                            ),
                            updateInterval: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Update interval for RADIUS accounting'),
                            ),
                          }),
                        ),
                        v.description('RADIUS accounting settings'),
                      ),
                      policies: v.pipe(
                        v.partial(
                          v.object({
                            failover: v.pipe(
                              v.partial(
                                v.object({
                                  mode: v.pipe(
                                    v.picklist(['allow', 'deny']),
                                    v.description('Failover mode'),
                                  ),
                                }),
                              ),
                              v.description('Failover policy'),
                            ),
                            loadBalancing: v.pipe(
                              v.partial(
                                v.object({
                                  mode: v.pipe(
                                    v.picklist(['priority', 'round_robin']),
                                    v.description('Load balancing mode'),
                                  ),
                                }),
                              ),
                              v.description('Load balancing policy'),
                            ),
                            fallback: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description('Whether fallback is enabled'),
                                  ),
                                }),
                              ),
                              v.description('Fallback policy'),
                            ),
                            attribute: v.pipe(
                              v.picklist([
                                'Airespace-ACL-Name',
                                'Aruba-User-Role',
                                'Filter-Id',
                                'Reply-Message',
                              ]),
                              v.description('RADIUS attribute for policies'),
                            ),
                          }),
                        ),
                        v.description('RADIUS policies'),
                      ),
                      proxy: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether RADIUS proxy is enabled'),
                            ),
                          }),
                        ),
                        v.description('RADIUS proxy settings'),
                      ),
                      testing: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether RADIUS testing is enabled'),
                            ),
                          }),
                        ),
                        v.description('RADIUS testing settings'),
                      ),
                      identifiers: v.pipe(
                        v.partial(
                          v.object({
                            calledStation: v.pipe(
                              v.string(),
                              v.description('Called station identifier'),
                            ),
                            nas: v.pipe(v.string(), v.description('NAS identifier')),
                          }),
                        ),
                        v.description('RADIUS identifiers'),
                      ),
                      das: v.pipe(
                        v.partial(
                          v.object({
                            coa: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description('Whether CoA is enabled'),
                                  ),
                                }),
                              ),
                              v.description('Change of Authorization settings'),
                            ),
                          }),
                        ),
                        v.description('Direct Access Server settings'),
                      ),
                      eapTimers: v.pipe(
                        v.partial(
                          v.object({
                            timeout: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('General EAP timeout in seconds'),
                            ),
                            identity: v.pipe(
                              v.partial(
                                v.object({
                                  maxRetries: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Maximum number of EAP retries'),
                                  ),
                                  timeout: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('EAP timeout in seconds'),
                                  ),
                                }),
                              ),
                              v.description('EAP settings for identity requests'),
                            ),
                            maxRetries: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Maximum number of general EAP retries'),
                            ),
                            eapolKey: v.pipe(
                              v.partial(
                                v.object({
                                  maxRetries: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Maximum number of EAPOL key retries.'),
                                  ),
                                  timeoutInMs: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('EAPOL Key timeout in milliseconds.'),
                                  ),
                                }),
                              ),
                              v.description('EAPOL Key settings'),
                            ),
                          }),
                        ),
                        v.description('Update the EAP timers settings'),
                      ),
                    }),
                  ),
                  v.description('RADIUS settings for the SSID'),
                ),
              ),
              addressing: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      mode: v.pipe(v.string(), v.description('Addressing mode')),
                      bonjourForwarding: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether Bonjour forwarding is enabled'),
                            ),
                            rules: v.pipe(
                              v.array(
                                v.object({
                                  description: v.optional(
                                    v.pipe(v.string(), v.description('Description of the rule')),
                                  ),
                                  vlan: v.pipe(
                                    v.object({
                                      id: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description('VLAN ID'),
                                      ),
                                    }),
                                    v.description('VLAN settings for the rule'),
                                  ),
                                  services: v.optional(
                                    v.pipe(
                                      v.array(
                                        v.picklist([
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
                                      ),
                                      v.description('Services'),
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Bonjour forwarding rules'),
                            ),
                          }),
                        ),
                        v.description('Bonjour forwarding settings'),
                      ),
                      mdns: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('If true, mDNS is enabled for the SSID or cluster'),
                            ),
                            rules: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    services: v.pipe(
                                      v.array(v.string()),
                                      v.description(
                                        'Predefined or same-organization custom mDNS service keys',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.description('List of mDNS forwarding rules'),
                            ),
                          }),
                        ),
                        v.description('mDNS gateway settings and rules for an SSID and cluster'),
                      ),
                      radius: v.pipe(
                        v.partial(
                          v.object({
                            guest: v.pipe(
                              v.partial(
                                v.object({
                                  vlan: v.pipe(
                                    v.partial(
                                      v.object({
                                        enabled: v.pipe(
                                          v.boolean(),
                                          v.description('Whether guest VLAN is enabled'),
                                        ),
                                      }),
                                    ),
                                    v.description('VLAN settings for guest networks'),
                                  ),
                                }),
                              ),
                              v.description('Guest VLAN settings'),
                            ),
                            overrideVlanTag: v.pipe(
                              v.boolean(),
                              v.description('Whether to override VLAN tag'),
                            ),
                          }),
                        ),
                        v.description('RADIUS addressing settings'),
                      ),
                    }),
                  ),
                  v.description('Addressing settings for the SSID'),
                ),
              ),
              splash: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      mode: v.pipe(
                        v.picklist([
                          'cisco-ise',
                          'click-through',
                          'custom-radius',
                          'disabled',
                          'google-oauth',
                          'microsoft-entra-id',
                        ]),
                        v.description('Splash mode'),
                      ),
                      captivePortal: v.pipe(
                        v.partial(
                          v.object({
                            provider: v.pipe(
                              v.picklist(['external', 'hosted']),
                              v.description('Captive portal provider selection'),
                            ),
                            external: v.pipe(
                              v.partial(
                                v.object({
                                  url: v.pipe(
                                    v.string(),
                                    v.description('External captive portal URL'),
                                  ),
                                }),
                              ),
                              v.description('External captive portal configuration'),
                            ),
                            hosted: v.pipe(
                              v.partial(
                                v.object({
                                  theme: v.pipe(
                                    v.partial(
                                      v.object({
                                        id: v.pipe(
                                          v.string(),
                                          v.description('Splash theme identifier'),
                                        ),
                                      }),
                                    ),
                                    v.description('Hosted theme'),
                                  ),
                                  language: v.pipe(
                                    v.partial(
                                      v.object({
                                        code: v.pipe(
                                          v.picklist([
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
                                          ]),
                                          v.description('Language code'),
                                        ),
                                      }),
                                    ),
                                    v.description('Splash page language'),
                                  ),
                                  consent: v.pipe(
                                    v.partial(
                                      v.object({
                                        required: v.pipe(
                                          v.boolean(),
                                          v.description('Whether users must provide consent'),
                                        ),
                                        message: v.pipe(
                                          v.string(),
                                          v.description('Consent message displayed to users'),
                                        ),
                                      }),
                                    ),
                                    v.description('User consent settings'),
                                  ),
                                }),
                              ),
                              v.description('Hosted splash configuration'),
                            ),
                          }),
                        ),
                        v.description('Captive portal configuration'),
                      ),
                      redirect: v.pipe(
                        v.partial(
                          v.object({
                            override: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Whether users will be redirected to a configured URL after completing the Splash or to the their originally requested URL ',
                                    ),
                                  ),
                                  url: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Custom URL where users will be redirected after completing the Splash',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Override settings for post-Splash redirection'),
                            ),
                          }),
                        ),
                        v.description('Post-Splash redirect settings'),
                      ),
                      timeout: v.pipe(
                        v.union([
                          v.literal(30),
                          v.literal(60),
                          v.literal(120),
                          v.literal(240),
                          v.literal(480),
                          v.literal(720),
                          v.literal(1080),
                          v.literal(1440),
                          v.literal(2880),
                          v.literal(5760),
                          v.literal(7200),
                          v.literal(10080),
                          v.literal(20160),
                          v.literal(43200),
                          v.literal(86400),
                          v.literal(129600),
                        ]),
                        v.description(
                          'Splash timeout in minutes. How often users must complete the Splash',
                        ),
                      ),
                      auth: v.pipe(
                        v.partial(
                          v.object({
                            simultaneousLogins: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Allow the same credentials to be used on multiple devices simultaneously',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Simultaneous login settings'),
                            ),
                            oauth: v.pipe(
                              v.partial(
                                v.object({
                                  domains: v.pipe(
                                    v.array(v.string()),
                                    v.description('Email domains allowed by OAuth'),
                                  ),
                                }),
                              ),
                              v.description('OAuth settings'),
                            ),
                          }),
                        ),
                        v.description('Authentication-related splash settings'),
                      ),
                      controllerUnreachable: v.pipe(
                        v.partial(
                          v.object({
                            mode: v.pipe(
                              v.picklist(['default', 'open', 'restricted']),
                              v.description(
                                'How authentication attempts are handled when the controller is unreachable',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'Behavior when the Meraki Cloud Splash controller is unreachable',
                        ),
                      ),
                      preAccess: v.pipe(
                        v.partial(
                          v.object({
                            mode: v.pipe(
                              v.picklist(['allow-non-http', 'block-all']),
                              v.description('Pre-access mode'),
                            ),
                            walledGarden: v.pipe(
                              v.partial(
                                v.object({
                                  enabled: v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'Allow access to specific IP ranges and domains before Splash',
                                    ),
                                  ),
                                  ranges: v.pipe(
                                    v.array(v.string()),
                                    v.description(
                                      'List of IP address ranges and domains accessible before Splash',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Walled garden settings'),
                            ),
                          }),
                        ),
                        v.description('Pre-access settings before splash completion'),
                      ),
                    }),
                  ),
                  v.description('Splash settings for the SSID'),
                ),
              ),
            }),
            v.description('SSID configuration for the profile'),
          ),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          ssidIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          profileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          profile: v.pipe(
            v.object({ id: v.pipe(v.string(), v.description('SSID profile ID')) }),
            v.description('SSID profile to assign'),
          ),
          ssid: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('SSID ID')),
                number: v.pipe(v.pipe(v.number(), v.integer()), v.description('SSID number')),
              }),
            ),
            v.description('SSID to assign the SSID profile to'),
          ),
          network: v.optional(
            v.pipe(
              v.partial(v.object({ id: v.pipe(v.string(), v.description('Network ID')) })),
              v.description('Network containing the SSID (required if SSID number is used)'),
            ),
          ),
        }),
        v.metadata({
          examples: [
            { profile: { id: '123' }, ssid: { id: '123', number: 1 }, network: { id: 'N_12345' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          ssid: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.description('SSID ID')),
                number: v.pipe(v.pipe(v.number(), v.integer()), v.description('SSID number')),
              }),
            ),
            v.description('SSID to delete the SSID profile assignment of'),
          ),
          network: v.optional(
            v.pipe(
              v.partial(v.object({ id: v.pipe(v.string(), v.description('Network ID')) })),
              v.description('Network containing the SSID (required if SSID number is used)'),
            ),
          ),
        }),
        v.metadata({ examples: [{ ssid: { id: '123', number: 1 }, network: { id: 'N_12345' } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          profileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          networkGroupIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          includeAllNetworks: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          excludeProfileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          sortBy: v.picklist(['group', 'network']),
          sortOrder: v.picklist(['asc', 'desc']),
          search: v.string(),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/overviews',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          name: v.string(),
          sortBy: v.picklist(['attached', 'name']),
          sortOrder: v.picklist(['asc', 'desc']),
          profileIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(1),
          ),
          ssidNumbers: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
            v.maxLength(1),
          ),
          attachable: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/ssids/profiles/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('Name of the SSID profile')),
            ssid: v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.description('SSID name')),
                  advertisement: v.pipe(
                    v.partial(
                      v.object({
                        enabled: v.pipe(
                          v.boolean(),
                          v.description('Whether the SSID is advertised'),
                        ),
                      }),
                    ),
                    v.description('SSID advertisement settings'),
                  ),
                  security: v.pipe(
                    v.partial(
                      v.object({
                        mode: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description('Security mode of the SSID'),
                        ),
                        protocol: v.pipe(
                          v.picklist([
                            'WPA1 and WPA2',
                            'WPA2 only',
                            'WPA3 192-bit Security',
                            'WPA3 Transition Mode',
                            'WPA3 only',
                          ]),
                          v.description('Security protocol used by the SSID'),
                        ),
                        encryption: v.pipe(
                          v.partial(
                            v.object({
                              ciphers: v.pipe(
                                v.array(v.picklist(['CCMP 128', 'GCMP 256'])),
                                v.description(
                                  'Encryption ciphers used by the SSID (applicable for WPA3 only)',
                                ),
                              ),
                              akms: v.pipe(
                                v.array(v.picklist(['SAE', 'SAE-EXT'])),
                                v.description(
                                  'Authentication key management systems used by the SSID (applicable for WPA3 only)',
                                ),
                              ),
                              passphrase: v.pipe(
                                v.string(),
                                v.description('Passphrase for the SSID'),
                              ),
                              dot11w: v.pipe(
                                v.partial(
                                  v.object({
                                    enabled: v.pipe(
                                      v.boolean(),
                                      v.description('Whether 802.11w is enabled'),
                                    ),
                                    required: v.pipe(
                                      v.boolean(),
                                      v.description('Whether 802.11w is required'),
                                    ),
                                  }),
                                ),
                                v.description('802.11w settings'),
                              ),
                              dot11r: v.pipe(
                                v.partial(
                                  v.object({
                                    enabled: v.pipe(
                                      v.boolean(),
                                      v.description('Whether 802.11r is enabled'),
                                    ),
                                    adaptive: v.pipe(
                                      v.boolean(),
                                      v.description('Whether 802.11r is adaptive'),
                                    ),
                                  }),
                                ),
                                v.description('802.11r settings'),
                              ),
                            }),
                          ),
                          v.description('Encryption settings for the SSID'),
                        ),
                        identityPassphrase: v.pipe(
                          v.partial(
                            v.object({
                              personalNetwork: v.pipe(
                                v.partial(
                                  v.object({
                                    enabled: v.pipe(
                                      v.boolean(),
                                      v.description('Whether personal network is enabled'),
                                    ),
                                  }),
                                ),
                                v.description('Personal network settings'),
                              ),
                            }),
                          ),
                          v.description('Identity passphrase settings'),
                        ),
                      }),
                    ),
                    v.description('Security settings for the SSID'),
                  ),
                  radius: v.pipe(
                    v.partial(
                      v.object({
                        servers: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                id: v.pipe(v.string(), v.description('RADIUS server ID')),
                              }),
                            ),
                          ),
                          v.description('Organization RADIUS servers, ordered by priority'),
                        ),
                        accounting: v.pipe(
                          v.partial(
                            v.object({
                              enabled: v.pipe(
                                v.boolean(),
                                v.description('Whether RADIUS accounting is enabled'),
                              ),
                              updateInterval: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Update interval for RADIUS accounting'),
                              ),
                            }),
                          ),
                          v.description('RADIUS accounting settings'),
                        ),
                        policies: v.pipe(
                          v.partial(
                            v.object({
                              failover: v.pipe(
                                v.partial(
                                  v.object({
                                    mode: v.pipe(
                                      v.picklist(['allow', 'deny']),
                                      v.description('Failover mode'),
                                    ),
                                  }),
                                ),
                                v.description('Failover policy'),
                              ),
                              loadBalancing: v.pipe(
                                v.partial(
                                  v.object({
                                    mode: v.pipe(
                                      v.picklist(['priority', 'round_robin']),
                                      v.description('Load balancing mode'),
                                    ),
                                  }),
                                ),
                                v.description('Load balancing policy'),
                              ),
                              fallback: v.pipe(
                                v.partial(
                                  v.object({
                                    enabled: v.pipe(
                                      v.boolean(),
                                      v.description('Whether fallback is enabled'),
                                    ),
                                  }),
                                ),
                                v.description('Fallback policy'),
                              ),
                              attribute: v.pipe(
                                v.picklist([
                                  'Airespace-ACL-Name',
                                  'Aruba-User-Role',
                                  'Filter-Id',
                                  'Reply-Message',
                                ]),
                                v.description('RADIUS attribute for policies'),
                              ),
                            }),
                          ),
                          v.description('RADIUS policies'),
                        ),
                        proxy: v.pipe(
                          v.partial(
                            v.object({
                              enabled: v.pipe(
                                v.boolean(),
                                v.description('Whether RADIUS proxy is enabled'),
                              ),
                            }),
                          ),
                          v.description('RADIUS proxy settings'),
                        ),
                        testing: v.pipe(
                          v.partial(
                            v.object({
                              enabled: v.pipe(
                                v.boolean(),
                                v.description('Whether RADIUS testing is enabled'),
                              ),
                            }),
                          ),
                          v.description('RADIUS testing settings'),
                        ),
                        identifiers: v.pipe(
                          v.partial(
                            v.object({
                              calledStation: v.pipe(
                                v.string(),
                                v.description('Called station identifier'),
                              ),
                              nas: v.pipe(v.string(), v.description('NAS identifier')),
                            }),
                          ),
                          v.description('RADIUS identifiers'),
                        ),
                        das: v.pipe(
                          v.partial(
                            v.object({
                              coa: v.pipe(
                                v.partial(
                                  v.object({
                                    enabled: v.pipe(
                                      v.boolean(),
                                      v.description('Whether CoA is enabled'),
                                    ),
                                  }),
                                ),
                                v.description('Change of Authorization settings'),
                              ),
                            }),
                          ),
                          v.description('Direct Access Server settings'),
                        ),
                        eapTimers: v.pipe(
                          v.partial(
                            v.object({
                              timeout: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('General EAP timeout in seconds'),
                              ),
                              identity: v.pipe(
                                v.partial(
                                  v.object({
                                    maxRetries: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Maximum number of EAP retries'),
                                    ),
                                    timeout: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('EAP timeout in seconds'),
                                    ),
                                  }),
                                ),
                                v.description('EAP settings for identity requests'),
                              ),
                              maxRetries: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Maximum number of general EAP retries'),
                              ),
                              eapolKey: v.pipe(
                                v.partial(
                                  v.object({
                                    maxRetries: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Maximum number of EAPOL key retries.'),
                                    ),
                                    timeoutInMs: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('EAPOL Key timeout in milliseconds.'),
                                    ),
                                  }),
                                ),
                                v.description('EAPOL Key settings'),
                              ),
                            }),
                          ),
                          v.description('Update the EAP timers settings'),
                        ),
                      }),
                    ),
                    v.description('RADIUS settings for the SSID'),
                  ),
                  addressing: v.pipe(
                    v.partial(
                      v.object({
                        bonjourForwarding: v.pipe(
                          v.partial(
                            v.object({
                              enabled: v.pipe(
                                v.boolean(),
                                v.description('Whether Bonjour forwarding is enabled'),
                              ),
                              rules: v.pipe(
                                v.array(
                                  v.object({
                                    description: v.optional(
                                      v.pipe(v.string(), v.description('Description of the rule')),
                                    ),
                                    vlan: v.pipe(
                                      v.object({
                                        id: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('VLAN ID'),
                                        ),
                                      }),
                                      v.description('VLAN settings for the rule'),
                                    ),
                                    services: v.optional(
                                      v.pipe(
                                        v.array(
                                          v.picklist([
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
                                        ),
                                        v.description('Services'),
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('Bonjour forwarding rules'),
                              ),
                            }),
                          ),
                          v.description('Bonjour forwarding settings'),
                        ),
                        mdns: v.pipe(
                          v.partial(
                            v.object({
                              enabled: v.pipe(
                                v.boolean(),
                                v.description('If true, mDNS is enabled for the SSID or cluster'),
                              ),
                              rules: v.pipe(
                                v.array(
                                  v.partial(
                                    v.object({
                                      services: v.pipe(
                                        v.array(v.string()),
                                        v.description(
                                          'Predefined or same-organization custom mDNS service keys',
                                        ),
                                      ),
                                    }),
                                  ),
                                ),
                                v.description('List of mDNS forwarding rules'),
                              ),
                            }),
                          ),
                          v.description('mDNS gateway settings and rules for an SSID and cluster'),
                        ),
                        radius: v.pipe(
                          v.partial(
                            v.object({
                              guest: v.pipe(
                                v.partial(
                                  v.object({
                                    vlan: v.pipe(
                                      v.partial(
                                        v.object({
                                          enabled: v.pipe(
                                            v.boolean(),
                                            v.description('Whether guest VLAN is enabled'),
                                          ),
                                        }),
                                      ),
                                      v.description('VLAN settings for guest networks'),
                                    ),
                                  }),
                                ),
                                v.description('Guest VLAN settings'),
                              ),
                              overrideVlanTag: v.pipe(
                                v.boolean(),
                                v.description('Whether to override VLAN tag'),
                              ),
                            }),
                          ),
                          v.description('RADIUS addressing settings'),
                        ),
                      }),
                    ),
                    v.description('Addressing settings for the SSID'),
                  ),
                  splash: v.pipe(
                    v.partial(
                      v.object({
                        mode: v.pipe(
                          v.picklist([
                            'cisco-ise',
                            'click-through',
                            'custom-radius',
                            'disabled',
                            'google-oauth',
                            'microsoft-entra-id',
                          ]),
                          v.description('Splash mode'),
                        ),
                        captivePortal: v.pipe(
                          v.partial(
                            v.object({
                              provider: v.pipe(
                                v.picklist(['external', 'hosted']),
                                v.description('Captive portal provider selection'),
                              ),
                              external: v.pipe(
                                v.partial(
                                  v.object({
                                    url: v.pipe(
                                      v.string(),
                                      v.description('External captive portal URL'),
                                    ),
                                  }),
                                ),
                                v.description('External captive portal configuration'),
                              ),
                              hosted: v.pipe(
                                v.partial(
                                  v.object({
                                    theme: v.pipe(
                                      v.partial(
                                        v.object({
                                          id: v.pipe(
                                            v.string(),
                                            v.description('Splash theme identifier'),
                                          ),
                                        }),
                                      ),
                                      v.description('Hosted theme'),
                                    ),
                                    language: v.pipe(
                                      v.partial(
                                        v.object({
                                          code: v.pipe(
                                            v.picklist([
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
                                            ]),
                                            v.description('Language code'),
                                          ),
                                        }),
                                      ),
                                      v.description('Splash page language'),
                                    ),
                                    consent: v.pipe(
                                      v.partial(
                                        v.object({
                                          required: v.pipe(
                                            v.boolean(),
                                            v.description('Whether users must provide consent'),
                                          ),
                                          message: v.pipe(
                                            v.string(),
                                            v.description('Consent message displayed to users'),
                                          ),
                                        }),
                                      ),
                                      v.description('User consent settings'),
                                    ),
                                  }),
                                ),
                                v.description('Hosted splash configuration'),
                              ),
                            }),
                          ),
                          v.description('Captive portal configuration'),
                        ),
                        redirect: v.pipe(
                          v.partial(
                            v.object({
                              override: v.pipe(
                                v.partial(
                                  v.object({
                                    enabled: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Whether users will be redirected to a configured URL after completing the Splash or to the their originally requested URL ',
                                      ),
                                    ),
                                    url: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Custom URL where users will be redirected after completing the Splash',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('Override settings for post-Splash redirection'),
                              ),
                            }),
                          ),
                          v.description('Post-Splash redirect settings'),
                        ),
                        timeout: v.pipe(
                          v.union([
                            v.literal(30),
                            v.literal(60),
                            v.literal(120),
                            v.literal(240),
                            v.literal(480),
                            v.literal(720),
                            v.literal(1080),
                            v.literal(1440),
                            v.literal(2880),
                            v.literal(5760),
                            v.literal(7200),
                            v.literal(10080),
                            v.literal(20160),
                            v.literal(43200),
                            v.literal(86400),
                            v.literal(129600),
                          ]),
                          v.description(
                            'Splash timeout in minutes. How often users must complete the Splash',
                          ),
                        ),
                        auth: v.pipe(
                          v.partial(
                            v.object({
                              simultaneousLogins: v.pipe(
                                v.partial(
                                  v.object({
                                    enabled: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Allow the same credentials to be used on multiple devices simultaneously',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('Simultaneous login settings'),
                              ),
                              oauth: v.pipe(
                                v.partial(
                                  v.object({
                                    domains: v.pipe(
                                      v.array(v.string()),
                                      v.description('Email domains allowed by OAuth'),
                                    ),
                                  }),
                                ),
                                v.description('OAuth settings'),
                              ),
                            }),
                          ),
                          v.description('Authentication-related splash settings'),
                        ),
                        controllerUnreachable: v.pipe(
                          v.partial(
                            v.object({
                              mode: v.pipe(
                                v.picklist(['default', 'open', 'restricted']),
                                v.description(
                                  'How authentication attempts are handled when the controller is unreachable',
                                ),
                              ),
                            }),
                          ),
                          v.description(
                            'Behavior when the Meraki Cloud Splash controller is unreachable',
                          ),
                        ),
                        preAccess: v.pipe(
                          v.partial(
                            v.object({
                              mode: v.pipe(
                                v.picklist(['allow-non-http', 'block-all']),
                                v.description('Pre-access mode'),
                              ),
                              walledGarden: v.pipe(
                                v.partial(
                                  v.object({
                                    enabled: v.pipe(
                                      v.boolean(),
                                      v.description(
                                        'Allow access to specific IP ranges and domains before Splash',
                                      ),
                                    ),
                                    ranges: v.pipe(
                                      v.array(v.string()),
                                      v.description(
                                        'List of IP address ranges and domains accessible before Splash',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('Walled garden settings'),
                              ),
                            }),
                          ),
                          v.description('Pre-access settings before splash completion'),
                        ),
                      }),
                    ),
                    v.description('Splash settings for the SSID'),
                  ),
                }),
              ),
              v.description('SSID configuration for the profile'),
            ),
          }),
        ),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/profiles/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/statuses/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          bssids: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          hideDisabled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/byNetwork',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/devices',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          isEnrolled: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/zigbee/devices/:id',
    sValidator('param', v.object({ organizationId: v.string(), id: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.object({
          enrolled: v.pipe(
            v.boolean(),
            v.description('Parameter to enroll or unenroll the zigbee devices'),
          ),
          channel: v.optional(
            v.pipe(v.string(), v.description('The new channel for the zigbee device')),
          ),
        }),
        v.metadata({ examples: [{ enrolled: true, channel: '11' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/zigbee/disenrollments',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            doorLockIds: v.pipe(
              v.array(v.string()),
              v.description('A list of Meraki door lock ids to disenroll from the device'),
            ),
          }),
        ),
        v.metadata({ examples: [{}] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/disenrollments/:disenrollmentId',
    sValidator('param', v.object({ organizationId: v.string(), disenrollmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/doorLocks',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serial: v.string(),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/zigbee/doorLocks/:doorLockId',
    sValidator('param', v.object({ organizationId: v.string(), doorLockId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({ name: v.pipe(v.string(), v.description('Door lock name to update')) }),
        ),
        v.metadata({ examples: [{ name: 'door #123' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/availabilities/changeHistory',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/clients/overview/history/byDevice/byInterval',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
          resolution: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/connections',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          controllerSerials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/statuses/changeHistory/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          includeInterfacesWithoutChanges: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/usage/history/byInterval',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/statuses/changeHistory/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          includeInterfacesWithoutChanges: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/usage/history/byInterval',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/packets/overview/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          names: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 86400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(86400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/usage/history/byInterval',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          names: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/redundancy/failover/history',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/redundancy/statuses',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/system/utilization/history/byInterval',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          t0: v.string(),
          t1: v.string(),
          timespan: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: -3.4028234663852886e38, maximum: 2678400 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
            v.maxValue(2678400),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/overview/byDevice',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          networkIds: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          serials: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          perPage: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          startingAfter: v.string(),
          endingBefore: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
