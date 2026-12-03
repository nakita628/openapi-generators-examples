import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'The name of the organization' }),
          management: Type.Optional(
            Type.Object(
              {
                details: Type.Optional(
                  Type.Array(
                    Type.Object({
                      name: Type.Optional(Type.String({ description: 'Name of management data' })),
                      value: Type.Optional(
                        Type.String({ description: 'Value of management data' }),
                      ),
                    }),
                    { description: 'Details related to organization management, possibly empty' },
                  ),
                ),
              },
              { description: "Information about the organization's management system" },
            ),
          ),
        },
        {
          examples: [
            {
              name: 'My organization',
              management: { details: [{ name: 'MSP ID', value: '123456' }] },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'The name of the organization' })),
          management: Type.Optional(
            Type.Object(
              {
                details: Type.Optional(
                  Type.Array(
                    Type.Object({
                      name: Type.Optional(Type.String({ description: 'Name of management data' })),
                      value: Type.Optional(
                        Type.String({ description: 'Value of management data' }),
                      ),
                    }),
                    { description: 'Details related to organization management, possibly empty' },
                  ),
                ),
              },
              { description: "Information about the organization's management system" },
            ),
          ),
          api: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description: 'If true, enable the access to the Cisco Meraki Dashboard API',
                  }),
                ),
              },
              { description: 'API-specific settings' },
            ),
          ),
          privacy: Type.Optional(
            Type.Object({}, { description: 'Privacy-related settings for the organization.' }),
          ),
        },
        {
          examples: [
            {
              name: 'My organization',
              management: { details: [{ name: 'MSP ID', value: '123456' }] },
              api: { enabled: true },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/actionBatches',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')]),
        ),
        status: Type.Optional(
          Type.Union([Type.Literal('completed'), Type.Literal('failed'), Type.Literal('pending')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/actionBatches',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          confirmed: Type.Optional(
            Type.Boolean({
              description:
                'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
            }),
          ),
          synchronous: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
            }),
          ),
          actions: Type.Array(
            Type.Object({
              resource: Type.String({
                description: 'Unique identifier for the resource to be acted on',
              }),
              operation: Type.String({ description: 'The operation to be used' }),
              body: Type.Optional(
                Type.Object({}, { description: 'The body of the action', default: {} }),
              ),
            }),
            {
              description:
                "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
            },
          ),
          callback: Type.Optional(
            Type.Object(
              {
                url: Type.Optional(
                  Type.String({
                    description:
                      'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                  }),
                ),
                sharedSecret: Type.Optional(
                  Type.String({
                    description:
                      'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                  }),
                ),
                httpServer: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                        }),
                      ),
                    },
                    { description: 'The webhook receiver used for the callback webhook.' },
                  ),
                ),
                payloadTemplate: Type.Optional(
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.String({
                          description:
                            "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                        }),
                      ),
                    },
                    { description: 'The payload template of the webhook used for the callback' },
                  ),
                ),
              },
              {
                description:
                  'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), actionBatchId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), actionBatchId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          confirmed: Type.Optional(
            Type.Boolean({
              description:
                'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
            }),
          ),
          synchronous: Type.Optional(
            Type.Boolean({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
            }),
          ),
        },
        { examples: [{ confirmed: true, synchronous: false }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), actionBatchId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/acls',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/acls',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'Name of the adaptive policy ACL' }),
          description: Type.Optional(
            Type.String({ description: 'Description of the adaptive policy ACL', default: '' }),
          ),
          rules: Type.Array(
            Type.Object({
              policy: Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
                description: "'allow' or 'deny' traffic specified by this rule.",
              }),
              protocol: Type.Union(
                [
                  Type.Literal('any'),
                  Type.Literal('icmp'),
                  Type.Literal('tcp'),
                  Type.Literal('udp'),
                ],
                { description: "The type of protocol (must be 'tcp', 'udp', 'icmp' or 'any')." },
              ),
              srcPort: Type.Optional(
                Type.String({
                  description:
                    "Source port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                }),
              ),
              dstPort: Type.Optional(
                Type.String({
                  description:
                    "Destination port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                }),
              ),
              log: Type.Optional(
                Type.Boolean({
                  description:
                    'If enabled, when this rule is hit an entry will be logged to the event log\n',
                }),
              ),
              tcpEstablished: Type.Optional(
                Type.Boolean({
                  description:
                    "If enabled, means TCP connection with this node must be established.\nCan only be enabled when policy protocol is 'allow tcp'\n",
                }),
              ),
            }),
            { description: 'An ordered array of the adaptive policy ACL rules.' },
          ),
          ipVersion: Type.Union([Type.Literal('any'), Type.Literal('ipv4'), Type.Literal('ipv6')], {
            description: "IP version of adpative policy ACL. One of: 'any', 'ipv4' or 'ipv6'",
          }),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/acls/:aclId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), aclId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/acls/:aclId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), aclId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'Name of the adaptive policy ACL' })),
          description: Type.Optional(
            Type.String({ description: 'Description of the adaptive policy ACL' }),
          ),
          rules: Type.Optional(
            Type.Array(
              Type.Object({
                policy: Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
                  description: "'allow' or 'deny' traffic specified by this rule.",
                }),
                protocol: Type.Union(
                  [
                    Type.Literal('any'),
                    Type.Literal('icmp'),
                    Type.Literal('tcp'),
                    Type.Literal('udp'),
                  ],
                  { description: "The type of protocol (must be 'tcp', 'udp', 'icmp' or 'any')." },
                ),
                srcPort: Type.Optional(
                  Type.String({
                    description:
                      "Source port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                  }),
                ),
                dstPort: Type.Optional(
                  Type.String({
                    description:
                      "Destination port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                  }),
                ),
                log: Type.Optional(
                  Type.Boolean({
                    description:
                      'If enabled, when this rule is hit an entry will be logged to the event log\n',
                  }),
                ),
                tcpEstablished: Type.Optional(
                  Type.Boolean({
                    description:
                      "If enabled, means TCP connection with this node must be established.\nCan only be enabled when policy protocol is 'allow tcp'\n",
                  }),
                ),
              }),
              {
                description:
                  'An ordered array of the adaptive policy ACL rules. An empty array will clear the rules.',
              },
            ),
          ),
          ipVersion: Type.Optional(
            Type.Union([Type.Literal('any'), Type.Literal('ipv4'), Type.Literal('ipv6')], {
              description: "IP version of adpative policy ACL. One of: 'any', 'ipv4' or 'ipv6'",
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/adaptivePolicy/acls/:aclId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), aclId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/groups',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/groups',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'Name of the group' }),
          sgt: Type.Integer({ description: 'SGT value of the group' }),
          description: Type.Optional(
            Type.String({ description: 'Description of the group (default: "")' }),
          ),
          policyObjects: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(Type.String({ description: 'The ID of the policy object' })),
                name: Type.Optional(Type.String({ description: 'The name of the policy object' })),
              }),
              {
                description:
                  "The policy objects that belong to this group; traffic from addresses specified by these policy objects will be tagged with this group's SGT value if no other tagging scheme is being used (each requires one unique attribute) (default: [])",
              },
            ),
          ),
        },
        {
          examples: [
            {
              name: 'Employee Group',
              sgt: 1000,
              description: 'Group of XYZ Corp Employees',
              policyObjects: [{ id: '2345', name: 'Example Policy Object' }],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/groups/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/groups/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'Name of the group' })),
          sgt: Type.Optional(Type.Integer({ description: 'SGT value of the group' })),
          description: Type.Optional(Type.String({ description: 'Description of the group' })),
          policyObjects: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(Type.String({ description: 'The ID of the policy object' })),
                name: Type.Optional(Type.String({ description: 'The name of the policy object' })),
              }),
              {
                description:
                  "The policy objects that belong to this group; traffic from addresses specified by these policy objects will be tagged with this group's SGT value if no other tagging scheme is being used (each requires one unique attribute)",
              },
            ),
          ),
        },
        {
          examples: [
            {
              name: 'Employee Group',
              sgt: 1000,
              description: 'Group of XYZ Corp Employees',
              policyObjects: [{ id: '2345', name: 'Example Policy Object' }],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/adaptivePolicy/groups/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/overview',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/policies',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/policies',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          sourceGroup: Type.Object(
            {
              id: Type.Optional(
                Type.String({ description: 'The ID of the source adaptive policy group' }),
              ),
              name: Type.Optional(
                Type.String({ description: 'The name of the source adaptive policy group' }),
              ),
              sgt: Type.Optional(
                Type.Integer({ description: 'The SGT of the source adaptive policy group' }),
              ),
            },
            { description: 'The source adaptive policy group (requires one unique attribute)' },
          ),
          destinationGroup: Type.Object(
            {
              id: Type.Optional(
                Type.String({ description: 'The ID of the destination adaptive policy group' }),
              ),
              name: Type.Optional(
                Type.String({ description: 'The name of the destination adaptive policy group' }),
              ),
              sgt: Type.Optional(
                Type.Integer({ description: 'The SGT of the destination adaptive policy group' }),
              ),
            },
            {
              description: 'The destination adaptive policy group (requires one unique attribute)',
            },
          ),
          acls: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.String({ description: 'The ID of the adaptive policy ACL' }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'The name of the adaptive policy ACL' }),
                ),
              }),
              {
                description:
                  'An ordered array of adaptive policy ACLs (each requires one unique attribute) that apply to this policy (default: [])',
              },
            ),
          ),
          lastEntryRule: Type.Optional(
            Type.Union([Type.Literal('allow'), Type.Literal('default'), Type.Literal('deny')], {
              description: 'The rule to apply if there is no matching ACL (default: "default")',
            }),
          ),
        },
        {
          examples: [
            {
              sourceGroup: { id: '222', name: 'IoT Devices', sgt: 50 },
              destinationGroup: { id: '333', name: 'IoT Servers', sgt: 51 },
              acls: [{ id: '444', name: 'Block web' }],
              lastEntryRule: 'allow',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/policies/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/policies/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          sourceGroup: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({ description: 'The ID of the source adaptive policy group' }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'The name of the source adaptive policy group' }),
                ),
                sgt: Type.Optional(
                  Type.Integer({ description: 'The SGT of the source adaptive policy group' }),
                ),
              },
              { description: 'The source adaptive policy group (requires one unique attribute)' },
            ),
          ),
          destinationGroup: Type.Optional(
            Type.Object(
              {
                id: Type.Optional(
                  Type.String({ description: 'The ID of the destination adaptive policy group' }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'The name of the destination adaptive policy group' }),
                ),
                sgt: Type.Optional(
                  Type.Integer({ description: 'The SGT of the destination adaptive policy group' }),
                ),
              },
              {
                description:
                  'The destination adaptive policy group (requires one unique attribute)',
              },
            ),
          ),
          acls: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.Optional(
                  Type.String({ description: 'The ID of the adaptive policy ACL' }),
                ),
                name: Type.Optional(
                  Type.String({ description: 'The name of the adaptive policy ACL' }),
                ),
              }),
              {
                description:
                  'An ordered array of adaptive policy ACLs (each requires one unique attribute) that apply to this policy',
              },
            ),
          ),
          lastEntryRule: Type.Optional(
            Type.Union([Type.Literal('allow'), Type.Literal('default'), Type.Literal('deny')], {
              description: 'The rule to apply if there is no matching ACL',
            }),
          ),
        },
        {
          examples: [
            {
              sourceGroup: { id: '222', name: 'IoT Devices', sgt: 50 },
              destinationGroup: { id: '333', name: 'IoT Servers', sgt: 51 },
              acls: [{ id: '444', name: 'Block web' }],
              lastEntryRule: 'allow',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/adaptivePolicy/policies/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/settings',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/settings',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          enabledNetworks: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of network IDs with adaptive policy enabled',
            }),
          ),
        },
        {
          examples: [{ enabledNetworks: ['L_11111111', 'L_22222222', 'N_33333333', 'L_44444444'] }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/admins',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('query', Type.Object({ networkIds: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/admins',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          email: Type.String({
            description:
              'The email of the dashboard administrator. This attribute can not be updated.',
          }),
          name: Type.String({ description: 'The name of the dashboard administrator' }),
          orgAccess: Type.Union(
            [
              Type.Literal('enterprise'),
              Type.Literal('full'),
              Type.Literal('none'),
              Type.Literal('read-only'),
            ],
            {
              description:
                "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
            },
          ),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                tag: Type.String({ description: 'The name of the tag' }),
                access: Type.Union(
                  [
                    Type.Literal('full'),
                    Type.Literal('guest-ambassador'),
                    Type.Literal('monitor-only'),
                    Type.Literal('read-only'),
                  ],
                  {
                    description:
                      "The privilege of the dashboard administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only'",
                  },
                ),
              }),
              {
                description: 'The list of tags that the dashboard administrator has privileges on',
              },
            ),
          ),
          networks: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.String({ description: 'The network ID' }),
                access: Type.String({
                  description:
                    "The privilege of the dashboard administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'switchport' or 'switch-port-manager'",
                }),
                packetCaptureAllowed: Type.Optional(
                  Type.Boolean({
                    description:
                      'True if admin has access to the packet capture utility. Only allowed if switch-port-manager or switchport is the access value',
                  }),
                ),
                switchPortTags: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Switch port tags the admin will have access to. Only allowed if switch-port-manager or switchport is the access value',
                  }),
                ),
              }),
              {
                description:
                  'The list of networks that the dashboard administrator has privileges on',
              },
            ),
          ),
          authenticationMethod: Type.Optional(
            Type.Literal('Email', {
              description:
                "No longer used as of Cisco SecureX end-of-life. Can be one of 'Email'. The default is Email authentication.",
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/admins/:adminId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), adminId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: 'The name of the dashboard administrator' }),
          ),
          orgAccess: Type.Optional(
            Type.Union(
              [
                Type.Literal('enterprise'),
                Type.Literal('full'),
                Type.Literal('none'),
                Type.Literal('read-only'),
              ],
              {
                description:
                  "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
              },
            ),
          ),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                tag: Type.String({ description: 'The name of the tag' }),
                access: Type.Union(
                  [
                    Type.Literal('full'),
                    Type.Literal('guest-ambassador'),
                    Type.Literal('monitor-only'),
                    Type.Literal('read-only'),
                  ],
                  {
                    description:
                      "The privilege of the dashboard administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only'",
                  },
                ),
              }),
              {
                description: 'The list of tags that the dashboard administrator has privileges on',
              },
            ),
          ),
          networks: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.String({ description: 'The network ID' }),
                access: Type.String({
                  description:
                    "The privilege of the dashboard administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'switchport' or 'switch-port-manager'",
                }),
                packetCaptureAllowed: Type.Optional(
                  Type.Boolean({
                    description:
                      'True if admin has access to the packet capture utility. Only allowed if switch-port-manager or switchport is the access value',
                  }),
                ),
                switchPortTags: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Switch port tags the admin will have access to. Only allowed if switch-port-manager or switchport is the access value',
                  }),
                ),
              }),
              {
                description:
                  'The list of networks that the dashboard administrator has privileges on',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/admins/:adminId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), adminId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/alerts/profiles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/alerts/profiles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          type: Type.Union(
            [
              Type.Literal('appOutage'),
              Type.Literal('voipJitter'),
              Type.Literal('voipMos'),
              Type.Literal('voipPacketLoss'),
              Type.Literal('wanLatency'),
              Type.Literal('wanPacketLoss'),
              Type.Literal('wanStatus'),
              Type.Literal('wanUtilization'),
            ],
            { description: 'The alert type' },
          ),
          alertCondition: Type.Object(
            {
              duration: Type.Optional(
                Type.Integer({
                  description:
                    'The total duration in seconds that the threshold should be crossed before alerting',
                }),
              ),
              window: Type.Optional(
                Type.Integer({
                  description: 'The look back period in seconds for sensing the alert',
                }),
              ),
              bit_rate_bps: Type.Optional(
                Type.Integer({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for WAN Utilization alerts.',
                }),
              ),
              loss_ratio: Type.Optional(
                Type.Number({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for Packet Loss alerts.',
                }),
              ),
              latency_ms: Type.Optional(
                Type.Integer({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for WAN Latency alerts.',
                }),
              ),
              jitter_ms: Type.Optional(
                Type.Integer({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for VoIP Jitter alerts.',
                }),
              ),
              mos: Type.Optional(
                Type.Number({
                  description:
                    'The threshold the metric must drop below to be valid for alerting. Used only for VoIP MOS alerts.',
                }),
              ),
              interface: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('cellular'),
                    Type.Literal('wan1'),
                    Type.Literal('wan2'),
                    Type.Literal('wan3'),
                    Type.Literal('wan4'),
                  ],
                  {
                    description:
                      'The uplink observed for the alert.  interface must be one of the following: wan1, wan2, wan3, cellular, wan4',
                  },
                ),
              ),
            },
            { description: 'The conditions that determine if the alert triggers' },
          ),
          recipients: Type.Object(
            {
              emails: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'A list of emails that will receive information about the alert',
                }),
              ),
              httpServerIds: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'A list base64 encoded urls of webhook endpoints that will receive information about the alert',
                }),
              ),
            },
            { description: 'List of recipients that will recieve the alert.' },
          ),
          networkTags: Type.Array(Type.String(), {
            description: 'Networks with these tags will be monitored for the alert',
          }),
          description: Type.Optional(
            Type.String({ description: 'User supplied description of the alert' }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/alerts/profiles/:alertConfigId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), alertConfigId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          enabled: Type.Optional(Type.Boolean({ description: 'Is the alert config enabled' })),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('appOutage'),
                Type.Literal('voipJitter'),
                Type.Literal('voipMos'),
                Type.Literal('voipPacketLoss'),
                Type.Literal('wanLatency'),
                Type.Literal('wanPacketLoss'),
                Type.Literal('wanStatus'),
                Type.Literal('wanUtilization'),
              ],
              { description: 'The alert type' },
            ),
          ),
          alertCondition: Type.Optional(
            Type.Object(
              {
                duration: Type.Optional(
                  Type.Integer({
                    description:
                      'The total duration in seconds that the threshold should be crossed before alerting',
                  }),
                ),
                window: Type.Optional(
                  Type.Integer({
                    description: 'The look back period in seconds for sensing the alert',
                  }),
                ),
                bit_rate_bps: Type.Optional(
                  Type.Integer({
                    description:
                      'The threshold the metric must cross to be valid for alerting. Used only for WAN Utilization alerts.',
                  }),
                ),
                loss_ratio: Type.Optional(
                  Type.Number({
                    description:
                      'The threshold the metric must cross to be valid for alerting. Used only for Packet Loss alerts.',
                  }),
                ),
                latency_ms: Type.Optional(
                  Type.Integer({
                    description:
                      'The threshold the metric must cross to be valid for alerting. Used only for WAN Latency alerts.',
                  }),
                ),
                jitter_ms: Type.Optional(
                  Type.Integer({
                    description:
                      'The threshold the metric must cross to be valid for alerting. Used only for VoIP Jitter alerts.',
                  }),
                ),
                mos: Type.Optional(
                  Type.Number({
                    description:
                      'The threshold the metric must drop below to be valid for alerting. Used only for VoIP MOS alerts.',
                  }),
                ),
                interface: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('cellular'),
                      Type.Literal('wan1'),
                      Type.Literal('wan2'),
                      Type.Literal('wan3'),
                      Type.Literal('wan4'),
                    ],
                    {
                      description:
                        'The uplink observed for the alert.  interface must be one of the following: wan1, wan2, wan3, cellular, wan4',
                    },
                  ),
                ),
              },
              { description: 'The conditions that determine if the alert triggers' },
            ),
          ),
          recipients: Type.Optional(
            Type.Object(
              {
                emails: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'A list of emails that will receive information about the alert',
                  }),
                ),
                httpServerIds: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'A list base64 encoded urls of webhook endpoints that will receive information about the alert',
                  }),
                ),
              },
              { description: 'List of recipients that will recieve the alert.' },
            ),
          ),
          networkTags: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Networks with these tags will be monitored for the alert',
            }),
          ),
          description: Type.Optional(
            Type.String({ description: 'User supplied description of the alert' }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/alerts/profiles/:alertConfigId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), alertConfigId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')]),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('active'),
            Type.Literal('error'),
            Type.Literal('pending'),
            Type.Literal('success'),
          ]),
        ),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 2592000,
              () => 'must be <= 2592000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines/jobs',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        pipelineIds: Type.Optional(Type.Array(Type.String())),
        status: Type.Optional(
          Type.Union([
            Type.Literal('complete'),
            Type.Literal('deferred'),
            Type.Literal('failed'),
            Type.Literal('new'),
            Type.Literal('ready'),
            Type.Literal('running'),
            Type.Literal('scheduled'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines/jobs/overviews/byPipeline',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('query', Type.Object({ pipelineIds: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        adminId: Type.Optional(Type.String()),
        path: Type.Optional(Type.String()),
        method: Type.Optional(
          Type.Union([
            Type.Literal('DELETE'),
            Type.Literal('GET'),
            Type.Literal('POST'),
            Type.Literal('PUT'),
          ]),
        ),
        responseCode: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sourceIp: Type.Optional(Type.String()),
        userAgent: Type.Optional(Type.String()),
        version: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        operationIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview/responseCodes/byInterval',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        interval: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        version: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        operationIds: Type.Optional(Type.Array(Type.String())),
        sourceIps: Type.Optional(Type.Array(Type.String())),
        adminIds: Type.Optional(Type.Array(Type.String())),
        userAgent: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/l3',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/ports/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        interfaces: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ description: 'The interface name of the port' })),
              slot: Type.Optional(
                Type.Union([
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  Type.Null(),
                ]),
              ),
              subslot: Type.Optional(
                Type.Union([
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  Type.Null(),
                ]),
              ),
              number: Type.Optional(
                Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
              ),
            }),
          ),
        ),
        numbers: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/ports/profiles/assignments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/ports/transceivers/readings/history/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2592000,
              () => 'must be <= 2592000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        interval: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        portIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/redundancy/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/profiles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('query', Type.Object({ profileIds: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.String({ description: 'Name of profile' }) },
        { examples: [{ name: 'Default profile' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        profileIds: Type.Optional(Type.Array(Type.String())),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments/bulkCreate',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Object({
              network: Type.Optional(
                Type.Object(
                  { id: Type.Optional(Type.String({ description: 'ID of the network' })) },
                  { description: 'The network attached to the profile' },
                ),
              ),
              profile: Type.Optional(
                Type.Object(
                  { id: Type.Optional(Type.String({ description: 'ID of the profile' })) },
                  { description: 'The profile the network is attached to' },
                ),
              ),
            }),
            { description: 'List containing the network ID and Profile ID' },
          ),
        },
        { examples: [{ items: [{ network: { id: 'N_123456' }, profile: { id: '1234' } }] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments/bulkDelete',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Object({
              assignmentId: Type.Optional(Type.String({ description: 'ID of the assignment' })),
            }),
            { description: 'List containing the assignment ID' },
          ),
        },
        { examples: [{ items: [{ assignmentId: '123456' }] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/local/profiles/:profileId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), profileId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.String({ description: 'Name of profile' }) },
        { examples: [{ name: 'Default profile' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/local/profiles/:profileId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), profileId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/records',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('query', Type.Object({ profileIds: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/records',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          hostname: Type.String({ description: 'Hostname for the DNS record' }),
          address: Type.String({ description: 'IP for the DNS record' }),
          profile: Type.Object(
            { id: Type.String({ description: 'Profile ID' }) },
            { description: 'The profile the DNS record is associated with' },
          ),
        },
        { examples: [{ hostname: 'www.test.com', address: '10.1.1.0', profile: { id: '1' } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/local/records/:recordId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), recordId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          hostname: Type.Optional(Type.String({ description: 'Hostname for the DNS record' })),
          address: Type.Optional(Type.String({ description: 'IP for the DNS record' })),
          profile: Type.Optional(
            Type.Object(
              { id: Type.Optional(Type.String({ description: 'Profile ID' })) },
              { description: 'The profile the DNS record is associated with' },
            ),
          ),
        },
        { examples: [{ hostname: 'www.test.com', address: '10.1.1.0', profile: { id: '1' } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/local/records/:recordId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), recordId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/split/profiles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('query', Type.Object({ profileIds: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'Name of profile' }),
          hostnames: Type.Array(Type.String(), {
            description:
              'The hostname patterns to match for redirection. For more information on Split DNS hostname pattern formatting, please consult the Split DNS KB.',
          }),
          nameservers: Type.Object(
            {
              addresses: Type.Array(Type.String(), {
                description:
                  'The nameserver address(es) to use for redirection. A maximum of one address is supported.',
              }),
            },
            { description: 'Contains the nameserver information for redirection.' },
          ),
        },
        {
          examples: [
            {
              name: 'Default profile',
              hostnames: ['*.test1.com', '*.test2.com'],
              nameservers: { addresses: ['12.1.10.1'] },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        profileIds: Type.Optional(Type.Array(Type.String())),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments/bulkCreate',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Object({
              network: Type.Optional(
                Type.Object(
                  { id: Type.Optional(Type.String({ description: 'ID of the network' })) },
                  { description: 'The network attached to the profile' },
                ),
              ),
              profile: Type.Optional(
                Type.Object(
                  { id: Type.Optional(Type.String({ description: 'ID of the profile' })) },
                  { description: 'The profile the network is attached to' },
                ),
              ),
            }),
            { description: 'List containing the network ID and Profile ID' },
          ),
        },
        { examples: [{ items: [{ network: { id: 'N_123456' }, profile: { id: '1234' } }] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments/bulkDelete',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Object({
              assignmentId: Type.Optional(Type.String({ description: 'ID of the assignment' })),
            }),
            { description: 'List containing the assignment ID' },
          ),
        },
        { examples: [{ items: [{ assignmentId: '123456' }] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/split/profiles/:profileId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), profileId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'Name of profile' })),
          hostnames: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'The hostname patterns to match for redirection. For more information on Split DNS hostname pattern formatting, please consult the Split DNS KB.',
            }),
          ),
          nameservers: Type.Optional(
            Type.Object(
              {
                addresses: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'The nameserver address(es) to use for redirection. A maximum of one address is supported.',
                  }),
                ),
              },
              { description: 'Contains the nameserver information for redirection.' },
            ),
          ),
        },
        {
          examples: [
            {
              name: 'Default profile',
              hostnames: ['*.test1.com', '*.test2.com'],
              nameservers: { addresses: ['12.1.10.1'] },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/split/profiles/:profileId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), profileId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/firewall/multicastForwarding/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/interfaces/packets/overviews/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 1209600,
              () => 'must be <= 1209600',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/routing/vrfs/settings',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/routing/vrfs/settings',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          enabled: Type.Boolean({
            description: 'Boolean indicating whether VRFs are enabled for the organization.',
          }),
        },
        { examples: [{ enabled: false }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/events',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 31536000,
              () => 'must be <= 31536000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/httpsInspection/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/httpsi',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/httpsi/certificates',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          contents: Type.String({
            description:
              'The private key and certificate used to inspect HTTPS traffic. The certificate must be in .pem format.',
          }),
          serials: Type.Array(Type.String(), {
            description:
              'Serial numbers of the security appliances that will receive the new HTTPS certificate for HTTPS Inspection',
          }),
        },
        {
          examples: [
            {
              contents:
                '---BEGIN PRIVATE KEY---\nhello world\n---END PRIVATE KEY---\n---BEGIN CERTIFICATE---\nhello world\n---END CERTIFICATE---\n',
              serials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          allowedRules: Type.Array(
            Type.Object({
              ruleId: Type.String({
                description:
                  'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
              }),
              message: Type.Optional(
                Type.Union([
                  Type.String({
                    description:
                      'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
                  }),
                  Type.Null(),
                ]),
              ),
            }),
            { description: 'Sets a list of specific SNORT signatures to allow' },
          ),
        },
        {
          examples: [
            {
              allowedRules: [
                { ruleId: 'meraki:intrusion/snort/GID/01/SID/688', message: 'SQL sa login failed' },
              ],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/policies',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        mode: Type.Optional(Type.Union([Type.Literal('base'), Type.Literal('intrusion')])),
        policyIds: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          policy: Type.Optional(
            Type.Object(
              {
                name: Type.String({ description: 'Display name for the policy' }),
                description: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'Description of the policy' }),
                    Type.Null(),
                  ]),
                ),
                basePolicy: Type.Object(
                  {
                    id: Type.String({
                      description: 'Identifier of the base policy the intrusion rules extend',
                    }),
                  },
                  { description: 'Base policy metadata' },
                ),
              },
              { description: 'Attributes for the intrusion policy' },
            ),
          ),
        },
        {
          examples: [
            {
              policy: {
                name: 'Custom Strict',
                description: 'Custom strict policy',
                basePolicy: { id: 'eb508df4-58a2-59c3-a610-500d9a9e4423' },
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/policies/overviews',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        policyIds: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), policyId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          policy: Type.Object(
            {
              name: Type.Optional(Type.String({ description: 'Display name for the policy' })),
              description: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Description of the policy' }),
                  Type.Null(),
                ]),
              ),
              basePolicy: Type.Optional(
                Type.Union([
                  Type.Object(
                    {
                      id: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'Identifier for the base policy the intrusion rules extend.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { description: 'Base policy metadata' },
                  ),
                  Type.Null(),
                ]),
              ),
            },
            { description: 'Attributes for the intrusion policy' },
          ),
        },
        {
          examples: [
            {
              policy: {
                name: 'Updated Strict',
                description: 'Updated description',
                basePolicy: { id: 'eb508df4-58a2-59c3-a610-500d9a9e4423' },
              },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), policyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/overrides/declare',
    tbValidator('param', Type.Object({ organizationId: Type.String(), policyId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          mode: Type.Optional(
            Type.Union([Type.Literal('complete'), Type.Literal('partial')], {
              description:
                'Controls how the configuration payload in the request body is applied to the resource. This parameter dictates the declarative mode:\n\n* **`complete`**: The request body represents the entire desired configuration for this resource. Any existing configurations that are not included in the payload will be removed.\n* **`partial` (default)**: The request body contains only the configurations to be created or modified. Existing configurations that are not specified in the payload will be preserved.\n',
            }),
          ),
          recursive: Type.Optional(
            Type.Boolean({
              description:
                'Controls how the configuration payload in the request body applies to the rule group hierarchy. When true, the API applies each declared override to the rule group itself and its descendants unless the payload explicitly sets a descendant override. When false (default), the API applies overrides only to the rule groups listed in the payload.\n',
            }),
          ),
          items: Type.Array(
            Type.Object({
              group: Type.Object(
                { id: Type.String({ description: 'Identifier of the rule group' }) },
                { description: 'Rule group reference' },
              ),
              security: Type.Object(
                { level: Type.Integer({ description: 'Security level override' }) },
                { description: 'Security metadata' },
              ),
            }),
            { description: 'Desired overrides state' },
          ),
        },
        {
          examples: [
            {
              mode: 'partial',
              recursive: false,
              items: [
                { group: { id: '9c7645bf-1b92-43d9-b4bb-8b4d5af731e1' }, security: { level: 3 } },
              ],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/:ruleGroupId/override',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String(),
        policyId: Type.String(),
        ruleGroupId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          override: Type.Object(
            {
              security: Type.Object(
                { level: Type.Integer({ description: 'Security level override' }) },
                { description: 'Security metadata' },
              ),
            },
            { description: 'Attributes for the override for a rule group in a intrusion policy' },
          ),
        },
        { examples: [{ override: { security: { level: 3 } } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/:ruleGroupId/override',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String(),
        policyId: Type.String(),
        ruleGroupId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          override: Type.Object(
            {
              security: Type.Object(
                { level: Type.Integer({ description: 'Security level override' }) },
                { description: 'Security metadata' },
              ),
            },
            { description: 'Attributes for the override for a rule group in a intrusion policy' },
          ),
        },
        { examples: [{ override: { security: { level: 3 } } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/overrides/declare',
    tbValidator('param', Type.Object({ organizationId: Type.String(), policyId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          mode: Type.Optional(
            Type.Union([Type.Literal('complete'), Type.Literal('partial')], {
              description:
                "Controls how the configuration payload in the request body is applied to the resource. This parameter dictates the declarative mode:\n\n* **`complete`**: The request body represents the entire desired configuration for this resource. Any existing configurations that are not included in the payload will be removed. This effectively performs a full replacement or overwrite of the resource's configuration.\n* **`partial` (default)**: The request body contains only the configurations to be created or modified. Existing configurations that are not specified in the payload will be preserved. This performs a merge or partial update, applying only the changes specified.\n",
            }),
          ),
          items: Type.Array(
            Type.Object({
              rule: Type.Object(
                { id: Type.String({ description: 'Identifier of the IPS rule' }) },
                { description: 'IPS rule reference' },
              ),
              action: Type.Union(
                [
                  Type.Literal('alert'),
                  Type.Literal('block'),
                  Type.Literal('disable'),
                  Type.Literal('drop'),
                  Type.Literal('log'),
                  Type.Literal('pass'),
                  Type.Literal('reset'),
                ],
                { description: 'Override action' },
              ),
            }),
            { description: 'Desired overrides state' },
          ),
        },
        {
          examples: [
            { mode: 'partial', items: [{ rule: { id: 'ntd-ips-rule-123' }, action: 'disable' }] },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/:ruleId/override',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String(),
        policyId: Type.String(),
        ruleId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          override: Type.Object(
            {
              action: Type.Union(
                [
                  Type.Literal('alert'),
                  Type.Literal('block'),
                  Type.Literal('disable'),
                  Type.Literal('drop'),
                  Type.Literal('log'),
                  Type.Literal('pass'),
                  Type.Literal('reset'),
                ],
                { description: 'Override action' },
              ),
            },
            { description: 'Override attributes' },
          ),
        },
        { examples: [{ override: { action: 'disable' } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/:ruleId/override',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String(),
        policyId: Type.String(),
        ruleId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          override: Type.Object(
            {
              action: Type.Union(
                [
                  Type.Literal('alert'),
                  Type.Literal('block'),
                  Type.Literal('disable'),
                  Type.Literal('drop'),
                  Type.Literal('log'),
                  Type.Literal('pass'),
                  Type.Literal('reset'),
                ],
                { description: 'Override action for the rule' },
              ),
            },
            { description: 'Rule override to create' },
          ),
        },
        { examples: [{ override: { action: 'disable' } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        policyIds: Type.Optional(Type.Array(Type.String())),
        parentRuleGroupIds: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overrides',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        policyIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overrides/:overrideId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), overrideId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overviews',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        policyIds: Type.Optional(Type.Array(Type.String())),
        parentRuleGroupIds: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/rules',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        policyIds: Type.Optional(Type.Array(Type.String())),
        parentRuleGroupIds: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/rules/overrides',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        policyIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/rules/overrides/:overrideId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), overrideId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/trafficShaping/vpnExclusions/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplink/statuses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        iccids: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/nat/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        interfaces: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/statuses/overview',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('query', Type.Object({ networkIds: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/usage/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 1209600,
              () => 'must be <= 1209600',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/siteToSite/ipsec/peers/slas',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/siteToSite/ipsec/peers/slas',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(Type.String({ description: 'SLA policy name' })),
                uri: Type.Optional(Type.String({ description: 'Endpoint for testing SLA' })),
              }),
              { description: 'List of IPsec SLA policies' },
            ),
          ),
        },
        { examples: [{ items: [{ name: 'sla policy', uri: 'http://checkthisendpoint.com' }] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/stats',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/statuses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/thirdPartyVPNPeers',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/thirdPartyVPNPeers',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          peers: Type.Array(
            Type.Object({
              peerId: Type.Optional(Type.String({ description: 'The ID of the IPsec peer' })),
              name: Type.String({ description: 'The name of the VPN peer' }),
              publicIp: Type.Optional(
                Type.String({ description: '[optional] The public IP of the VPN peer' }),
              ),
              publicHostname: Type.Optional(
                Type.String({ description: '[optional] The public hostname of the VPN peer' }),
              ),
              privateSubnets: Type.Array(Type.String(), {
                description: 'The list of the private subnets of the VPN peer',
              }),
              localId: Type.Optional(
                Type.String({
                  description:
                    '[optional] The local ID is used to identify the MX to the peer. This will apply to all MXs this peer applies to.',
                }),
              ),
              remoteId: Type.Optional(
                Type.String({
                  description:
                    '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
                }),
              ),
              ipsecPolicies: Type.Optional(
                Type.Object(
                  {
                    ikeCipherAlgo: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('aes128'),
                          Type.Literal('aes192'),
                          Type.Literal('aes256'),
                          Type.Literal('des'),
                          Type.Literal('tripledes'),
                        ]),
                        {
                          description:
                            "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                        },
                      ),
                    ),
                    ikeAuthAlgo: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('md5'),
                          Type.Literal('sha1'),
                          Type.Literal('sha256'),
                        ]),
                        {
                          description:
                            "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                        },
                      ),
                    ),
                    ikePrfAlgo: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('default'),
                          Type.Literal('prfmd5'),
                          Type.Literal('prfsha1'),
                          Type.Literal('prfsha256'),
                        ]),
                        {
                          description:
                            "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                        },
                      ),
                    ),
                    ikeDiffieHellmanGroup: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                      }),
                    ),
                    ikeLifetime: Type.Optional(
                      Type.Integer({ description: 'The lifetime of the Phase 1 SA in seconds.' }),
                    ),
                    childCipherAlgo: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('aes128'),
                          Type.Literal('aes192'),
                          Type.Literal('aes256'),
                          Type.Literal('des'),
                          Type.Literal('null'),
                          Type.Literal('tripledes'),
                        ]),
                        {
                          description:
                            "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                        },
                      ),
                    ),
                    childAuthAlgo: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('md5'),
                          Type.Literal('sha1'),
                          Type.Literal('sha256'),
                        ]),
                        {
                          description:
                            "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                        },
                      ),
                    ),
                    childPfsGroup: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                      }),
                    ),
                    childLifetime: Type.Optional(
                      Type.Integer({ description: 'The lifetime of the Phase 2 SA in seconds.' }),
                    ),
                  },
                  {
                    description:
                      'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
                  },
                ),
              ),
              ipsecPoliciesPreset: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('aws (insecure)'),
                    Type.Literal('aws_v2'),
                    Type.Literal('azure (insecure)'),
                    Type.Literal('azure_v2'),
                    Type.Literal('default (insecure)'),
                    Type.Literal('secure'),
                    Type.Literal('umbrella (deprecated)'),
                    Type.Literal('umbrella (insecure)'),
                    Type.Literal('umbrella_v2'),
                    Type.Literal('zscaler (insecure)'),
                    Type.Literal('zscaler_v2'),
                  ],
                  {
                    description:
                      "One of the following available presets: 'default (insecure)', 'secure', 'aws (insecure)', 'aws_v2', 'azure (insecure)', 'azure_v2', 'umbrella (insecure)', 'umbrella_v2', 'umbrella (deprecated)', 'zscaler (insecure)', 'zscaler_v2'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
                  },
                ),
              ),
              slaPolicy: Type.Optional(
                Type.Object(
                  { id: Type.Optional(Type.String({ description: 'The ID of the SLA policy' })) },
                  {
                    description:
                      '[optional] Information about the SLA policy to be applied to the peer',
                  },
                ),
              ),
              secret: Type.String({ description: 'The shared secret with the VPN peer' }),
              ikeVersion: Type.Optional(
                Type.Union([Type.Literal('1'), Type.Literal('2')], {
                  description:
                    "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
                  default: '1',
                }),
              ),
              networkTags: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
                }),
              ),
              network: Type.Optional(
                Type.Object(
                  {
                    ids: Type.Optional(
                      Type.Array(Type.String(), {
                        description: '[optional] A list of network IDs.',
                      }),
                    ),
                  },
                  {
                    description:
                      '[optional] A list of network Names and IDs that will connect with this peer. Supported only for MX 19.1 and above.',
                  },
                ),
              ),
              isRouteBased: Type.Optional(
                Type.Boolean({
                  description:
                    '[optional] If true, the VPN peer is route-based. If not included, the default is false. Supported only for MX 19.1 and above.',
                }),
              ),
              ebgpNeighbor: Type.Optional(
                Type.Object(
                  {
                    neighborIp: Type.Optional(
                      Type.String({ description: 'IPv4/IPv6 address of the neighbor' }),
                    ),
                    ipVersion: Type.Optional(
                      Type.Union([Type.Literal(4), Type.Literal(6)], {
                        description: 'The IP version of the neighbor',
                      }),
                    ),
                    remoteAsNumber: Type.Optional(
                      Type.Integer({
                        description:
                          'Remote ASN of the neighbor. The remote ASN must be an integer between 1 and 4294967295.',
                      }),
                    ),
                    ebgpHoldTimer: Type.Optional(
                      Type.Integer({
                        description:
                          'The eBGP hold timer in seconds for each neighbor. The eBGP hold timer must be an integer between 12 and 240.',
                      }),
                    ),
                    ebgpMultihop: Type.Optional(
                      Type.Integer({
                        description:
                          'Configure this if the neighbor is not adjacent. The eBGP multi-hop must be an integer between 1 and 255.',
                      }),
                    ),
                    sourceIp: Type.Optional(
                      Type.String({ description: 'Source IP of eBGP neighbor' }),
                    ),
                    vrf: Type.Optional(
                      Type.Object(
                        {
                          id: Type.String({
                            description:
                              'VRF ID for the Catalyst BGP neighbor. Use 0 for the default VRF.',
                          }),
                          name: Type.Optional(
                            Type.String({ description: 'VRF name for the Catalyst BGP neighbor.' }),
                          ),
                        },
                        {
                          description:
                            'The VRF associated with the BGP neighbor. Required for Catalyst BGP peers, including an explicit default VRF (id 0); optional for existing MX peers, which use the default VRF when omitted.',
                        },
                      ),
                    ),
                    pathPrepend: Type.Optional(
                      Type.Array(Type.Integer(), {
                        description:
                          'Prepends the AS_PATH BGP Attribute associated with routes received from the remote peer. Configurable value of ASNs to prepend. Length of the array may not exceed 10, and each ASN in the array must be an integer between 1 and 4294967295. AS_PATH is 4th in the decision tree when identical routes from multiple peers exist.',
                      }),
                    ),
                    multiExitDiscriminator: Type.Optional(
                      Type.Integer({
                        description:
                          'Configures the local metric associated with routes received from the remote peer. Routes from peers with lower metrics are will be preferred. Must be an integer between 0 and 4294967295. MED is 6th in the decision tree when identical routes from multiple peers exist.',
                      }),
                    ),
                    weight: Type.Optional(
                      Type.Integer({
                        description:
                          'Configures the local metric associated with routes received from the remote peer. Routes from peers with lower metrics are will be preferred. Must be an integer between 0 and 4294967295. MED is 6th in the decision tree when identical routes from multiple peers exist.',
                      }),
                    ),
                  },
                  {
                    description:
                      '[optional] The BGP neighbor configuration for the VPN peer. Supported only for MX 19.1 and above.',
                  },
                ),
              ),
              ecmpUplinkConfigs: Type.Optional(
                Type.Array(
                  Type.Object({
                    id: Type.Optional(
                      Type.String({ description: 'ID of the ECMP uplink configuration' }),
                    ),
                    wan: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('WAN 1'),
                          Type.Literal('WAN 2'),
                          Type.Literal('WAN 3'),
                          Type.Literal('WAN 4'),
                        ],
                        { description: 'The WAN uplink associated with this ECMP configuration.' },
                      ),
                    ),
                    privateSubnets: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'The list of the private subnets of the VPN peer',
                      }),
                    ),
                    ebgpNeighbor: Type.Optional(
                      Type.Object(
                        {
                          neighborIp: Type.Optional(
                            Type.String({ description: 'IPv4/IPv6 address of the neighbor' }),
                          ),
                          sourceIp: Type.Optional(
                            Type.String({ description: 'Source IP of eBGP neighbor' }),
                          ),
                        },
                        {
                          description:
                            '[optional] The BGP neighbor configuration for the VPN peer. Supported only for MX 19.1 and above.',
                        },
                      ),
                    ),
                  }),
                  {
                    description:
                      '[optional] The ECMP per-uplink BGP-over-IPsec configuration for the VPN peer.',
                  },
                ),
              ),
              priorityInGroup: Type.Optional(
                Type.Integer({
                  description:
                    '[optional] Represents the order of peer inside a group. If you submit a request with the numbers [1, 9, 999], these numbers will be automatically adjusted to a sequential order starting from 1. So, they will be changed to [1, 2, 3] to reflect their positions in the sequence.',
                }),
              ),
              group: Type.Optional(
                Type.Object(
                  {
                    number: Type.Optional(
                      Type.Integer({
                        description:
                          '[optional] Represents the ordering of primary and backup tunnels group. primary and backup tunnels are grouped by this number. If you submit a request with the numbers [1, 9, 999], these numbers will be automatically adjusted to a sequential order starting from 1. So, they will be changed to [1, 2, 3] to reflect their positions in the sequence.',
                      }),
                    ),
                    failover: Type.Optional(
                      Type.Object(
                        {
                          directToInternet: Type.Optional(
                            Type.Boolean({
                              description:
                                '[optional] When both primary and backup tunnels are down, direct traffic to the internet. Traffic will be routed via the WAN',
                            }),
                          ),
                        },
                        {
                          description:
                            '[optional] Contains the failover configuration for the group.',
                        },
                      ),
                    ),
                    activeActiveTunnel: Type.Optional(
                      Type.Boolean({
                        description: '[optional] Both primary and backup tunnels are active.',
                      }),
                    ),
                  },
                  {
                    description:
                      '[optional] Contains the mapping between primary tunnel and backup tunnels.',
                  },
                ),
              ),
            }),
            { description: 'The list of VPN peers' },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/vpnFirewallRules',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/vpnFirewallRules',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rules: Type.Optional(
            Type.Array(
              Type.Object({
                comment: Type.Optional(
                  Type.String({ description: 'Description of the rule (optional)' }),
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
                srcPort: Type.Optional(
                  Type.String({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                srcCidr: Type.String({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
                }),
                destPort: Type.Optional(
                  Type.String({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                destCidr: Type.String({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
                }),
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')]),
        ),
        networkId: Type.Optional(Type.String()),
        severity: Type.Optional(Type.String()),
        types: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('aaa_not_enabled'),
              Type.Literal('acl_ipv4_conflict'),
              Type.Literal('afc_height_empty'),
              Type.Literal('afc_status_bad'),
              Type.Literal('ap_became_repeater'),
              Type.Literal('ap_noauth'),
              Type.Literal('ap_tunnel_down'),
              Type.Literal('arp_failure'),
              Type.Literal('asymmetry'),
              Type.Literal('aurora1_subnet_overlap'),
              Type.Literal('aurora2_consilience'),
              Type.Literal('auto_vpn_failure'),
              Type.Literal('auto_vpn_uplink_decision'),
              Type.Literal('bad_connectivity'),
              Type.Literal('bad_gateway'),
              Type.Literal('bad_ip6conf'),
              Type.Literal('bad_ipconf'),
              Type.Literal('bad_vlanconf'),
              Type.Literal('ccd'),
              Type.Literal('cellular_data_cap'),
              Type.Literal('cellular_failover'),
              Type.Literal('cellular_failover_bandwidth'),
              Type.Literal('cellular_up_down'),
              Type.Literal('certificate_enrollment'),
              Type.Literal('certificate_expiration'),
              Type.Literal('certificate_renewal'),
              Type.Literal('client_wayfinding_clustering_warning'),
              Type.Literal('client_wayfinding_missing_config'),
              Type.Literal('cloud_archive_alert'),
              Type.Literal('collisions_errors'),
              Type.Literal('config_bad_fetch'),
              Type.Literal('config_error'),
              Type.Literal('config_stale'),
              Type.Literal('configuration_change'),
              Type.Literal('console_error_authorization'),
              Type.Literal('console_error_timeout'),
              Type.Literal('copp_drops'),
              Type.Literal('country_mismatch'),
              Type.Literal('crc_errors'),
              Type.Literal('dashboard_config_generation_failure'),
              Type.Literal('detected_country_mismatch'),
              Type.Literal('device_access_issue'),
              Type.Literal('device_config_failure'),
              Type.Literal('device_no_space'),
              Type.Literal('device_ping_status'),
              Type.Literal('dfs_event_pattern'),
              Type.Literal('dhcp_no_leases'),
              Type.Literal('disassociation'),
              Type.Literal('dns_down'),
              Type.Literal('dom_stats_alert'),
              Type.Literal('door_tamper'),
              Type.Literal('eapol_test_failed'),
              Type.Literal('ethernet_negotiation_failure'),
              Type.Literal('eu_regulatory_firmware_mismatch'),
              Type.Literal('fan_down'),
              Type.Literal('fan_tray_failure'),
              Type.Literal('fast_retrain'),
              Type.Literal('firewall'),
              Type.Literal('firmware_version'),
              Type.Literal('frags_errors'),
              Type.Literal('high_cpu_mx'),
              Type.Literal('high_interference'),
              Type.Literal('high_memory_mx'),
              Type.Literal('high_temperature_mx'),
              Type.Literal('http_acl_ipv6_conflict'),
              Type.Literal('https_secure_port_conflict'),
              Type.Literal('https_secure_trustpoint_missing'),
              Type.Literal('https_session_modules_conflict'),
              Type.Literal('image_sensor_failure'),
              Type.Literal('insecure_sm_networks_disabled_enrollment_auth_alert'),
              Type.Literal('insight_web_app'),
              Type.Literal('invalid_config'),
              Type.Literal('iot_orchestrator_grpc_down'),
              Type.Literal('ip_conflict'),
              Type.Literal('isp_issue_local_branch'),
              Type.Literal('jabbers_errors'),
              Type.Literal('known_hardware_problem'),
              Type.Literal('l3_dynamic_routes_overflow'),
              Type.Literal('l3_hosts_overflow'),
              Type.Literal('lacp_configuration'),
              Type.Literal('line_card_insufficient_power_shutdown'),
              Type.Literal('line_vty_conflict'),
              Type.Literal('line_vty_error'),
              Type.Literal('low_flash_storage'),
              Type.Literal('low_power'),
              Type.Literal('mac_flap_alert'),
              Type.Literal('manual_config_fix_required'),
              Type.Literal('manual_country_mismatch'),
              Type.Literal('mars_read_only_ap_unreachable'),
              Type.Literal('mcg_dr_allowed_vlans_mismatch'),
              Type.Literal('meraki_shelluser_conflict'),
              Type.Literal('meraki_tdluser_conflict'),
              Type.Literal('meraki_user_conflict'),
              Type.Literal('mg_safe_mode'),
              Type.Literal('mgmt_uplink_vlan_mismatch'),
              Type.Literal('missing_config_options'),
              Type.Literal('missized_errors'),
              Type.Literal('mmc_issue'),
              Type.Literal('modular_supervisor_node_group_mismatch'),
              Type.Literal('module_down'),
              Type.Literal('monitoring_stack_error'),
              Type.Literal('monitoring_tls_tunnel_connected'),
              Type.Literal('monitoring_unsupported_version'),
              Type.Literal('mps_down'),
              Type.Literal('netconf_abnormal'),
              Type.Literal('netconf_acl_ipv6_conflict'),
              Type.Literal('netconf_error_authentication'),
              Type.Literal('netconf_error_timeout'),
              Type.Literal('no_dna_license'),
              Type.Literal('no_enough_vty_num'),
              Type.Literal('no_telemetry'),
              Type.Literal('node_check'),
              Type.Literal('not_supported_compression_algorithm'),
              Type.Literal('not_supported_hostkey_algorithm'),
              Type.Literal('not_supported_kex_algorithm'),
              Type.Literal('not_supported_mac_algorithm'),
              Type.Literal('not_supported_publickey_algorithm'),
              Type.Literal('not_supported_ssh_algorithm'),
              Type.Literal('ntp_issue'),
              Type.Literal('odd_upstream_gateway'),
              Type.Literal('openroaming_firmware_incompatible'),
              Type.Literal('pcc_apns_check_cert'),
              Type.Literal('pcc_apns_expired'),
              Type.Literal('pcc_apns_expires_soon'),
              Type.Literal('pcc_duplicate_device_identifier'),
              Type.Literal('pcc_duplicate_imei'),
              Type.Literal('pcc_empty_device_identifier'),
              Type.Literal('pcc_empty_imei'),
              Type.Literal('pcc_self_signed_scep_expired'),
              Type.Literal('pcc_self_signed_scep_expires_soon'),
              Type.Literal('pending_config_approval'),
              Type.Literal('poe_denied'),
              Type.Literal('poe_overload'),
              Type.Literal('poe_power_error'),
              Type.Literal('port_channel_mixed_speed_ports'),
              Type.Literal('port_error_disabled'),
              Type.Literal('primary_uplink_status'),
              Type.Literal('probe_cable_unknown'),
              Type.Literal('push_api_device_availability'),
              Type.Literal('radar_detection'),
              Type.Literal('radius_ca_certificate_installation'),
              Type.Literal('reboot_count'),
              Type.Literal('reboot_count_no_xmit_mon'),
              Type.Literal('reboot_count_panic'),
              Type.Literal('reg_dom_mismatch'),
              Type.Literal('rogue_dhcp'),
              Type.Literal('rps_backup'),
              Type.Literal('rps_down'),
              Type.Literal('secure_connect_auth_failure'),
              Type.Literal('secure_connect_auth_in_progress'),
              Type.Literal('secure_connect_auth_timeout'),
              Type.Literal('snmp_community_string_too_long'),
              Type.Literal('speed_downshift'),
              Type.Literal('ssh_error_authentication'),
              Type.Literal('ssh_error_authorization'),
              Type.Literal('ssh_error_timeout'),
              Type.Literal('ssh_port_rotary_conflict'),
              Type.Literal('ssid_radius_server'),
              Type.Literal('stack_cable_auth_failure'),
              Type.Literal('stack_link_flaps'),
              Type.Literal('stack_misconfigured'),
              Type.Literal('stack_not_configured'),
              Type.Literal('stack_platform_mismatch'),
              Type.Literal('stack_port_errors'),
              Type.Literal('stack_power_priority_conflict'),
              Type.Literal('stack_power_supply_count_unbalanced'),
              Type.Literal('stack_power_topology'),
              Type.Literal('stack_version_mismatch'),
              Type.Literal('start_monitoring_provisioning'),
              Type.Literal('sticky_client'),
              Type.Literal('storm_control'),
              Type.Literal('stp_bpdu_conflict'),
              Type.Literal('stp_bpdu_delay'),
              Type.Literal('stp_bpduguard_active'),
              Type.Literal('stp_loopguard_active'),
              Type.Literal('stp_root_status_changed'),
              Type.Literal('stp_rootguard_active'),
              Type.Literal('stp_tcn_errors'),
              Type.Literal('successful_connect_degraded'),
              Type.Literal('switch_critical_temperature'),
              Type.Literal('switch_not_setup_as_stack'),
              Type.Literal('switch_required_vlans_missing'),
              Type.Literal('switch_reserved_vlans'),
              Type.Literal('switchport_allowed_vlans_missing'),
              Type.Literal('telemetry_collector_cert_expiration'),
              Type.Literal('telemetry_streaming_failure'),
              Type.Literal('temperature_cable_disconnect'),
              Type.Literal('thousand_eyes_application_alert'),
              Type.Literal('time_to_connect_degraded'),
              Type.Literal('traffic_shaping_rule_saturation'),
              Type.Literal('ttl_expiration'),
              Type.Literal('udld_err_n_mismatch'),
              Type.Literal('udld_err_tx_rx_loop'),
              Type.Literal('udld_err_unidir'),
              Type.Literal('unknown_config_options'),
              Type.Literal('unreachable'),
              Type.Literal('unseen'),
              Type.Literal('uplink_saturation'),
              Type.Literal('using_mtun_http'),
              Type.Literal('vlan_disconnect'),
              Type.Literal('vlan_mismatch'),
              Type.Literal('vlan_prefix_starvation'),
              Type.Literal('vmx_incompatible_firmware'),
              Type.Literal('voip_jitter'),
              Type.Literal('voip_mos'),
              Type.Literal('voip_packet_loss'),
              Type.Literal('vpn_backhaul'),
              Type.Literal('vpn_outage'),
              Type.Literal('vrrp_failover'),
              Type.Literal('vwlc_unclaimed_standby'),
              Type.Literal('wan_latency'),
              Type.Literal('wan_packet_loss'),
              Type.Literal('wan_status'),
              Type.Literal('wan_usage'),
              Type.Literal('water_cable_disconnect'),
              Type.Literal('water_usb_connect'),
              Type.Literal('wireless_capacity_degraded'),
              Type.Literal('wireless_coverage_degraded'),
              Type.Literal('wlc_add_standby'),
              Type.Literal('wlc_ap_guardrail'),
              Type.Literal('wlc_ap_limit'),
              Type.Literal('wlc_ap_onboard'),
              Type.Literal('wlc_ha_active_recovery'),
              Type.Literal('wlc_ha_fail_over_past_day'),
              Type.Literal('wlc_ha_standby_offline'),
              Type.Literal('wlc_ha_standby_recovery'),
              Type.Literal('wlc_interface_errors'),
              Type.Literal('wlc_unassigned_ap'),
              Type.Literal('wpa3_warning'),
              Type.Literal('wrong_console_credentials'),
              Type.Literal('yang_authz_conflict'),
              Type.Literal('yang_process_abnormal'),
              Type.Literal('z_canary_alert'),
              Type.Literal('z_canary_priority_alert'),
            ]),
          ),
        ),
        tsStart: Type.Optional(Type.String({ format: 'date-time' })),
        tsEnd: Type.Optional(Type.String({ format: 'date-time' })),
        category: Type.Optional(
          Type.Union([
            Type.Literal('configuration'),
            Type.Literal('connectivity'),
            Type.Literal('device_health'),
            Type.Literal('experience_metrics'),
            Type.Literal('insights'),
          ]),
        ),
        sortBy: Type.Optional(
          Type.Union([
            Type.Literal('category'),
            Type.Literal('dismissedAt'),
            Type.Literal('resolvedAt'),
            Type.Literal('severity'),
            Type.Literal('startedAt'),
          ]),
        ),
        serials: Type.Optional(Type.Array(Type.String())),
        deviceTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('Campus Gateway'),
              Type.Literal('Catalyst AP'),
              Type.Literal('Catalyst Controller'),
              Type.Literal('Catalyst Switch'),
              Type.Literal('MCG'),
              Type.Literal('MG'),
              Type.Literal('MR'),
              Type.Literal('MS'),
              Type.Literal('MT'),
              Type.Literal('MV'),
              Type.Literal('MX'),
              Type.Literal('VMX'),
              Type.Literal('WLC'),
              Type.Literal('Z'),
            ]),
          ),
        ),
        deviceTags: Type.Optional(Type.Array(Type.String())),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        dismissed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        resolved: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        suppressAlertsForOfflineNodes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/dismiss',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          alertIds: Type.Array(Type.String(), {
            description:
              'Array of alert IDs in this organization to dismiss. Missing or inaccessible alert IDs return 404.',
          }),
        },
        { examples: [{ alertIds: ['1234', '4567'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkId: Type.Optional(Type.String()),
        severity: Type.Optional(Type.String()),
        types: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('aaa_not_enabled'),
              Type.Literal('acl_ipv4_conflict'),
              Type.Literal('afc_height_empty'),
              Type.Literal('afc_status_bad'),
              Type.Literal('ap_became_repeater'),
              Type.Literal('ap_noauth'),
              Type.Literal('ap_tunnel_down'),
              Type.Literal('arp_failure'),
              Type.Literal('asymmetry'),
              Type.Literal('aurora1_subnet_overlap'),
              Type.Literal('aurora2_consilience'),
              Type.Literal('auto_vpn_failure'),
              Type.Literal('auto_vpn_uplink_decision'),
              Type.Literal('bad_connectivity'),
              Type.Literal('bad_gateway'),
              Type.Literal('bad_ip6conf'),
              Type.Literal('bad_ipconf'),
              Type.Literal('bad_vlanconf'),
              Type.Literal('ccd'),
              Type.Literal('cellular_data_cap'),
              Type.Literal('cellular_failover'),
              Type.Literal('cellular_failover_bandwidth'),
              Type.Literal('cellular_up_down'),
              Type.Literal('certificate_enrollment'),
              Type.Literal('certificate_expiration'),
              Type.Literal('certificate_renewal'),
              Type.Literal('client_wayfinding_clustering_warning'),
              Type.Literal('client_wayfinding_missing_config'),
              Type.Literal('cloud_archive_alert'),
              Type.Literal('collisions_errors'),
              Type.Literal('config_bad_fetch'),
              Type.Literal('config_error'),
              Type.Literal('config_stale'),
              Type.Literal('configuration_change'),
              Type.Literal('console_error_authorization'),
              Type.Literal('console_error_timeout'),
              Type.Literal('copp_drops'),
              Type.Literal('country_mismatch'),
              Type.Literal('crc_errors'),
              Type.Literal('dashboard_config_generation_failure'),
              Type.Literal('detected_country_mismatch'),
              Type.Literal('device_access_issue'),
              Type.Literal('device_config_failure'),
              Type.Literal('device_no_space'),
              Type.Literal('device_ping_status'),
              Type.Literal('dfs_event_pattern'),
              Type.Literal('dhcp_no_leases'),
              Type.Literal('disassociation'),
              Type.Literal('dns_down'),
              Type.Literal('dom_stats_alert'),
              Type.Literal('door_tamper'),
              Type.Literal('eapol_test_failed'),
              Type.Literal('ethernet_negotiation_failure'),
              Type.Literal('eu_regulatory_firmware_mismatch'),
              Type.Literal('fan_down'),
              Type.Literal('fan_tray_failure'),
              Type.Literal('fast_retrain'),
              Type.Literal('firewall'),
              Type.Literal('firmware_version'),
              Type.Literal('frags_errors'),
              Type.Literal('high_cpu_mx'),
              Type.Literal('high_interference'),
              Type.Literal('high_memory_mx'),
              Type.Literal('high_temperature_mx'),
              Type.Literal('http_acl_ipv6_conflict'),
              Type.Literal('https_secure_port_conflict'),
              Type.Literal('https_secure_trustpoint_missing'),
              Type.Literal('https_session_modules_conflict'),
              Type.Literal('image_sensor_failure'),
              Type.Literal('insecure_sm_networks_disabled_enrollment_auth_alert'),
              Type.Literal('insight_web_app'),
              Type.Literal('invalid_config'),
              Type.Literal('iot_orchestrator_grpc_down'),
              Type.Literal('ip_conflict'),
              Type.Literal('isp_issue_local_branch'),
              Type.Literal('jabbers_errors'),
              Type.Literal('known_hardware_problem'),
              Type.Literal('l3_dynamic_routes_overflow'),
              Type.Literal('l3_hosts_overflow'),
              Type.Literal('lacp_configuration'),
              Type.Literal('line_card_insufficient_power_shutdown'),
              Type.Literal('line_vty_conflict'),
              Type.Literal('line_vty_error'),
              Type.Literal('low_flash_storage'),
              Type.Literal('low_power'),
              Type.Literal('mac_flap_alert'),
              Type.Literal('manual_config_fix_required'),
              Type.Literal('manual_country_mismatch'),
              Type.Literal('mars_read_only_ap_unreachable'),
              Type.Literal('mcg_dr_allowed_vlans_mismatch'),
              Type.Literal('meraki_shelluser_conflict'),
              Type.Literal('meraki_tdluser_conflict'),
              Type.Literal('meraki_user_conflict'),
              Type.Literal('mg_safe_mode'),
              Type.Literal('mgmt_uplink_vlan_mismatch'),
              Type.Literal('missing_config_options'),
              Type.Literal('missized_errors'),
              Type.Literal('mmc_issue'),
              Type.Literal('modular_supervisor_node_group_mismatch'),
              Type.Literal('module_down'),
              Type.Literal('monitoring_stack_error'),
              Type.Literal('monitoring_tls_tunnel_connected'),
              Type.Literal('monitoring_unsupported_version'),
              Type.Literal('mps_down'),
              Type.Literal('netconf_abnormal'),
              Type.Literal('netconf_acl_ipv6_conflict'),
              Type.Literal('netconf_error_authentication'),
              Type.Literal('netconf_error_timeout'),
              Type.Literal('no_dna_license'),
              Type.Literal('no_enough_vty_num'),
              Type.Literal('no_telemetry'),
              Type.Literal('node_check'),
              Type.Literal('not_supported_compression_algorithm'),
              Type.Literal('not_supported_hostkey_algorithm'),
              Type.Literal('not_supported_kex_algorithm'),
              Type.Literal('not_supported_mac_algorithm'),
              Type.Literal('not_supported_publickey_algorithm'),
              Type.Literal('not_supported_ssh_algorithm'),
              Type.Literal('ntp_issue'),
              Type.Literal('odd_upstream_gateway'),
              Type.Literal('openroaming_firmware_incompatible'),
              Type.Literal('pcc_apns_check_cert'),
              Type.Literal('pcc_apns_expired'),
              Type.Literal('pcc_apns_expires_soon'),
              Type.Literal('pcc_duplicate_device_identifier'),
              Type.Literal('pcc_duplicate_imei'),
              Type.Literal('pcc_empty_device_identifier'),
              Type.Literal('pcc_empty_imei'),
              Type.Literal('pcc_self_signed_scep_expired'),
              Type.Literal('pcc_self_signed_scep_expires_soon'),
              Type.Literal('pending_config_approval'),
              Type.Literal('poe_denied'),
              Type.Literal('poe_overload'),
              Type.Literal('poe_power_error'),
              Type.Literal('port_channel_mixed_speed_ports'),
              Type.Literal('port_error_disabled'),
              Type.Literal('primary_uplink_status'),
              Type.Literal('probe_cable_unknown'),
              Type.Literal('push_api_device_availability'),
              Type.Literal('radar_detection'),
              Type.Literal('radius_ca_certificate_installation'),
              Type.Literal('reboot_count'),
              Type.Literal('reboot_count_no_xmit_mon'),
              Type.Literal('reboot_count_panic'),
              Type.Literal('reg_dom_mismatch'),
              Type.Literal('rogue_dhcp'),
              Type.Literal('rps_backup'),
              Type.Literal('rps_down'),
              Type.Literal('secure_connect_auth_failure'),
              Type.Literal('secure_connect_auth_in_progress'),
              Type.Literal('secure_connect_auth_timeout'),
              Type.Literal('snmp_community_string_too_long'),
              Type.Literal('speed_downshift'),
              Type.Literal('ssh_error_authentication'),
              Type.Literal('ssh_error_authorization'),
              Type.Literal('ssh_error_timeout'),
              Type.Literal('ssh_port_rotary_conflict'),
              Type.Literal('ssid_radius_server'),
              Type.Literal('stack_cable_auth_failure'),
              Type.Literal('stack_link_flaps'),
              Type.Literal('stack_misconfigured'),
              Type.Literal('stack_not_configured'),
              Type.Literal('stack_platform_mismatch'),
              Type.Literal('stack_port_errors'),
              Type.Literal('stack_power_priority_conflict'),
              Type.Literal('stack_power_supply_count_unbalanced'),
              Type.Literal('stack_power_topology'),
              Type.Literal('stack_version_mismatch'),
              Type.Literal('start_monitoring_provisioning'),
              Type.Literal('sticky_client'),
              Type.Literal('storm_control'),
              Type.Literal('stp_bpdu_conflict'),
              Type.Literal('stp_bpdu_delay'),
              Type.Literal('stp_bpduguard_active'),
              Type.Literal('stp_loopguard_active'),
              Type.Literal('stp_root_status_changed'),
              Type.Literal('stp_rootguard_active'),
              Type.Literal('stp_tcn_errors'),
              Type.Literal('successful_connect_degraded'),
              Type.Literal('switch_critical_temperature'),
              Type.Literal('switch_not_setup_as_stack'),
              Type.Literal('switch_required_vlans_missing'),
              Type.Literal('switch_reserved_vlans'),
              Type.Literal('switchport_allowed_vlans_missing'),
              Type.Literal('telemetry_collector_cert_expiration'),
              Type.Literal('telemetry_streaming_failure'),
              Type.Literal('temperature_cable_disconnect'),
              Type.Literal('thousand_eyes_application_alert'),
              Type.Literal('time_to_connect_degraded'),
              Type.Literal('traffic_shaping_rule_saturation'),
              Type.Literal('ttl_expiration'),
              Type.Literal('udld_err_n_mismatch'),
              Type.Literal('udld_err_tx_rx_loop'),
              Type.Literal('udld_err_unidir'),
              Type.Literal('unknown_config_options'),
              Type.Literal('unreachable'),
              Type.Literal('unseen'),
              Type.Literal('uplink_saturation'),
              Type.Literal('using_mtun_http'),
              Type.Literal('vlan_disconnect'),
              Type.Literal('vlan_mismatch'),
              Type.Literal('vlan_prefix_starvation'),
              Type.Literal('vmx_incompatible_firmware'),
              Type.Literal('voip_jitter'),
              Type.Literal('voip_mos'),
              Type.Literal('voip_packet_loss'),
              Type.Literal('vpn_backhaul'),
              Type.Literal('vpn_outage'),
              Type.Literal('vrrp_failover'),
              Type.Literal('vwlc_unclaimed_standby'),
              Type.Literal('wan_latency'),
              Type.Literal('wan_packet_loss'),
              Type.Literal('wan_status'),
              Type.Literal('wan_usage'),
              Type.Literal('water_cable_disconnect'),
              Type.Literal('water_usb_connect'),
              Type.Literal('wireless_capacity_degraded'),
              Type.Literal('wireless_coverage_degraded'),
              Type.Literal('wlc_add_standby'),
              Type.Literal('wlc_ap_guardrail'),
              Type.Literal('wlc_ap_limit'),
              Type.Literal('wlc_ap_onboard'),
              Type.Literal('wlc_ha_active_recovery'),
              Type.Literal('wlc_ha_fail_over_past_day'),
              Type.Literal('wlc_ha_standby_offline'),
              Type.Literal('wlc_ha_standby_recovery'),
              Type.Literal('wlc_interface_errors'),
              Type.Literal('wlc_unassigned_ap'),
              Type.Literal('wpa3_warning'),
              Type.Literal('wrong_console_credentials'),
              Type.Literal('yang_authz_conflict'),
              Type.Literal('yang_process_abnormal'),
              Type.Literal('z_canary_alert'),
              Type.Literal('z_canary_priority_alert'),
            ]),
          ),
        ),
        tsStart: Type.Optional(Type.String({ format: 'date-time' })),
        tsEnd: Type.Optional(Type.String({ format: 'date-time' })),
        category: Type.Optional(
          Type.Union([
            Type.Literal('configuration'),
            Type.Literal('connectivity'),
            Type.Literal('device_health'),
            Type.Literal('experience_metrics'),
            Type.Literal('insights'),
          ]),
        ),
        serials: Type.Optional(Type.Array(Type.String())),
        deviceTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('Campus Gateway'),
              Type.Literal('Catalyst AP'),
              Type.Literal('Catalyst Controller'),
              Type.Literal('Catalyst Switch'),
              Type.Literal('MCG'),
              Type.Literal('MG'),
              Type.Literal('MR'),
              Type.Literal('MS'),
              Type.Literal('MT'),
              Type.Literal('MV'),
              Type.Literal('MX'),
              Type.Literal('VMX'),
              Type.Literal('WLC'),
              Type.Literal('Z'),
            ]),
          ),
        ),
        deviceTags: Type.Optional(Type.Array(Type.String())),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        dismissed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        resolved: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        suppressAlertsForOfflineNodes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')]),
        ),
        networkId: Type.Optional(Type.String()),
        severity: Type.Optional(Type.String()),
        types: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('aaa_not_enabled'),
              Type.Literal('acl_ipv4_conflict'),
              Type.Literal('afc_height_empty'),
              Type.Literal('afc_status_bad'),
              Type.Literal('ap_became_repeater'),
              Type.Literal('ap_noauth'),
              Type.Literal('ap_tunnel_down'),
              Type.Literal('arp_failure'),
              Type.Literal('asymmetry'),
              Type.Literal('aurora1_subnet_overlap'),
              Type.Literal('aurora2_consilience'),
              Type.Literal('auto_vpn_failure'),
              Type.Literal('auto_vpn_uplink_decision'),
              Type.Literal('bad_connectivity'),
              Type.Literal('bad_gateway'),
              Type.Literal('bad_ip6conf'),
              Type.Literal('bad_ipconf'),
              Type.Literal('bad_vlanconf'),
              Type.Literal('ccd'),
              Type.Literal('cellular_data_cap'),
              Type.Literal('cellular_failover'),
              Type.Literal('cellular_failover_bandwidth'),
              Type.Literal('cellular_up_down'),
              Type.Literal('certificate_enrollment'),
              Type.Literal('certificate_expiration'),
              Type.Literal('certificate_renewal'),
              Type.Literal('client_wayfinding_clustering_warning'),
              Type.Literal('client_wayfinding_missing_config'),
              Type.Literal('cloud_archive_alert'),
              Type.Literal('collisions_errors'),
              Type.Literal('config_bad_fetch'),
              Type.Literal('config_error'),
              Type.Literal('config_stale'),
              Type.Literal('configuration_change'),
              Type.Literal('console_error_authorization'),
              Type.Literal('console_error_timeout'),
              Type.Literal('copp_drops'),
              Type.Literal('country_mismatch'),
              Type.Literal('crc_errors'),
              Type.Literal('dashboard_config_generation_failure'),
              Type.Literal('detected_country_mismatch'),
              Type.Literal('device_access_issue'),
              Type.Literal('device_config_failure'),
              Type.Literal('device_no_space'),
              Type.Literal('device_ping_status'),
              Type.Literal('dfs_event_pattern'),
              Type.Literal('dhcp_no_leases'),
              Type.Literal('disassociation'),
              Type.Literal('dns_down'),
              Type.Literal('dom_stats_alert'),
              Type.Literal('door_tamper'),
              Type.Literal('eapol_test_failed'),
              Type.Literal('ethernet_negotiation_failure'),
              Type.Literal('eu_regulatory_firmware_mismatch'),
              Type.Literal('fan_down'),
              Type.Literal('fan_tray_failure'),
              Type.Literal('fast_retrain'),
              Type.Literal('firewall'),
              Type.Literal('firmware_version'),
              Type.Literal('frags_errors'),
              Type.Literal('high_cpu_mx'),
              Type.Literal('high_interference'),
              Type.Literal('high_memory_mx'),
              Type.Literal('high_temperature_mx'),
              Type.Literal('http_acl_ipv6_conflict'),
              Type.Literal('https_secure_port_conflict'),
              Type.Literal('https_secure_trustpoint_missing'),
              Type.Literal('https_session_modules_conflict'),
              Type.Literal('image_sensor_failure'),
              Type.Literal('insecure_sm_networks_disabled_enrollment_auth_alert'),
              Type.Literal('insight_web_app'),
              Type.Literal('invalid_config'),
              Type.Literal('iot_orchestrator_grpc_down'),
              Type.Literal('ip_conflict'),
              Type.Literal('isp_issue_local_branch'),
              Type.Literal('jabbers_errors'),
              Type.Literal('known_hardware_problem'),
              Type.Literal('l3_dynamic_routes_overflow'),
              Type.Literal('l3_hosts_overflow'),
              Type.Literal('lacp_configuration'),
              Type.Literal('line_card_insufficient_power_shutdown'),
              Type.Literal('line_vty_conflict'),
              Type.Literal('line_vty_error'),
              Type.Literal('low_flash_storage'),
              Type.Literal('low_power'),
              Type.Literal('mac_flap_alert'),
              Type.Literal('manual_config_fix_required'),
              Type.Literal('manual_country_mismatch'),
              Type.Literal('mars_read_only_ap_unreachable'),
              Type.Literal('mcg_dr_allowed_vlans_mismatch'),
              Type.Literal('meraki_shelluser_conflict'),
              Type.Literal('meraki_tdluser_conflict'),
              Type.Literal('meraki_user_conflict'),
              Type.Literal('mg_safe_mode'),
              Type.Literal('mgmt_uplink_vlan_mismatch'),
              Type.Literal('missing_config_options'),
              Type.Literal('missized_errors'),
              Type.Literal('mmc_issue'),
              Type.Literal('modular_supervisor_node_group_mismatch'),
              Type.Literal('module_down'),
              Type.Literal('monitoring_stack_error'),
              Type.Literal('monitoring_tls_tunnel_connected'),
              Type.Literal('monitoring_unsupported_version'),
              Type.Literal('mps_down'),
              Type.Literal('netconf_abnormal'),
              Type.Literal('netconf_acl_ipv6_conflict'),
              Type.Literal('netconf_error_authentication'),
              Type.Literal('netconf_error_timeout'),
              Type.Literal('no_dna_license'),
              Type.Literal('no_enough_vty_num'),
              Type.Literal('no_telemetry'),
              Type.Literal('node_check'),
              Type.Literal('not_supported_compression_algorithm'),
              Type.Literal('not_supported_hostkey_algorithm'),
              Type.Literal('not_supported_kex_algorithm'),
              Type.Literal('not_supported_mac_algorithm'),
              Type.Literal('not_supported_publickey_algorithm'),
              Type.Literal('not_supported_ssh_algorithm'),
              Type.Literal('ntp_issue'),
              Type.Literal('odd_upstream_gateway'),
              Type.Literal('openroaming_firmware_incompatible'),
              Type.Literal('pcc_apns_check_cert'),
              Type.Literal('pcc_apns_expired'),
              Type.Literal('pcc_apns_expires_soon'),
              Type.Literal('pcc_duplicate_device_identifier'),
              Type.Literal('pcc_duplicate_imei'),
              Type.Literal('pcc_empty_device_identifier'),
              Type.Literal('pcc_empty_imei'),
              Type.Literal('pcc_self_signed_scep_expired'),
              Type.Literal('pcc_self_signed_scep_expires_soon'),
              Type.Literal('pending_config_approval'),
              Type.Literal('poe_denied'),
              Type.Literal('poe_overload'),
              Type.Literal('poe_power_error'),
              Type.Literal('port_channel_mixed_speed_ports'),
              Type.Literal('port_error_disabled'),
              Type.Literal('primary_uplink_status'),
              Type.Literal('probe_cable_unknown'),
              Type.Literal('push_api_device_availability'),
              Type.Literal('radar_detection'),
              Type.Literal('radius_ca_certificate_installation'),
              Type.Literal('reboot_count'),
              Type.Literal('reboot_count_no_xmit_mon'),
              Type.Literal('reboot_count_panic'),
              Type.Literal('reg_dom_mismatch'),
              Type.Literal('rogue_dhcp'),
              Type.Literal('rps_backup'),
              Type.Literal('rps_down'),
              Type.Literal('secure_connect_auth_failure'),
              Type.Literal('secure_connect_auth_in_progress'),
              Type.Literal('secure_connect_auth_timeout'),
              Type.Literal('snmp_community_string_too_long'),
              Type.Literal('speed_downshift'),
              Type.Literal('ssh_error_authentication'),
              Type.Literal('ssh_error_authorization'),
              Type.Literal('ssh_error_timeout'),
              Type.Literal('ssh_port_rotary_conflict'),
              Type.Literal('ssid_radius_server'),
              Type.Literal('stack_cable_auth_failure'),
              Type.Literal('stack_link_flaps'),
              Type.Literal('stack_misconfigured'),
              Type.Literal('stack_not_configured'),
              Type.Literal('stack_platform_mismatch'),
              Type.Literal('stack_port_errors'),
              Type.Literal('stack_power_priority_conflict'),
              Type.Literal('stack_power_supply_count_unbalanced'),
              Type.Literal('stack_power_topology'),
              Type.Literal('stack_version_mismatch'),
              Type.Literal('start_monitoring_provisioning'),
              Type.Literal('sticky_client'),
              Type.Literal('storm_control'),
              Type.Literal('stp_bpdu_conflict'),
              Type.Literal('stp_bpdu_delay'),
              Type.Literal('stp_bpduguard_active'),
              Type.Literal('stp_loopguard_active'),
              Type.Literal('stp_root_status_changed'),
              Type.Literal('stp_rootguard_active'),
              Type.Literal('stp_tcn_errors'),
              Type.Literal('successful_connect_degraded'),
              Type.Literal('switch_critical_temperature'),
              Type.Literal('switch_not_setup_as_stack'),
              Type.Literal('switch_required_vlans_missing'),
              Type.Literal('switch_reserved_vlans'),
              Type.Literal('switchport_allowed_vlans_missing'),
              Type.Literal('telemetry_collector_cert_expiration'),
              Type.Literal('telemetry_streaming_failure'),
              Type.Literal('temperature_cable_disconnect'),
              Type.Literal('thousand_eyes_application_alert'),
              Type.Literal('time_to_connect_degraded'),
              Type.Literal('traffic_shaping_rule_saturation'),
              Type.Literal('ttl_expiration'),
              Type.Literal('udld_err_n_mismatch'),
              Type.Literal('udld_err_tx_rx_loop'),
              Type.Literal('udld_err_unidir'),
              Type.Literal('unknown_config_options'),
              Type.Literal('unreachable'),
              Type.Literal('unseen'),
              Type.Literal('uplink_saturation'),
              Type.Literal('using_mtun_http'),
              Type.Literal('vlan_disconnect'),
              Type.Literal('vlan_mismatch'),
              Type.Literal('vlan_prefix_starvation'),
              Type.Literal('vmx_incompatible_firmware'),
              Type.Literal('voip_jitter'),
              Type.Literal('voip_mos'),
              Type.Literal('voip_packet_loss'),
              Type.Literal('vpn_backhaul'),
              Type.Literal('vpn_outage'),
              Type.Literal('vrrp_failover'),
              Type.Literal('vwlc_unclaimed_standby'),
              Type.Literal('wan_latency'),
              Type.Literal('wan_packet_loss'),
              Type.Literal('wan_status'),
              Type.Literal('wan_usage'),
              Type.Literal('water_cable_disconnect'),
              Type.Literal('water_usb_connect'),
              Type.Literal('wireless_capacity_degraded'),
              Type.Literal('wireless_coverage_degraded'),
              Type.Literal('wlc_add_standby'),
              Type.Literal('wlc_ap_guardrail'),
              Type.Literal('wlc_ap_limit'),
              Type.Literal('wlc_ap_onboard'),
              Type.Literal('wlc_ha_active_recovery'),
              Type.Literal('wlc_ha_fail_over_past_day'),
              Type.Literal('wlc_ha_standby_offline'),
              Type.Literal('wlc_ha_standby_recovery'),
              Type.Literal('wlc_interface_errors'),
              Type.Literal('wlc_unassigned_ap'),
              Type.Literal('wpa3_warning'),
              Type.Literal('wrong_console_credentials'),
              Type.Literal('yang_authz_conflict'),
              Type.Literal('yang_process_abnormal'),
              Type.Literal('z_canary_alert'),
              Type.Literal('z_canary_priority_alert'),
            ]),
          ),
        ),
        tsStart: Type.Optional(Type.String({ format: 'date-time' })),
        tsEnd: Type.Optional(Type.String({ format: 'date-time' })),
        category: Type.Optional(
          Type.Union([
            Type.Literal('configuration'),
            Type.Literal('connectivity'),
            Type.Literal('device_health'),
            Type.Literal('experience_metrics'),
            Type.Literal('insights'),
          ]),
        ),
        serials: Type.Optional(Type.Array(Type.String())),
        deviceTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('Campus Gateway'),
              Type.Literal('Catalyst AP'),
              Type.Literal('Catalyst Controller'),
              Type.Literal('Catalyst Switch'),
              Type.Literal('MCG'),
              Type.Literal('MG'),
              Type.Literal('MR'),
              Type.Literal('MS'),
              Type.Literal('MT'),
              Type.Literal('MV'),
              Type.Literal('MX'),
              Type.Literal('VMX'),
              Type.Literal('WLC'),
              Type.Literal('Z'),
            ]),
          ),
        ),
        deviceTags: Type.Optional(Type.Array(Type.String())),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        dismissed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        resolved: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        suppressAlertsForOfflineNodes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/byType',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')]),
        ),
        networkId: Type.Optional(Type.String()),
        severity: Type.Optional(Type.String()),
        types: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('aaa_not_enabled'),
              Type.Literal('acl_ipv4_conflict'),
              Type.Literal('afc_height_empty'),
              Type.Literal('afc_status_bad'),
              Type.Literal('ap_became_repeater'),
              Type.Literal('ap_noauth'),
              Type.Literal('ap_tunnel_down'),
              Type.Literal('arp_failure'),
              Type.Literal('asymmetry'),
              Type.Literal('aurora1_subnet_overlap'),
              Type.Literal('aurora2_consilience'),
              Type.Literal('auto_vpn_failure'),
              Type.Literal('auto_vpn_uplink_decision'),
              Type.Literal('bad_connectivity'),
              Type.Literal('bad_gateway'),
              Type.Literal('bad_ip6conf'),
              Type.Literal('bad_ipconf'),
              Type.Literal('bad_vlanconf'),
              Type.Literal('ccd'),
              Type.Literal('cellular_data_cap'),
              Type.Literal('cellular_failover'),
              Type.Literal('cellular_failover_bandwidth'),
              Type.Literal('cellular_up_down'),
              Type.Literal('certificate_enrollment'),
              Type.Literal('certificate_expiration'),
              Type.Literal('certificate_renewal'),
              Type.Literal('client_wayfinding_clustering_warning'),
              Type.Literal('client_wayfinding_missing_config'),
              Type.Literal('cloud_archive_alert'),
              Type.Literal('collisions_errors'),
              Type.Literal('config_bad_fetch'),
              Type.Literal('config_error'),
              Type.Literal('config_stale'),
              Type.Literal('configuration_change'),
              Type.Literal('console_error_authorization'),
              Type.Literal('console_error_timeout'),
              Type.Literal('copp_drops'),
              Type.Literal('country_mismatch'),
              Type.Literal('crc_errors'),
              Type.Literal('dashboard_config_generation_failure'),
              Type.Literal('detected_country_mismatch'),
              Type.Literal('device_access_issue'),
              Type.Literal('device_config_failure'),
              Type.Literal('device_no_space'),
              Type.Literal('device_ping_status'),
              Type.Literal('dfs_event_pattern'),
              Type.Literal('dhcp_no_leases'),
              Type.Literal('disassociation'),
              Type.Literal('dns_down'),
              Type.Literal('dom_stats_alert'),
              Type.Literal('door_tamper'),
              Type.Literal('eapol_test_failed'),
              Type.Literal('ethernet_negotiation_failure'),
              Type.Literal('eu_regulatory_firmware_mismatch'),
              Type.Literal('fan_down'),
              Type.Literal('fan_tray_failure'),
              Type.Literal('fast_retrain'),
              Type.Literal('firewall'),
              Type.Literal('firmware_version'),
              Type.Literal('frags_errors'),
              Type.Literal('high_cpu_mx'),
              Type.Literal('high_interference'),
              Type.Literal('high_memory_mx'),
              Type.Literal('high_temperature_mx'),
              Type.Literal('http_acl_ipv6_conflict'),
              Type.Literal('https_secure_port_conflict'),
              Type.Literal('https_secure_trustpoint_missing'),
              Type.Literal('https_session_modules_conflict'),
              Type.Literal('image_sensor_failure'),
              Type.Literal('insecure_sm_networks_disabled_enrollment_auth_alert'),
              Type.Literal('insight_web_app'),
              Type.Literal('invalid_config'),
              Type.Literal('iot_orchestrator_grpc_down'),
              Type.Literal('ip_conflict'),
              Type.Literal('isp_issue_local_branch'),
              Type.Literal('jabbers_errors'),
              Type.Literal('known_hardware_problem'),
              Type.Literal('l3_dynamic_routes_overflow'),
              Type.Literal('l3_hosts_overflow'),
              Type.Literal('lacp_configuration'),
              Type.Literal('line_card_insufficient_power_shutdown'),
              Type.Literal('line_vty_conflict'),
              Type.Literal('line_vty_error'),
              Type.Literal('low_flash_storage'),
              Type.Literal('low_power'),
              Type.Literal('mac_flap_alert'),
              Type.Literal('manual_config_fix_required'),
              Type.Literal('manual_country_mismatch'),
              Type.Literal('mars_read_only_ap_unreachable'),
              Type.Literal('mcg_dr_allowed_vlans_mismatch'),
              Type.Literal('meraki_shelluser_conflict'),
              Type.Literal('meraki_tdluser_conflict'),
              Type.Literal('meraki_user_conflict'),
              Type.Literal('mg_safe_mode'),
              Type.Literal('mgmt_uplink_vlan_mismatch'),
              Type.Literal('missing_config_options'),
              Type.Literal('missized_errors'),
              Type.Literal('mmc_issue'),
              Type.Literal('modular_supervisor_node_group_mismatch'),
              Type.Literal('module_down'),
              Type.Literal('monitoring_stack_error'),
              Type.Literal('monitoring_tls_tunnel_connected'),
              Type.Literal('monitoring_unsupported_version'),
              Type.Literal('mps_down'),
              Type.Literal('netconf_abnormal'),
              Type.Literal('netconf_acl_ipv6_conflict'),
              Type.Literal('netconf_error_authentication'),
              Type.Literal('netconf_error_timeout'),
              Type.Literal('no_dna_license'),
              Type.Literal('no_enough_vty_num'),
              Type.Literal('no_telemetry'),
              Type.Literal('node_check'),
              Type.Literal('not_supported_compression_algorithm'),
              Type.Literal('not_supported_hostkey_algorithm'),
              Type.Literal('not_supported_kex_algorithm'),
              Type.Literal('not_supported_mac_algorithm'),
              Type.Literal('not_supported_publickey_algorithm'),
              Type.Literal('not_supported_ssh_algorithm'),
              Type.Literal('ntp_issue'),
              Type.Literal('odd_upstream_gateway'),
              Type.Literal('openroaming_firmware_incompatible'),
              Type.Literal('pcc_apns_check_cert'),
              Type.Literal('pcc_apns_expired'),
              Type.Literal('pcc_apns_expires_soon'),
              Type.Literal('pcc_duplicate_device_identifier'),
              Type.Literal('pcc_duplicate_imei'),
              Type.Literal('pcc_empty_device_identifier'),
              Type.Literal('pcc_empty_imei'),
              Type.Literal('pcc_self_signed_scep_expired'),
              Type.Literal('pcc_self_signed_scep_expires_soon'),
              Type.Literal('pending_config_approval'),
              Type.Literal('poe_denied'),
              Type.Literal('poe_overload'),
              Type.Literal('poe_power_error'),
              Type.Literal('port_channel_mixed_speed_ports'),
              Type.Literal('port_error_disabled'),
              Type.Literal('primary_uplink_status'),
              Type.Literal('probe_cable_unknown'),
              Type.Literal('push_api_device_availability'),
              Type.Literal('radar_detection'),
              Type.Literal('radius_ca_certificate_installation'),
              Type.Literal('reboot_count'),
              Type.Literal('reboot_count_no_xmit_mon'),
              Type.Literal('reboot_count_panic'),
              Type.Literal('reg_dom_mismatch'),
              Type.Literal('rogue_dhcp'),
              Type.Literal('rps_backup'),
              Type.Literal('rps_down'),
              Type.Literal('secure_connect_auth_failure'),
              Type.Literal('secure_connect_auth_in_progress'),
              Type.Literal('secure_connect_auth_timeout'),
              Type.Literal('snmp_community_string_too_long'),
              Type.Literal('speed_downshift'),
              Type.Literal('ssh_error_authentication'),
              Type.Literal('ssh_error_authorization'),
              Type.Literal('ssh_error_timeout'),
              Type.Literal('ssh_port_rotary_conflict'),
              Type.Literal('ssid_radius_server'),
              Type.Literal('stack_cable_auth_failure'),
              Type.Literal('stack_link_flaps'),
              Type.Literal('stack_misconfigured'),
              Type.Literal('stack_not_configured'),
              Type.Literal('stack_platform_mismatch'),
              Type.Literal('stack_port_errors'),
              Type.Literal('stack_power_priority_conflict'),
              Type.Literal('stack_power_supply_count_unbalanced'),
              Type.Literal('stack_power_topology'),
              Type.Literal('stack_version_mismatch'),
              Type.Literal('start_monitoring_provisioning'),
              Type.Literal('sticky_client'),
              Type.Literal('storm_control'),
              Type.Literal('stp_bpdu_conflict'),
              Type.Literal('stp_bpdu_delay'),
              Type.Literal('stp_bpduguard_active'),
              Type.Literal('stp_loopguard_active'),
              Type.Literal('stp_root_status_changed'),
              Type.Literal('stp_rootguard_active'),
              Type.Literal('stp_tcn_errors'),
              Type.Literal('successful_connect_degraded'),
              Type.Literal('switch_critical_temperature'),
              Type.Literal('switch_not_setup_as_stack'),
              Type.Literal('switch_required_vlans_missing'),
              Type.Literal('switch_reserved_vlans'),
              Type.Literal('switchport_allowed_vlans_missing'),
              Type.Literal('telemetry_collector_cert_expiration'),
              Type.Literal('telemetry_streaming_failure'),
              Type.Literal('temperature_cable_disconnect'),
              Type.Literal('thousand_eyes_application_alert'),
              Type.Literal('time_to_connect_degraded'),
              Type.Literal('traffic_shaping_rule_saturation'),
              Type.Literal('ttl_expiration'),
              Type.Literal('udld_err_n_mismatch'),
              Type.Literal('udld_err_tx_rx_loop'),
              Type.Literal('udld_err_unidir'),
              Type.Literal('unknown_config_options'),
              Type.Literal('unreachable'),
              Type.Literal('unseen'),
              Type.Literal('uplink_saturation'),
              Type.Literal('using_mtun_http'),
              Type.Literal('vlan_disconnect'),
              Type.Literal('vlan_mismatch'),
              Type.Literal('vlan_prefix_starvation'),
              Type.Literal('vmx_incompatible_firmware'),
              Type.Literal('voip_jitter'),
              Type.Literal('voip_mos'),
              Type.Literal('voip_packet_loss'),
              Type.Literal('vpn_backhaul'),
              Type.Literal('vpn_outage'),
              Type.Literal('vrrp_failover'),
              Type.Literal('vwlc_unclaimed_standby'),
              Type.Literal('wan_latency'),
              Type.Literal('wan_packet_loss'),
              Type.Literal('wan_status'),
              Type.Literal('wan_usage'),
              Type.Literal('water_cable_disconnect'),
              Type.Literal('water_usb_connect'),
              Type.Literal('wireless_capacity_degraded'),
              Type.Literal('wireless_coverage_degraded'),
              Type.Literal('wlc_add_standby'),
              Type.Literal('wlc_ap_guardrail'),
              Type.Literal('wlc_ap_limit'),
              Type.Literal('wlc_ap_onboard'),
              Type.Literal('wlc_ha_active_recovery'),
              Type.Literal('wlc_ha_fail_over_past_day'),
              Type.Literal('wlc_ha_standby_offline'),
              Type.Literal('wlc_ha_standby_recovery'),
              Type.Literal('wlc_interface_errors'),
              Type.Literal('wlc_unassigned_ap'),
              Type.Literal('wpa3_warning'),
              Type.Literal('wrong_console_credentials'),
              Type.Literal('yang_authz_conflict'),
              Type.Literal('yang_process_abnormal'),
              Type.Literal('z_canary_alert'),
              Type.Literal('z_canary_priority_alert'),
            ]),
          ),
        ),
        tsStart: Type.Optional(Type.String({ format: 'date-time' })),
        tsEnd: Type.Optional(Type.String({ format: 'date-time' })),
        category: Type.Optional(
          Type.Union([
            Type.Literal('configuration'),
            Type.Literal('connectivity'),
            Type.Literal('device_health'),
            Type.Literal('experience_metrics'),
            Type.Literal('insights'),
          ]),
        ),
        sortBy: Type.Optional(
          Type.Union([
            Type.Literal('count'),
            Type.Literal('lastAlertedAt'),
            Type.Literal('networkCount'),
            Type.Literal('severity'),
            Type.Literal('startedAt'),
          ]),
        ),
        serials: Type.Optional(Type.Array(Type.String())),
        deviceTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('Campus Gateway'),
              Type.Literal('Catalyst AP'),
              Type.Literal('Catalyst Controller'),
              Type.Literal('Catalyst Switch'),
              Type.Literal('MCG'),
              Type.Literal('MG'),
              Type.Literal('MR'),
              Type.Literal('MS'),
              Type.Literal('MT'),
              Type.Literal('MV'),
              Type.Literal('MX'),
              Type.Literal('VMX'),
              Type.Literal('WLC'),
              Type.Literal('Z'),
            ]),
          ),
        ),
        deviceTags: Type.Optional(Type.Array(Type.String())),
        active: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        dismissed: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        resolved: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeDeviceTags: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeNetworks: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        suppressAlertsForOfflineNodes: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/historical',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        segmentDuration: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        networkId: Type.Optional(Type.String()),
        severity: Type.Optional(Type.String()),
        types: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('aaa_not_enabled'),
              Type.Literal('acl_ipv4_conflict'),
              Type.Literal('afc_height_empty'),
              Type.Literal('afc_status_bad'),
              Type.Literal('ap_became_repeater'),
              Type.Literal('ap_noauth'),
              Type.Literal('ap_tunnel_down'),
              Type.Literal('arp_failure'),
              Type.Literal('asymmetry'),
              Type.Literal('aurora1_subnet_overlap'),
              Type.Literal('aurora2_consilience'),
              Type.Literal('auto_vpn_failure'),
              Type.Literal('auto_vpn_uplink_decision'),
              Type.Literal('bad_connectivity'),
              Type.Literal('bad_gateway'),
              Type.Literal('bad_ip6conf'),
              Type.Literal('bad_ipconf'),
              Type.Literal('bad_vlanconf'),
              Type.Literal('ccd'),
              Type.Literal('cellular_data_cap'),
              Type.Literal('cellular_failover'),
              Type.Literal('cellular_failover_bandwidth'),
              Type.Literal('cellular_up_down'),
              Type.Literal('certificate_enrollment'),
              Type.Literal('certificate_expiration'),
              Type.Literal('certificate_renewal'),
              Type.Literal('client_wayfinding_clustering_warning'),
              Type.Literal('client_wayfinding_missing_config'),
              Type.Literal('cloud_archive_alert'),
              Type.Literal('collisions_errors'),
              Type.Literal('config_bad_fetch'),
              Type.Literal('config_error'),
              Type.Literal('config_stale'),
              Type.Literal('configuration_change'),
              Type.Literal('console_error_authorization'),
              Type.Literal('console_error_timeout'),
              Type.Literal('copp_drops'),
              Type.Literal('country_mismatch'),
              Type.Literal('crc_errors'),
              Type.Literal('dashboard_config_generation_failure'),
              Type.Literal('detected_country_mismatch'),
              Type.Literal('device_access_issue'),
              Type.Literal('device_config_failure'),
              Type.Literal('device_no_space'),
              Type.Literal('device_ping_status'),
              Type.Literal('dfs_event_pattern'),
              Type.Literal('dhcp_no_leases'),
              Type.Literal('disassociation'),
              Type.Literal('dns_down'),
              Type.Literal('dom_stats_alert'),
              Type.Literal('door_tamper'),
              Type.Literal('eapol_test_failed'),
              Type.Literal('ethernet_negotiation_failure'),
              Type.Literal('eu_regulatory_firmware_mismatch'),
              Type.Literal('fan_down'),
              Type.Literal('fan_tray_failure'),
              Type.Literal('fast_retrain'),
              Type.Literal('firewall'),
              Type.Literal('firmware_version'),
              Type.Literal('frags_errors'),
              Type.Literal('high_cpu_mx'),
              Type.Literal('high_interference'),
              Type.Literal('high_memory_mx'),
              Type.Literal('high_temperature_mx'),
              Type.Literal('http_acl_ipv6_conflict'),
              Type.Literal('https_secure_port_conflict'),
              Type.Literal('https_secure_trustpoint_missing'),
              Type.Literal('https_session_modules_conflict'),
              Type.Literal('image_sensor_failure'),
              Type.Literal('insecure_sm_networks_disabled_enrollment_auth_alert'),
              Type.Literal('insight_web_app'),
              Type.Literal('invalid_config'),
              Type.Literal('iot_orchestrator_grpc_down'),
              Type.Literal('ip_conflict'),
              Type.Literal('isp_issue_local_branch'),
              Type.Literal('jabbers_errors'),
              Type.Literal('known_hardware_problem'),
              Type.Literal('l3_dynamic_routes_overflow'),
              Type.Literal('l3_hosts_overflow'),
              Type.Literal('lacp_configuration'),
              Type.Literal('line_card_insufficient_power_shutdown'),
              Type.Literal('line_vty_conflict'),
              Type.Literal('line_vty_error'),
              Type.Literal('low_flash_storage'),
              Type.Literal('low_power'),
              Type.Literal('mac_flap_alert'),
              Type.Literal('manual_config_fix_required'),
              Type.Literal('manual_country_mismatch'),
              Type.Literal('mars_read_only_ap_unreachable'),
              Type.Literal('mcg_dr_allowed_vlans_mismatch'),
              Type.Literal('meraki_shelluser_conflict'),
              Type.Literal('meraki_tdluser_conflict'),
              Type.Literal('meraki_user_conflict'),
              Type.Literal('mg_safe_mode'),
              Type.Literal('mgmt_uplink_vlan_mismatch'),
              Type.Literal('missing_config_options'),
              Type.Literal('missized_errors'),
              Type.Literal('mmc_issue'),
              Type.Literal('modular_supervisor_node_group_mismatch'),
              Type.Literal('module_down'),
              Type.Literal('monitoring_stack_error'),
              Type.Literal('monitoring_tls_tunnel_connected'),
              Type.Literal('monitoring_unsupported_version'),
              Type.Literal('mps_down'),
              Type.Literal('netconf_abnormal'),
              Type.Literal('netconf_acl_ipv6_conflict'),
              Type.Literal('netconf_error_authentication'),
              Type.Literal('netconf_error_timeout'),
              Type.Literal('no_dna_license'),
              Type.Literal('no_enough_vty_num'),
              Type.Literal('no_telemetry'),
              Type.Literal('node_check'),
              Type.Literal('not_supported_compression_algorithm'),
              Type.Literal('not_supported_hostkey_algorithm'),
              Type.Literal('not_supported_kex_algorithm'),
              Type.Literal('not_supported_mac_algorithm'),
              Type.Literal('not_supported_publickey_algorithm'),
              Type.Literal('not_supported_ssh_algorithm'),
              Type.Literal('ntp_issue'),
              Type.Literal('odd_upstream_gateway'),
              Type.Literal('openroaming_firmware_incompatible'),
              Type.Literal('pcc_apns_check_cert'),
              Type.Literal('pcc_apns_expired'),
              Type.Literal('pcc_apns_expires_soon'),
              Type.Literal('pcc_duplicate_device_identifier'),
              Type.Literal('pcc_duplicate_imei'),
              Type.Literal('pcc_empty_device_identifier'),
              Type.Literal('pcc_empty_imei'),
              Type.Literal('pcc_self_signed_scep_expired'),
              Type.Literal('pcc_self_signed_scep_expires_soon'),
              Type.Literal('pending_config_approval'),
              Type.Literal('poe_denied'),
              Type.Literal('poe_overload'),
              Type.Literal('poe_power_error'),
              Type.Literal('port_channel_mixed_speed_ports'),
              Type.Literal('port_error_disabled'),
              Type.Literal('primary_uplink_status'),
              Type.Literal('probe_cable_unknown'),
              Type.Literal('push_api_device_availability'),
              Type.Literal('radar_detection'),
              Type.Literal('radius_ca_certificate_installation'),
              Type.Literal('reboot_count'),
              Type.Literal('reboot_count_no_xmit_mon'),
              Type.Literal('reboot_count_panic'),
              Type.Literal('reg_dom_mismatch'),
              Type.Literal('rogue_dhcp'),
              Type.Literal('rps_backup'),
              Type.Literal('rps_down'),
              Type.Literal('secure_connect_auth_failure'),
              Type.Literal('secure_connect_auth_in_progress'),
              Type.Literal('secure_connect_auth_timeout'),
              Type.Literal('snmp_community_string_too_long'),
              Type.Literal('speed_downshift'),
              Type.Literal('ssh_error_authentication'),
              Type.Literal('ssh_error_authorization'),
              Type.Literal('ssh_error_timeout'),
              Type.Literal('ssh_port_rotary_conflict'),
              Type.Literal('ssid_radius_server'),
              Type.Literal('stack_cable_auth_failure'),
              Type.Literal('stack_link_flaps'),
              Type.Literal('stack_misconfigured'),
              Type.Literal('stack_not_configured'),
              Type.Literal('stack_platform_mismatch'),
              Type.Literal('stack_port_errors'),
              Type.Literal('stack_power_priority_conflict'),
              Type.Literal('stack_power_supply_count_unbalanced'),
              Type.Literal('stack_power_topology'),
              Type.Literal('stack_version_mismatch'),
              Type.Literal('start_monitoring_provisioning'),
              Type.Literal('sticky_client'),
              Type.Literal('storm_control'),
              Type.Literal('stp_bpdu_conflict'),
              Type.Literal('stp_bpdu_delay'),
              Type.Literal('stp_bpduguard_active'),
              Type.Literal('stp_loopguard_active'),
              Type.Literal('stp_root_status_changed'),
              Type.Literal('stp_rootguard_active'),
              Type.Literal('stp_tcn_errors'),
              Type.Literal('successful_connect_degraded'),
              Type.Literal('switch_critical_temperature'),
              Type.Literal('switch_not_setup_as_stack'),
              Type.Literal('switch_required_vlans_missing'),
              Type.Literal('switch_reserved_vlans'),
              Type.Literal('switchport_allowed_vlans_missing'),
              Type.Literal('telemetry_collector_cert_expiration'),
              Type.Literal('telemetry_streaming_failure'),
              Type.Literal('temperature_cable_disconnect'),
              Type.Literal('thousand_eyes_application_alert'),
              Type.Literal('time_to_connect_degraded'),
              Type.Literal('traffic_shaping_rule_saturation'),
              Type.Literal('ttl_expiration'),
              Type.Literal('udld_err_n_mismatch'),
              Type.Literal('udld_err_tx_rx_loop'),
              Type.Literal('udld_err_unidir'),
              Type.Literal('unknown_config_options'),
              Type.Literal('unreachable'),
              Type.Literal('unseen'),
              Type.Literal('uplink_saturation'),
              Type.Literal('using_mtun_http'),
              Type.Literal('vlan_disconnect'),
              Type.Literal('vlan_mismatch'),
              Type.Literal('vlan_prefix_starvation'),
              Type.Literal('vmx_incompatible_firmware'),
              Type.Literal('voip_jitter'),
              Type.Literal('voip_mos'),
              Type.Literal('voip_packet_loss'),
              Type.Literal('vpn_backhaul'),
              Type.Literal('vpn_outage'),
              Type.Literal('vrrp_failover'),
              Type.Literal('vwlc_unclaimed_standby'),
              Type.Literal('wan_latency'),
              Type.Literal('wan_packet_loss'),
              Type.Literal('wan_status'),
              Type.Literal('wan_usage'),
              Type.Literal('water_cable_disconnect'),
              Type.Literal('water_usb_connect'),
              Type.Literal('wireless_capacity_degraded'),
              Type.Literal('wireless_coverage_degraded'),
              Type.Literal('wlc_add_standby'),
              Type.Literal('wlc_ap_guardrail'),
              Type.Literal('wlc_ap_limit'),
              Type.Literal('wlc_ap_onboard'),
              Type.Literal('wlc_ha_active_recovery'),
              Type.Literal('wlc_ha_fail_over_past_day'),
              Type.Literal('wlc_ha_standby_offline'),
              Type.Literal('wlc_ha_standby_recovery'),
              Type.Literal('wlc_interface_errors'),
              Type.Literal('wlc_unassigned_ap'),
              Type.Literal('wpa3_warning'),
              Type.Literal('wrong_console_credentials'),
              Type.Literal('yang_authz_conflict'),
              Type.Literal('yang_process_abnormal'),
              Type.Literal('z_canary_alert'),
              Type.Literal('z_canary_priority_alert'),
            ]),
          ),
        ),
        tsStart: Type.String({ format: 'date-time' }),
        tsEnd: Type.Optional(Type.String({ format: 'date-time' })),
        category: Type.Optional(
          Type.Union([
            Type.Literal('configuration'),
            Type.Literal('connectivity'),
            Type.Literal('device_health'),
            Type.Literal('experience_metrics'),
            Type.Literal('insights'),
          ]),
        ),
        serials: Type.Optional(Type.Array(Type.String())),
        deviceTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('Campus Gateway'),
              Type.Literal('Catalyst AP'),
              Type.Literal('Catalyst Controller'),
              Type.Literal('Catalyst Switch'),
              Type.Literal('MCG'),
              Type.Literal('MG'),
              Type.Literal('MR'),
              Type.Literal('MS'),
              Type.Literal('MT'),
              Type.Literal('MV'),
              Type.Literal('MX'),
              Type.Literal('VMX'),
              Type.Literal('WLC'),
              Type.Literal('Z'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/profiles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/profiles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'Name of the alert profile' }),
          networkIds: Type.Array(Type.String(), {
            description: 'Networks associated with this alert profile',
          }),
          alertTypes: Type.Array(Type.String(), {
            description: 'Alert types associated with this alert profile',
          }),
          alertScheduleId: Type.Optional(
            Type.Union([
              Type.String({ description: 'ID of the alert schedule associated with this profile' }),
              Type.Null(),
            ]),
          ),
          configuration: Type.Object(
            {
              enabled: Type.Boolean({ description: 'Whether the alerts are enabled' }),
              maintenance: Type.Optional(
                Type.Object(
                  {
                    silencing: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({
                              description: 'Whether silencing is enabled in maintenance mode',
                            }),
                          ),
                        },
                        { description: 'Silencing configuration for maintenance' },
                      ),
                    ),
                  },
                  { description: 'Maintenance configuration for this profile' },
                ),
              ),
              alertDestinations: Type.Object(
                {
                  email: Type.Object(
                    {
                      enabled: Type.Boolean({
                        description:
                          'Whether or not the email channel is enabled for this alert type',
                      }),
                      recipients: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'List of email addresses to receive the notifications',
                        }),
                      ),
                    },
                    { description: 'Email channel configuration' },
                  ),
                  sms: Type.Optional(
                    Type.Object(
                      {
                        enabled: Type.Boolean({
                          description:
                            'Whether or not the sms channel is enabled for this alert type',
                        }),
                        recipients: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'List of sms recipient phone numbers to receive the notifications',
                          }),
                        ),
                      },
                      { description: 'SMS channel configuration' },
                    ),
                  ),
                  webhook: Type.Object(
                    {
                      enabled: Type.Boolean({
                        description:
                          'Whether or not the webhook channel is enabled for this alert type',
                      }),
                      recipients: Type.Optional(
                        Type.Array(Type.String(), { description: 'List of webhook recipient ids' }),
                      ),
                    },
                    { description: 'Webhook channel configuration' },
                  ),
                },
                { description: 'List of alert channels and destinations for the alert type' },
              ),
            },
            { description: 'Alert configuration for this profile' },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/assurance/alerts/profiles/:profileId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), profileId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'Name of the alert profile' }),
          networkIds: Type.Array(Type.String(), {
            description: 'Networks associated with this alert profile',
          }),
          alertTypes: Type.Array(Type.String(), {
            description: 'Alert types associated with this alert profile',
          }),
          alertScheduleId: Type.Optional(
            Type.Union([
              Type.String({ description: 'ID of the alert schedule associated with this profile' }),
              Type.Null(),
            ]),
          ),
          configuration: Type.Object(
            {
              enabled: Type.Boolean({ description: 'Whether the alerts are enabled' }),
              maintenance: Type.Optional(
                Type.Object(
                  {
                    silencing: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({
                              description: 'Whether silencing is enabled in maintenance mode',
                            }),
                          ),
                        },
                        { description: 'Silencing configuration for maintenance' },
                      ),
                    ),
                  },
                  { description: 'Maintenance configuration for this profile' },
                ),
              ),
              alertDestinations: Type.Object(
                {
                  email: Type.Object(
                    {
                      enabled: Type.Boolean({
                        description:
                          'Whether or not the email channel is enabled for this alert type',
                      }),
                      recipients: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'List of email addresses to receive the notifications',
                        }),
                      ),
                    },
                    { description: 'Email channel configuration' },
                  ),
                  sms: Type.Optional(
                    Type.Object(
                      {
                        enabled: Type.Boolean({
                          description:
                            'Whether or not the sms channel is enabled for this alert type',
                        }),
                        recipients: Type.Optional(
                          Type.Array(Type.String(), {
                            description:
                              'List of sms recipient phone numbers to receive the notifications',
                          }),
                        ),
                      },
                      { description: 'SMS channel configuration' },
                    ),
                  ),
                  webhook: Type.Object(
                    {
                      enabled: Type.Boolean({
                        description:
                          'Whether or not the webhook channel is enabled for this alert type',
                      }),
                      recipients: Type.Optional(
                        Type.Array(Type.String(), { description: 'List of webhook recipient ids' }),
                      ),
                    },
                    { description: 'Webhook channel configuration' },
                  ),
                },
                { description: 'List of alert channels and destinations for the alert type' },
              ),
            },
            { description: 'Alert configuration for this profile' },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/assurance/alerts/profiles/:profileId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), profileId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/restore',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          alertIds: Type.Array(Type.String(), {
            description:
              'Array of alert IDs in this organization to restore. Missing or inaccessible alert IDs return 404.',
          }),
        },
        { examples: [{ alertIds: ['1234', '4567'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/taxonomy/categories',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/taxonomy/types',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/impactedDevice/wireless/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkGroupIds: Type.Optional(Type.Array(Type.String())),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 7200,
                () => 'must be >= 7200',
              ),
              (value) => Number(value) <= 1209600,
              () => 'must be <= 1209600',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/wireless/experience/successfulConnections/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String(), { maxItems: 100 })),
        serials: Type.Optional(Type.Array(Type.String(), { maxItems: 100 })),
        ssidNumbers: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(3),
              Type.Literal(4),
              Type.Literal(5),
              Type.Literal(6),
              Type.Literal(7),
              Type.Literal(8),
              Type.Literal(9),
              Type.Literal(10),
              Type.Literal(11),
              Type.Literal(12),
              Type.Literal(13),
              Type.Literal(14),
            ]),
            { maxItems: 100 },
          ),
        ),
        bands: Type.Optional(
          Type.Array(Type.Union([Type.Literal('2.4'), Type.Literal('5'), Type.Literal('6')]), {
            maxItems: 3,
          }),
        ),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 900,
                () => 'must be >= 900',
              ),
              (value) => Number(value) <= 1209600,
              () => 'must be <= 1209600',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/brandingPolicies',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/brandingPolicies',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'Name of the Dashboard branding policy.' }),
          enabled: Type.Optional(
            Type.Boolean({ description: 'Boolean indicating whether this policy is enabled.' }),
          ),
          appearance: Type.Optional(
            Type.Object(
              {
                dashboardMenuTheme: Type.Optional(
                  Type.Union([Type.Literal('dark'), Type.Literal('light')], {
                    description: 'Dashboard menu theme.',
                  }),
                ),
              },
              { description: 'Dashboard appearance settings.' },
            ),
          ),
          adminSettings: Type.Optional(
            Type.Object(
              {
                appliesTo: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('All SAML admins'),
                      Type.Literal('All admins'),
                      Type.Literal('All admins of networks tagged...'),
                      Type.Literal('All admins of networks...'),
                      Type.Literal('All enterprise admins'),
                      Type.Literal('All network admins'),
                      Type.Literal('All organization admins'),
                      Type.Literal('Specific admins...'),
                    ],
                    {
                      description:
                        "Which kinds of admins this policy applies to. Can be one of 'All organization admins', 'All enterprise admins', 'All network admins', 'All admins of networks...', 'All admins of networks tagged...', 'Specific admins...', 'All admins' or 'All SAML admins'.",
                    },
                  ),
                ),
                values: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      "      If 'appliesTo' is set to one of 'Specific admins...', 'All admins of networks...' or 'All admins of networks tagged...', then you must specify this 'values' property to provide the set of\n      entities to apply the branding policy to. For 'Specific admins...', specify an array of admin IDs. For 'All admins of\n      networks...', specify an array of network IDs and/or configuration template IDs. For 'All admins of networks tagged...',\n      specify an array of tag names.\n",
                  }),
                ),
              },
              {
                description:
                  'Settings for describing which kinds of admins this policy applies to.',
              },
            ),
          ),
          helpSettings: Type.Optional(
            Type.Object(
              {
                helpTab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The Help tab, under which all support information resides. If this tab is hidden, no other 'Help' branding\n      customizations will be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                getHelpSubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> Get Help' subtab on which Cisco Meraki KB, Product Manuals, and Support/Case Information are displayed. Note\n      that if this subtab is hidden, branding customizations for the KB on 'Get help', Cisco Meraki product documentation,\n      and support contact info will not be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                communitySubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> Community' subtab which provides a link to Meraki Community. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                casesSubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> Cases' Dashboard subtab on which Cisco Meraki support cases for this organization can be managed. Can be one\n      of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                dataProtectionRequestsSubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> Data protection requests' Dashboard subtab on which requests to delete, restrict, or export end-user data can\n      be audited. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                getHelpSubtabKnowledgeBaseSearch: Type.Optional(
                  Type.String({
                    description:
                      "      The KB search box which appears on the Help page. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                  }),
                ),
                universalSearchKnowledgeBaseSearch: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The universal search box always visible on Dashboard will, by default, present results from the Meraki KB. This configures\n      whether these Meraki KB results should be returned. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                ciscoMerakiProductDocumentation: Type.Optional(
                  Type.String({
                    description:
                      "      The 'Product Manuals' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                  }),
                ),
                supportContactInfo: Type.Optional(
                  Type.String({
                    description:
                      "      The 'Contact Meraki Support' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                  }),
                ),
                newFeaturesSubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> New features' subtab where new Dashboard features are detailed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                firewallInfoSubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> Firewall info' subtab where necessary upstream firewall rules for communication to the Cisco Meraki cloud are\n      listed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                apiDocsSubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> API docs' subtab where a detailed description of the Dashboard API is listed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                hardwareReplacementsSubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> Replacement info' subtab where important information regarding device replacements is detailed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                smForums: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'SM Forums' subtab which links to community-based support for Cisco Meraki Systems Manager. Only configurable for\n      organizations that contain Systems Manager networks. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                helpWidget: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help Widget' is a support widget which provides access to live chat, documentation links, Sales contact info,\n      and other contact avenues to reach Meraki Support. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
              },
              {
                description:
                  "      Settings for describing the modifications to various Help page features. Each property in this object accepts one of\n      'default or inherit' (do not modify functionality), 'hide' (remove the section from Dashboard), or 'show' (always show\n      the section on Dashboard). Some properties in this object also accept custom HTML used to replace the section on\n      Dashboard; see the documentation for each property to see the allowed values.\n Each property defaults to 'default or inherit' when not provided.",
              },
            ),
          ),
          customLogo: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({ description: 'Whether or not there is a custom logo enabled.' }),
                ),
                image: Type.Optional(
                  Type.Object(
                    {
                      contents: Type.Optional(
                        Type.String({
                          description:
                            'The file contents (a base 64 encoded string) of your new logo.',
                        }),
                      ),
                      format: Type.Optional(
                        Type.Union(
                          [Type.Literal('gif'), Type.Literal('jpg'), Type.Literal('png')],
                          {
                            description:
                              "The format of the encoded contents.  Supported formats are 'png', 'gif', and jpg'.",
                          },
                        ),
                      ),
                    },
                    { description: 'Properties for setting the image.' },
                  ),
                ),
              },
              {
                description:
                  'Properties describing the custom logo attached to the branding policy.',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/brandingPolicies/priorities',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/brandingPolicies/priorities',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          brandingPolicyIds: Type.Optional(
            Type.Array(Type.String(), {
              description:
                '      An ordered list of branding policy IDs that determines the priority order of how to apply the policies\n',
            }),
          ),
        },
        { examples: [{ brandingPolicyIds: ['123', '456', '789'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), brandingPolicyId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), brandingPolicyId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'Name of the Dashboard branding policy.' }),
          enabled: Type.Optional(
            Type.Boolean({ description: 'Boolean indicating whether this policy is enabled.' }),
          ),
          appearance: Type.Optional(
            Type.Object(
              {
                dashboardMenuTheme: Type.Optional(
                  Type.Union([Type.Literal('dark'), Type.Literal('light')], {
                    description: 'Dashboard menu theme.',
                  }),
                ),
              },
              { description: 'Dashboard appearance settings.' },
            ),
          ),
          adminSettings: Type.Optional(
            Type.Object(
              {
                appliesTo: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('All SAML admins'),
                      Type.Literal('All admins'),
                      Type.Literal('All admins of networks tagged...'),
                      Type.Literal('All admins of networks...'),
                      Type.Literal('All enterprise admins'),
                      Type.Literal('All network admins'),
                      Type.Literal('All organization admins'),
                      Type.Literal('Specific admins...'),
                    ],
                    {
                      description:
                        "Which kinds of admins this policy applies to. Can be one of 'All organization admins', 'All enterprise admins', 'All network admins', 'All admins of networks...', 'All admins of networks tagged...', 'Specific admins...', 'All admins' or 'All SAML admins'.",
                    },
                  ),
                ),
                values: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      "      If 'appliesTo' is set to one of 'Specific admins...', 'All admins of networks...' or 'All admins of networks tagged...', then you must specify this 'values' property to provide the set of\n      entities to apply the branding policy to. For 'Specific admins...', specify an array of admin IDs. For 'All admins of\n      networks...', specify an array of network IDs and/or configuration template IDs. For 'All admins of networks tagged...',\n      specify an array of tag names.\n",
                  }),
                ),
              },
              {
                description:
                  'Settings for describing which kinds of admins this policy applies to.',
              },
            ),
          ),
          helpSettings: Type.Optional(
            Type.Object(
              {
                helpTab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The Help tab, under which all support information resides. If this tab is hidden, no other 'Help' branding\n      customizations will be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                getHelpSubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> Get Help' subtab on which Cisco Meraki KB, Product Manuals, and Support/Case Information are displayed. Note\n      that if this subtab is hidden, branding customizations for the KB on 'Get help', Cisco Meraki product documentation,\n      and support contact info will not be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                communitySubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> Community' subtab which provides a link to Meraki Community. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                casesSubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> Cases' Dashboard subtab on which Cisco Meraki support cases for this organization can be managed. Can be one\n      of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                dataProtectionRequestsSubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> Data protection requests' Dashboard subtab on which requests to delete, restrict, or export end-user data can\n      be audited. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                getHelpSubtabKnowledgeBaseSearch: Type.Optional(
                  Type.String({
                    description:
                      "      The KB search box which appears on the Help page. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                  }),
                ),
                universalSearchKnowledgeBaseSearch: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The universal search box always visible on Dashboard will, by default, present results from the Meraki KB. This configures\n      whether these Meraki KB results should be returned. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                ciscoMerakiProductDocumentation: Type.Optional(
                  Type.String({
                    description:
                      "      The 'Product Manuals' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                  }),
                ),
                supportContactInfo: Type.Optional(
                  Type.String({
                    description:
                      "      The 'Contact Meraki Support' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                  }),
                ),
                newFeaturesSubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> New features' subtab where new Dashboard features are detailed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                firewallInfoSubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> Firewall info' subtab where necessary upstream firewall rules for communication to the Cisco Meraki cloud are\n      listed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                apiDocsSubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> API docs' subtab where a detailed description of the Dashboard API is listed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                hardwareReplacementsSubtab: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help -> Replacement info' subtab where important information regarding device replacements is detailed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                smForums: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'SM Forums' subtab which links to community-based support for Cisco Meraki Systems Manager. Only configurable for\n      organizations that contain Systems Manager networks. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
                helpWidget: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('default or inherit'),
                      Type.Literal('hide'),
                      Type.Literal('show'),
                    ],
                    {
                      description:
                        "      The 'Help Widget' is a support widget which provides access to live chat, documentation links, Sales contact info,\n      and other contact avenues to reach Meraki Support. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                    },
                  ),
                ),
              },
              {
                description:
                  "      Settings for describing the modifications to various Help page features. Each property in this object accepts one of\n      'default or inherit' (do not modify functionality), 'hide' (remove the section from Dashboard), or 'show' (always show\n      the section on Dashboard). Some properties in this object also accept custom HTML used to replace the section on\n      Dashboard; see the documentation for each property to see the allowed values.\n",
              },
            ),
          ),
          customLogo: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({ description: 'Whether or not there is a custom logo enabled.' }),
                ),
                image: Type.Optional(
                  Type.Object(
                    {
                      contents: Type.Optional(
                        Type.String({
                          description:
                            'The file contents (a base 64 encoded string) of your new logo.',
                        }),
                      ),
                      format: Type.Optional(
                        Type.Union(
                          [Type.Literal('gif'), Type.Literal('jpg'), Type.Literal('png')],
                          {
                            description:
                              "The format of the encoded contents.  Supported formats are 'png', 'gif', and jpg'.",
                          },
                        ),
                      ),
                    },
                    { description: 'Properties for setting the image.' },
                  ),
                ),
              },
              {
                description:
                  'Properties describing the custom logo attached to the branding policy.',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), brandingPolicyId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/boundaries/areas/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('query', Type.Object({ serials: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/boundaries/lines/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('query', Type.Object({ serials: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/customAnalytics/artifacts',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/camera/customAnalytics/artifacts',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.Optional(Type.String({ description: 'Unique name of the artifact' })) },
        { examples: [{ name: 'example' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/customAnalytics/artifacts/:artifactId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), artifactId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/camera/customAnalytics/artifacts/:artifactId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), artifactId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/detections/history/byBoundary/byInterval',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        boundaryIds: Type.Array(Type.String()),
        ranges: Type.Array(
          Type.Object({
            startTime: Type.String({ description: 'The range start time' }),
            endTime: Type.String({ description: 'The range end time' }),
            interval: Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          }),
        ),
        duration: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        boundaryTypes: Type.Optional(
          Type.Array(Type.Union([Type.Literal('person'), Type.Literal('vehicle')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/onboarding/statuses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/camera/onboarding/statuses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          serial: Type.Optional(Type.String({ description: 'Serial of camera' })),
          wirelessCredentialsSent: Type.Optional(
            Type.Boolean({ description: 'Note whether credentials were sent successfully' }),
          ),
        },
        { examples: [{ serial: 'Q234-ABCD-5678', wirelessCredentialsSent: true }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/permissions',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/permissions/:permissionScopeId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), permissionScopeId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/roles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/camera/roles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            description: 'The name of the new role. Must be unique. This parameter is required.',
          }),
          appliedOnDevices: Type.Optional(
            Type.Array(
              Type.Object({
                tag: Type.Optional(Type.String({ description: 'Device tag.' })),
                id: Type.Optional(Type.String({ description: 'Device id.' })),
                inNetworksWithTag: Type.Optional(Type.String({ description: 'Network tag scope' })),
                inNetworksWithId: Type.Optional(
                  Type.String({
                    description: 'Network ID scope. Legacy numeric IDs are also accepted.',
                  }),
                ),
                permissionScopeId: Type.String({ description: 'Permission scope id' }),
              }),
              { description: 'Device tag on which this specified permission is applied.' },
            ),
          ),
          appliedOnNetworks: Type.Optional(
            Type.Array(
              Type.Object({
                tag: Type.Optional(Type.String({ description: 'Network tag' })),
                id: Type.Optional(
                  Type.String({ description: 'Network ID. Legacy numeric IDs are also accepted.' }),
                ),
                permissionScopeId: Type.String({ description: 'Permission scope id' }),
              }),
              { description: 'Network tag on which this specified permission is applied.' },
            ),
          ),
          appliedOrgWide: Type.Optional(
            Type.Array(
              Type.Object({
                permissionScopeId: Type.String({ description: 'Permission scope id' }),
              }),
              { description: 'Permissions to be applied org wide.' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/roles/:roleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), roleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/camera/roles/:roleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), roleId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: 'The name of the new role. Must be unique.' }),
          ),
          appliedOnDevices: Type.Optional(
            Type.Array(
              Type.Object({
                tag: Type.Optional(Type.String({ description: 'Device tag.' })),
                id: Type.Optional(Type.String({ description: 'Device id.' })),
                inNetworksWithTag: Type.Optional(Type.String({ description: 'Network tag scope' })),
                inNetworksWithId: Type.Optional(
                  Type.String({
                    description: 'Network ID scope. Legacy numeric IDs are also accepted.',
                  }),
                ),
                permissionScopeId: Type.String({ description: 'Permission scope id' }),
              }),
              { description: 'Device tag on which this specified permission is applied.' },
            ),
          ),
          appliedOnNetworks: Type.Optional(
            Type.Array(
              Type.Object({
                tag: Type.Optional(Type.String({ description: 'Network tag' })),
                id: Type.Optional(
                  Type.String({ description: 'Network ID. Legacy numeric IDs are also accepted.' }),
                ),
                permissionScopeId: Type.String({ description: 'Permission scope id' }),
              }),
              { description: 'Network tag on which this specified permission is applied.' },
            ),
          ),
          appliedOrgWide: Type.Optional(
            Type.Array(
              Type.Object({
                permissionScopeId: Type.String({ description: 'Permission scope id' }),
              }),
              { description: 'Permissions to be applied org wide.' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/camera/roles/:roleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), roleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clients/usage/byNetwork/byCluster',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 3600,
                () => 'must be >= 3600',
              ),
              (value) => Number(value) <= 604800,
              () => 'must be <= 604800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        networkIds: Type.Optional(Type.Array(Type.String())),
        networkGroupIds: Type.Optional(Type.Array(Type.String())),
        clusterIds: Type.Optional(Type.Array(Type.String())),
        usageUnits: Type.Optional(
          Type.Union([
            Type.Literal('GB'),
            Type.Literal('KB'),
            Type.Literal('MB'),
            Type.Literal('TB'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/failover/targets',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        clusterIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/failover/targets/byCluster',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        clusterIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/networks/overviews',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        clusterIds: Type.Optional(Type.Array(Type.String())),
        siteIds: Type.Optional(Type.Array(Type.String())),
        networkIds: Type.Optional(Type.Array(Type.String())),
        tunnelingSources: Type.Optional(
          Type.Array(Type.Union([Type.Literal('configured'), Type.Literal('roaming')])),
        ),
        search: Type.Optional(Type.String()),
        sortBy: Type.Optional(
          Type.Union([
            Type.Literal('clients'),
            Type.Literal('clusterId'),
            Type.Literal('connections'),
            Type.Literal('name'),
            Type.Literal('networkId'),
            Type.Literal('siteName'),
            Type.Literal('ssids'),
          ]),
        ),
        sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/campusGateway/clusters/provision',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          clusterId: Type.String({ description: 'ID of the cluster to be provisioned' }),
          network: Type.Object(
            { id: Type.String({ description: 'ID of the network to be provisioned' }) },
            { description: 'Network to be provisioned' },
          ),
          name: Type.String({ description: 'Name of the new cluster' }),
          uplinks: Type.Array(
            Type.Object({
              interface: Type.String({
                description: 'Interface identifier, should be set to man1',
              }),
              vlan: Type.Integer({ description: 'VLAN ID of the interface' }),
              addresses: Type.Array(
                Type.Object({
                  assignmentMode: Type.Union([Type.Literal('dynamic'), Type.Literal('static')], {
                    description: 'Assignment mode of the interface',
                  }),
                  protocol: Type.Optional(
                    Type.Literal('ipv4', {
                      description: 'Protocol of the interface when assignment mode is static',
                    }),
                  ),
                  gateway: Type.Optional(
                    Type.String({
                      description: 'Gateway of the interface when assignment mode is static',
                    }),
                  ),
                  subnetMask: Type.Optional(
                    Type.String({
                      description: 'Subnet mask of the interface when assignment mode is static',
                    }),
                  ),
                }),
                { description: 'Addresses of the interface' },
              ),
            }),
            { description: 'Uplink interface settings of the cluster' },
          ),
          tunnels: Type.Array(
            Type.Object({
              uplink: Type.Optional(
                Type.Object(
                  { interface: Type.String({ description: 'Uplink interface identifier' }) },
                  { description: 'Uplink interface details if uplink is reused as tunnel' },
                ),
              ),
              interface: Type.Optional(
                Type.String({
                  description:
                    "Interface identifier, should be set to tun1. Specify this interface only if uplink isn't reused as tunnel",
                }),
              ),
              vlan: Type.Optional(Type.Integer({ description: 'VLAN ID of the interface' })),
              addresses: Type.Optional(
                Type.Array(
                  Type.Object({
                    protocol: Type.Literal('ipv4', { description: 'Protocol of the interface' }),
                    gateway: Type.String({ description: 'Gateway of the interface' }),
                    subnetMask: Type.String({ description: 'Subnet mask of the interface' }),
                  }),
                  { description: 'Addresses of the interface' },
                ),
              ),
            }),
            {
              description:
                'Tunnel interface settings of the cluster: Reuse uplink or specify tunnel interface',
            },
          ),
          nameservers: Type.Object(
            {
              addresses: Type.Array(Type.String(), { description: 'Addresses of the nameservers' }),
            },
            { description: 'Nameservers of the cluster' },
          ),
          portChannels: Type.Array(
            Type.Object({
              id: Type.Optional(
                Type.String({
                  description:
                    'ID of the port channel(If not specified, system will create Port Channel)',
                }),
              ),
              name: Type.String({ description: 'Name of the port channel' }),
              vlan: Type.Integer({ description: 'VLAN ID of the port channel' }),
              allowedVlans: Type.String({ description: 'Allowed VLANs of the port channel' }),
            }),
            { description: 'Port channel settings of the cluster' },
          ),
          devices: Type.Optional(
            Type.Array(
              Type.Object({
                serial: Type.String({ description: 'Serial of the device' }),
                uplinks: Type.Optional(
                  Type.Array(
                    Type.Object({
                      interface: Type.String({ description: 'Uplink interface name' }),
                      addresses: Type.Array(
                        Type.Object({
                          protocol: Type.Literal('ipv4', {
                            description: 'Protocol of the interface',
                          }),
                          address: Type.String({ description: 'IP address of the interface' }),
                        }),
                        { description: 'Uplink IP addresses of the device' },
                      ),
                    }),
                    {
                      description:
                        'Uplink settings of the device when uplink assignment mode of cluster is static',
                    },
                  ),
                ),
                tunnels: Type.Optional(
                  Type.Array(
                    Type.Object({
                      interface: Type.String({ description: 'Tunnel interface name' }),
                      addresses: Type.Array(
                        Type.Object({
                          protocol: Type.Literal('ipv4', {
                            description: 'Protocol of the interface',
                          }),
                          address: Type.String({ description: 'IP address of the interface' }),
                        }),
                        { description: 'Tunnel IP addresses of the device' },
                      ),
                    }),
                    {
                      description:
                        'Tunnel settings of the device when tunnel interface of cluster is specified',
                    },
                  ),
                ),
              }),
              { description: 'Devices to be added to the cluster' },
            ),
          ),
          failover: Type.Optional(
            Type.Object(
              {
                targets: Type.Optional(
                  Type.Array(
                    Type.Object({
                      clusterId: Type.String({ description: 'ID of the failover target cluster' }),
                      priority: Type.Optional(
                        Type.Literal(1, { description: 'Priority of the failover target cluster' }),
                      ),
                    }),
                    { description: 'Failover targets for the cluster' },
                  ),
                ),
              },
              { description: 'Failover targets for the cluster' },
            ),
          ),
          notes: Type.Optional(
            Type.String({
              description: 'Notes about cluster with max size of 511 characters allowed',
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/ssids',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        clusterIds: Type.Optional(Type.Array(Type.String())),
        networkIds: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
        sortBy: Type.Optional(
          Type.Union([
            Type.Literal('clusterId'),
            Type.Literal('name'),
            Type.Literal('networkId'),
            Type.Literal('ssidId'),
          ]),
        ),
        sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/tunnelable',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        fromNetworkIds: Type.Array(Type.String()),
        excludeSsidNumbers: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/campusGateway/clusters/tunneling/batchUpdate',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Object({
              cluster: Type.Object(
                { id: Type.String({ description: 'Cluster ID' }) },
                { description: 'MCG cluster information' },
              ),
              network: Type.Object(
                { id: Type.String({ description: 'Network ID' }) },
                { description: 'Network information' },
              ),
              data: Type.Object(
                {
                  encryption: Type.Object(
                    {
                      enabled: Type.Boolean({
                        description: 'Whether or not tunnel traffic should be encrypted',
                      }),
                    },
                    { description: 'Encryption settings of the data plane to be configured' },
                  ),
                },
                { description: 'Attributes related to the data plane' },
              ),
            }),
            { description: 'MCG cluster-network tunnel settings' },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/tunneling/byCluster/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        clusterIds: Type.Optional(Type.Array(Type.String())),
        dataEncryptionEnabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        networkIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/connections',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        campusGatewaySerials: Type.Optional(Type.Array(Type.String())),
        campusGatewayClusterIds: Type.Optional(Type.Array(Type.String())),
        campusGatewayTunnelStatuses: Type.Optional(Type.Array(Type.String())),
        campusGatewayPriorities: Type.Optional(
          Type.Array(Type.Union([Type.Literal(0), Type.Literal(1)])),
        ),
        search: Type.Optional(Type.String()),
        models: Type.Optional(Type.Array(Type.String())),
        dataEncryptionStatuses: Type.Optional(
          Type.Array(Type.Union([Type.Literal('down'), Type.Literal('up')])),
        ),
        sortBy: Type.Optional(
          Type.Union([
            Type.Literal('clients'),
            Type.Literal('dataEncryption'),
            Type.Literal('interfaces'),
            Type.Literal('name'),
            Type.Literal('networkName'),
            Type.Literal('serial'),
            Type.Literal('status'),
          ]),
        ),
        sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/connections/overview',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        campusGatewaySerials: Type.Optional(Type.Array(Type.String())),
        campusGatewayClusterIds: Type.Optional(Type.Array(Type.String())),
        campusGatewayTunnelStatuses: Type.Optional(Type.Array(Type.String())),
        campusGatewayPriorities: Type.Optional(
          Type.Array(Type.Union([Type.Literal(0), Type.Literal(1)])),
        ),
        search: Type.Optional(Type.String()),
        models: Type.Optional(Type.Array(Type.String())),
        dataEncryptionStatuses: Type.Optional(
          Type.Array(Type.Union([Type.Literal('down'), Type.Literal('up')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/devices/system/cpu/load',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/devices/uplinks/localOverrides/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/inventory',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('query', Type.Object({ eids: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/inventory/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          status: Type.Optional(Type.String({ description: 'Status the eSIM will be updated to' })),
        },
        { examples: [{ status: 'activated' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        accountIds: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          accountId: Type.String({ description: 'Service provider account ID' }),
          apiKey: Type.String({ description: 'Service provider account API key' }),
          serviceProvider: Type.Object(
            { name: Type.String({ description: 'Service provider name' }) },
            { description: 'Service Provider information' },
          ),
          title: Type.String({ description: 'Service provider account name' }),
          username: Type.String({ description: 'Service provider account username' }),
        },
        {
          examples: [
            {
              accountId: '0987654321',
              apiKey: 'foobarfoobarfoobarfoobarfoobarfoobar',
              serviceProvider: { name: 'ATT' },
              title: 'My AT&T account',
              username: 'MerakiUser',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/communicationPlans',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('query', Type.Object({ accountIds: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/ratePlans',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('query', Type.Object({ accountIds: Type.Array(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/:accountId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), accountId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          title: Type.Optional(
            Type.String({ description: 'Service provider account name used on the Meraki UI' }),
          ),
          apiKey: Type.Optional(Type.String({ description: 'Service provider account API key' })),
        },
        {
          examples: [{ title: 'My AT&T account', apiKey: 'foobarfoobarfoobarfoobarfoobarfoobar' }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/:accountId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), accountId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/cellularGateway/esims/swap',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          swaps: Type.Array(
            Type.Object({
              eid: Type.String({ description: 'eSIM EID' }),
              target: Type.Optional(
                Type.Object(
                  {
                    accountId: Type.String({
                      description:
                        'ID of the target account; can be the account currently tied to the eSIM',
                    }),
                    communicationPlan: Type.String({
                      description: 'Name of the target communication plan',
                    }),
                    ratePlan: Type.String({ description: 'Name of the target rate plan' }),
                  },
                  { description: 'Target Profile attributes' },
                ),
              ),
            }),
            { description: 'Each object represents a swap for one eSIM' },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/swap/:id',
    tbValidator('param', Type.Object({ id: Type.String(), organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/uplink/statuses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        iccids: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/authorities',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        authorityIds: Type.Optional(Type.Array(Type.String())),
        sortBy: Type.Optional(
          Type.Union([
            Type.Literal('authorityId'),
            Type.Literal('featureType'),
            Type.Literal('status'),
          ]),
        ),
        direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        includeChain: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/certificates/authorities',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          authorityId: Type.String({
            description:
              'ID of the certificate authority to trust. The CA must currently be untrusted.',
          }),
        },
        { examples: [{ authorityId: '5409' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/certificates/authorities',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          featureType: Type.String({
            description: 'Feature this CA serves (e.g., radsec, openroaming, zigbee)',
          }),
        },
        { examples: [{ featureType: 'radsec' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/certificates/authorities',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          authorityId: Type.String({ description: 'ID of the certificate authority to delete' }),
          name: Type.String({ description: 'Certificate authority name' }),
        },
        { examples: [{ authorityId: '5409', name: 'radsec-123' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/authorities/jobs/:jobId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), jobId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/certificates/authorities/revoke',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          authorityId: Type.String({
            description: 'ID of the feature certificate authority to revoke',
          }),
        },
        { examples: [{ authorityId: '5409' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/revocationLists',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ certificateAuthorityIds: Type.Optional(Type.Array(Type.String())) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/claim',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          orders: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The numbers of the orders that should be claimed',
            }),
          ),
          serials: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The serials of the devices that should be claimed',
            }),
          ),
          licenses: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.String({ description: 'The key of the license' }),
                mode: Type.Optional(
                  Type.Union([Type.Literal('addDevices'), Type.Literal('renew')], {
                    description:
                      "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
                  }),
                ),
              }),
              { description: 'The licenses that should be claimed' },
            ),
          ),
        },
        {
          examples: [
            {
              orders: ['4CXXXXXXX'],
              serials: ['Q234-ABCD-5678'],
              licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/clients/bandwidthUsageHistory',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkTag: Type.Optional(Type.String()),
        deviceTag: Type.Optional(Type.String()),
        ssidName: Type.Optional(Type.String()),
        usageUplink: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 16070400,
              () => 'must be <= 16070400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/clients/overview',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/clients/search',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        mac: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/clone',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.String({ description: 'The name of the new organization' }) },
        { examples: [{ name: 'My organization' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/configTemplates',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'The name of the configuration template' }),
          timeZone: Type.Optional(
            Type.String({
              description:
                "The timezone of the configuration template. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article</a>. Not applicable if copying from existing network or template",
            }),
          ),
          copyFromNetworkId: Type.Optional(
            Type.String({
              description: 'The ID of the network or config template to copy configuration from',
            }),
          ),
        },
        {
          examples: [
            {
              name: 'My config template',
              timeZone: 'America/Los_Angeles',
              copyFromNetworkId: 'N_24329156',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), configTemplateId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), configTemplateId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: 'The name of the configuration template' }),
          ),
          timeZone: Type.Optional(
            Type.String({
              description:
                "The timezone of the configuration template. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            }),
          ),
        },
        { examples: [{ name: 'My config template', timeZone: 'America/Los_Angeles' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), configTemplateId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), configTemplateId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String(),
        configTemplateId: Type.String(),
        profileId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports/:portId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String(),
        configTemplateId: Type.String(),
        profileId: Type.String(),
        portId: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports/:portId',
    tbValidator(
      'param',
      Type.Object({
        organizationId: Type.String(),
        configTemplateId: Type.String(),
        profileId: Type.String(),
        portId: Type.String(),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The name of the switch template port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
              }),
              Type.Null(),
            ]),
          ),
          tags: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The list of tags of the switch template port.',
            }),
          ),
          enabled: Type.Optional(
            Type.Boolean({ description: 'The status of the switch template port.' }),
          ),
          poeEnabled: Type.Optional(
            Type.Boolean({ description: 'The PoE status of the switch template port.' }),
          ),
          perpetualPoe: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether Perpetual PoE is enabled on the switch template port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                  }),
                ),
              },
              { description: 'Perpetual PoE settings for the switch template port.' },
            ),
          ),
          fastPoe: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Whether Fast PoE is enabled on the switch template port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                  }),
                ),
              },
              { description: 'Fast PoE settings for the switch template port.' },
            ),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('access'),
                Type.Literal('dad'),
                Type.Literal('routed'),
                Type.Literal('stack'),
                Type.Literal('svl'),
                Type.Literal('trunk'),
              ],
              {
                description:
                  "The type of the switch template port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
              },
            ),
          ),
          vlan: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The VLAN of the switch template port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
              }),
              Type.Null(),
            ]),
          ),
          voiceVlan: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The voice VLAN of the switch template port. Only applicable to access ports.',
              }),
              Type.Null(),
            ]),
          ),
          allowedVlans: Type.Optional(
            Type.String({
              description:
                'The VLANs allowed on the switch template port. Only applicable to trunk ports.',
            }),
          ),
          isolationEnabled: Type.Optional(
            Type.Boolean({ description: 'The isolation status of the switch template port.' }),
          ),
          rstpEnabled: Type.Optional(
            Type.Boolean({ description: 'The rapid spanning tree protocol status.' }),
          ),
          stpGuard: Type.Optional(
            Type.Union(
              [
                Type.Literal('bpdu guard'),
                Type.Literal('disabled'),
                Type.Literal('loop guard'),
                Type.Literal('root guard'),
              ],
              {
                description:
                  "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
              },
            ),
          ),
          stpPortFastTrunk: Type.Optional(
            Type.Boolean({
              description: 'The state of STP PortFast Trunk on the switch template port.',
            }),
          ),
          linkNegotiation: Type.Optional(
            Type.String({ description: 'The link speed for the switch template port.' }),
          ),
          portScheduleId: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the port schedule. A value of null will clear the port schedule.',
              }),
              Type.Null(),
            ]),
          ),
          udld: Type.Optional(
            Type.Union([Type.Literal('Alert only'), Type.Literal('Enforce')], {
              description:
                'The action to take when Unidirectional Link is detected (Alert only, Enforce). Default configuration is Alert only.',
            }),
          ),
          accessPolicyType: Type.Optional(
            Type.Union(
              [
                Type.Literal('Custom access policy'),
                Type.Literal('MAC allow list'),
                Type.Literal('Open'),
                Type.Literal('Sticky MAC allow list'),
              ],
              {
                description:
                  "The type of the access policy of the switch template port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
              },
            ),
          ),
          accessPolicyNumber: Type.Optional(
            Type.Integer({
              description:
                "The number of a custom access policy to configure on the switch template port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
            }),
          ),
          macAllowList: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
            }),
          ),
          macWhitelistLimit: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
              }),
              Type.Null(),
            ]),
          ),
          stickyMacAllowList: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            }),
          ),
          stickyMacAllowListLimit: Type.Optional(
            Type.Integer({
              description:
                "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            }),
          ),
          stormControlEnabled: Type.Optional(
            Type.Boolean({ description: 'The storm control status of the switch template port.' }),
          ),
          flexibleStackingEnabled: Type.Optional(
            Type.Boolean({
              description:
                'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
            }),
          ),
          daiTrusted: Type.Optional(
            Type.Boolean({
              description:
                'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
            }),
          ),
          profile: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description:
                      "When enabled, override this port's configuration with a port profile.",
                  }),
                ),
                id: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        "When enabled, the ID of the port profile used to override the port's configuration.",
                    }),
                    Type.Null(),
                  ]),
                ),
                iname: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'When enabled, the IName of the profile.' }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'Profile attributes' },
            ),
          ),
          dot3az: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'The Energy Efficient Ethernet status of the switch template port.',
                  }),
                ),
              },
              { description: 'dot3az settings for the port' },
            ),
          ),
          highSpeed: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({ description: 'Whether the high-speed logical port is enabled.' }),
                ),
              },
              { description: 'High speed port enablement settings for a high-speed logical port.' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configurationChanges',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 31536000,
              () => 'must be <= 31536000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkId: Type.Optional(Type.String()),
        adminId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        configurationUpdatedAfter: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        productTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appliance'),
              Type.Literal('camera'),
              Type.Literal('campusGateway'),
              Type.Literal('cellularGateway'),
              Type.Literal('secureConnect'),
              Type.Literal('sensor'),
              Type.Literal('switch'),
              Type.Literal('systemsManager'),
              Type.Literal('wireless'),
              Type.Literal('wirelessController'),
            ]),
          ),
        ),
        tags: Type.Optional(Type.Array(Type.String())),
        tagsFilterType: Type.Optional(
          Type.Union([Type.Literal('withAllTags'), Type.Literal('withAnyTags')]),
        ),
        name: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        serial: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        macs: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        sensorMetrics: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apparentPower'),
              Type.Literal('battery'),
              Type.Literal('button'),
              Type.Literal('co2'),
              Type.Literal('current'),
              Type.Literal('door'),
              Type.Literal('downstreamPower'),
              Type.Literal('energy'),
              Type.Literal('frequency'),
              Type.Literal('humidity'),
              Type.Literal('indoorAirQuality'),
              Type.Literal('noise'),
              Type.Literal('pm25'),
              Type.Literal('powerFactor'),
              Type.Literal('realPower'),
              Type.Literal('remoteLockoutSwitch'),
              Type.Literal('temperature'),
              Type.Literal('tvoc'),
              Type.Literal('voltage'),
              Type.Literal('water'),
            ]),
          ),
        ),
        sensorAlertProfileIds: Type.Optional(Type.Array(Type.String())),
        models: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/availabilities',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        productTypes: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        tags: Type.Optional(Type.Array(Type.String())),
        tagsFilterType: Type.Optional(
          Type.Union([Type.Literal('withAllTags'), Type.Literal('withAnyTags')]),
        ),
        statuses: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alerting'),
              Type.Literal('dormant'),
              Type.Literal('offline'),
              Type.Literal('online'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/availabilities/changeHistory',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        serials: Type.Optional(Type.Array(Type.String())),
        productTypes: Type.Optional(Type.Array(Type.String())),
        networkIds: Type.Optional(Type.Array(Type.String())),
        statuses: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alerting'),
              Type.Literal('dormant'),
              Type.Literal('offline'),
              Type.Literal('online'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/devices',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        includeAssigned: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includedSerials: Type.Optional(Type.Array(Type.String())),
        excludedSerials: Type.Optional(Type.Array(Type.String())),
        includedProfileIds: Type.Optional(Type.Array(Type.String())),
        excludedProfileIds: Type.Optional(Type.Array(Type.String())),
        deviceTypes: Type.Optional(Type.Array(Type.String())),
        slots: Type.Optional(
          Type.Array(
            Type.Union([Type.Literal('esim'), Type.Literal('sim1'), Type.Literal('sim2')]),
          ),
        ),
        name: Type.Optional(Type.String()),
        serials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/profiles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        profileIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            description: 'Name of the profile to be added. This must be unique.',
          }),
          description: Type.String({ description: 'Description of the profile to be added.' }),
          rules: Type.Array(
            Type.Object({
              slot: Type.Union([Type.Literal('esim'), Type.Literal('sim1'), Type.Literal('sim2')], {
                description:
                  "The logical SIM identifier that the rule is applied to. One of: 'sim1', 'sim2', or 'esim'. Devices included in this group must have an active card/profile with the defined SIM slot in order to use this rule.",
              }),
              uplink: Type.Object(
                {
                  priority: Type.Union([Type.Literal(1), Type.Literal(2)], {
                    description:
                      'The uplink priority for this rule. One of: 1 or 2, where 1 is the highest priority.',
                  }),
                  isPreferred: Type.Boolean({
                    description:
                      'Whether this uplink is the preferred one to use once all rules have been exhausted.',
                  }),
                },
                { description: 'Configuration for the uplink governed by this rule.' },
              ),
              cap: Type.Object(
                {
                  value: Type.Integer({
                    minimum: 1,
                    maximum: 1024000,
                    description:
                      'The total bandwidth available for the specified term in megabytes.',
                  }),
                  threshold: Type.Optional(
                    Type.Number({
                      minimum: 0.01,
                      maximum: 1,
                      description:
                        'The data usage threshold at which the rule should be triggered. This is expressed as a float between 0.01 and 1.0 (where 0.01 is equal to 1% of total and 1.0 is equal to 100%). By default this will be 1.0.',
                    }),
                  ),
                  term: Type.Object(
                    {
                      resets: Type.Union(
                        [Type.Literal('daily'), Type.Literal('monthly'), Type.Literal('weekly')],
                        {
                          description:
                            "How often the device resets the aggregated data count. One of: 'daily', 'weekly', or 'monthly'.",
                        },
                      ),
                      starts: Type.Object(
                        {
                          hourOfDay: Type.Optional(
                            Type.Integer({
                              minimum: 0,
                              maximum: 23,
                              description:
                                'When the data usage term is to be reset daily, the hour the accounted bandwidth usage for the term should be reset. This can be between 0 and 23 (where 0 is 0:00 GMT and 23 is 23:00 GMT).',
                            }),
                          ),
                          dayOfWeek: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('fri'),
                                Type.Literal('mon'),
                                Type.Literal('sat'),
                                Type.Literal('sun'),
                                Type.Literal('thu'),
                                Type.Literal('tue'),
                                Type.Literal('wed'),
                              ],
                              {
                                description:
                                  "When the data usage term resets weekly, the day of week that the accounted bandwidth usage should reset. Uses the lowercase three-letter weekday abbreviation: 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', or 'sun'. Requests are normalized case-insensitively to this form.",
                              },
                            ),
                          ),
                          dayOfMonth: Type.Optional(
                            Type.Integer({
                              minimum: 1,
                              maximum: 31,
                              description:
                                'When the data usage term is to be reset monthly, the day of month that the accounted bandwidth usage for the term should be reset. This can be between 1 and 31 (months that have a number of days less than the value for dayOfMonth will begin on the last day of the month).',
                            }),
                          ),
                        },
                        {
                          description:
                            "The reset point for the selected term. Exactly one of the nested values must be set depending on the selected reset frequency. Use 'hourOfDay' for a daily reset, 'dayOfWeek' for a weekly reset, and 'dayOfMonth' for a monthly reset.",
                        },
                      ),
                    },
                    {
                      description:
                        'The data usage term configuration that determines when the aggregated data count resets on the device.',
                    },
                  ),
                },
                { description: 'The data cap values to be set with this rule.' },
              ),
              actions: Type.Optional(
                Type.Array(
                  Type.Object({
                    type: Type.Optional(
                      Type.Union([Type.Literal('failover'), Type.Literal('send_message')], {
                        description:
                          "The type of action to be undertaken. One of: 'send_message' or 'failover'.",
                      }),
                    ),
                  }),
                  {
                    description:
                      'The defined actions that will occur when the profile rule is triggered. No more than two actions may be defined for a rule.',
                  },
                ),
              ),
            }),
            {
              description:
                'The rules associated with this profile. At least one rule and no more than two rules may be defined for a profile.',
            },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        profileIds: Type.Optional(Type.Array(Type.String(), { maxItems: 1000 })),
        serials: Type.Optional(Type.Array(Type.String(), { maxItems: 1000 })),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments/batchCreate',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Object({
              profile: Type.Object(
                {
                  id: Type.String({
                    description: 'ID of the profile to be assigned to the device',
                  }),
                },
                { description: 'Profile to assign to the device' },
              ),
              device: Type.Object(
                {
                  serial: Type.String({
                    description: 'Serial of the device to be assigned to the profile',
                  }),
                },
                { description: 'Device to assign to the profile' },
              ),
            }),
            { maxItems: 100, description: 'List of device-to-profile assignments to create.' },
          ),
        },
        {
          examples: [{ items: [{ profile: { id: '42' }, device: { serial: 'Q234-ABCD-5678' } }] }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments/bulkDelete',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Object({
              profile: Type.Object(
                {
                  id: Type.String({
                    description: 'ID of the profile to be unassigned from the device',
                  }),
                },
                { description: 'Profile to unassign from the device' },
              ),
              device: Type.Object(
                {
                  serial: Type.String({
                    description: 'Serial of the device to be unassigned from the profile',
                  }),
                },
                { description: 'Device to unassign from the profile' },
              ),
            }),
            { maxItems: 100, description: 'List of device-to-profile assignments to remove.' },
          ),
        },
        {
          examples: [{ items: [{ profile: { id: '42' }, device: { serial: 'Q234-ABCD-5678' } }] }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/devices/cellular/data/profiles/:profileId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), profileId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          profileId: Type.Optional(Type.String({ description: 'ID of the profile.' })),
          description: Type.Optional(
            Type.String({ description: 'New description of the profile.' }),
          ),
          rules: Type.Array(
            Type.Object({
              slot: Type.Union([Type.Literal('esim'), Type.Literal('sim1'), Type.Literal('sim2')], {
                description:
                  "The logical SIM identifier that the rule is applied to. One of: 'sim1', 'sim2', or 'esim'. Devices included in this group must have an active card/profile with the defined SIM slot in order to use this rule.",
              }),
              uplink: Type.Object(
                {
                  priority: Type.Union([Type.Literal(1), Type.Literal(2)], {
                    description:
                      'The uplink priority for this rule. One of: 1 or 2, where 1 is the highest priority.',
                  }),
                  isPreferred: Type.Boolean({
                    description:
                      'Whether this uplink is the preferred one to use once all rules have been exhausted.',
                  }),
                },
                { description: 'Configuration for the uplink governed by this rule.' },
              ),
              cap: Type.Object(
                {
                  value: Type.Integer({
                    minimum: 1,
                    maximum: 1024000,
                    description:
                      'The total bandwidth available for the specified term in megabytes.',
                  }),
                  threshold: Type.Optional(
                    Type.Number({
                      minimum: 0.01,
                      maximum: 1,
                      description:
                        'The data usage threshold at which the rule should be triggered. This is expressed as a float between 0.01 and 1.0 (where 0.01 is equal to 1% of total and 1.0 is equal to 100%). By default this will be 1.0.',
                    }),
                  ),
                  term: Type.Object(
                    {
                      resets: Type.Union(
                        [Type.Literal('daily'), Type.Literal('monthly'), Type.Literal('weekly')],
                        {
                          description:
                            "How often the device resets the aggregated data count. One of: 'daily', 'weekly', or 'monthly'.",
                        },
                      ),
                      starts: Type.Object(
                        {
                          hourOfDay: Type.Optional(
                            Type.Integer({
                              minimum: 0,
                              maximum: 23,
                              description:
                                'When the data usage term is to be reset daily, the hour the accounted bandwidth usage for the term should be reset. This can be between 0 and 23 (where 0 is 0:00 GMT and 23 is 23:00 GMT).',
                            }),
                          ),
                          dayOfWeek: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('fri'),
                                Type.Literal('mon'),
                                Type.Literal('sat'),
                                Type.Literal('sun'),
                                Type.Literal('thu'),
                                Type.Literal('tue'),
                                Type.Literal('wed'),
                              ],
                              {
                                description:
                                  "When the data usage term resets weekly, the day of week that the accounted bandwidth usage should reset. Uses the lowercase three-letter weekday abbreviation: 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', or 'sun'. Requests are normalized case-insensitively to this form.",
                              },
                            ),
                          ),
                          dayOfMonth: Type.Optional(
                            Type.Integer({
                              minimum: 1,
                              maximum: 31,
                              description:
                                'When the data usage term is to be reset monthly, the day of month that the accounted bandwidth usage for the term should be reset. This can be between 1 and 31 (months that have a number of days less than the value for dayOfMonth will begin on the last day of the month).',
                            }),
                          ),
                        },
                        {
                          description:
                            "The reset point for the selected term. Exactly one of the nested values must be set depending on the selected reset frequency. Use 'hourOfDay' for a daily reset, 'dayOfWeek' for a weekly reset, and 'dayOfMonth' for a monthly reset.",
                        },
                      ),
                    },
                    {
                      description:
                        'The data usage term configuration that determines when the aggregated data count resets on the device.',
                    },
                  ),
                },
                { description: 'The data cap values to be set with this rule.' },
              ),
              actions: Type.Optional(
                Type.Array(
                  Type.Object({
                    type: Type.Optional(
                      Type.Union([Type.Literal('failover'), Type.Literal('send_message')], {
                        description:
                          "The type of action to be undertaken. One of: 'send_message' or 'failover'.",
                      }),
                    ),
                  }),
                  {
                    description:
                      'The defined actions that will occur when the profile rule is triggered. No more than two actions may be defined for a rule.',
                  },
                ),
              ),
            }),
            {
              description:
                'The rules associated with this profile. At least one rule and no more than two rules may be defined for a profile.',
            },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/devices/cellular/data/profiles/:profileId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), profileId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/usage/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String(), { maxItems: 1000 })),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/usage/history/byDevice/byInterval',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Array(Type.String(), { maxItems: 10 }),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        interval: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/geolocations',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/uplinks/bands/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/uplinks/towers/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/certificates',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        featureTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('openroaming'),
              Type.Literal('radsec'),
              Type.Literal('zigbee'),
            ]),
          ),
        ),
        sortBy: Type.Optional(
          Type.Union([
            Type.Literal('authorityId'),
            Type.Literal('featureType'),
            Type.Literal('status'),
          ]),
        ),
        direction: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/controller/migrations',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        networkIds: Type.Optional(Type.Array(Type.String())),
        target: Type.Optional(Type.Literal('wirelessController')),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/controller/migrations',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          serials: Type.Array(Type.String(), {
            description: 'A list of Meraki Serials to migrate',
          }),
          target: Type.Literal('wirelessController', {
            description: 'The controller or management mode to which the devices will be migrated',
          }),
        },
        { examples: [{ serials: ['QABC-DEFG-HIJK'], target: 'wirelessController' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/details/bulkUpdate',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          serials: Type.Array(Type.String(), {
            description: 'A list of serials of devices to update',
          }),
          details: Type.Array(
            Type.Object({
              name: Type.String({ description: 'Name of device detail' }),
              value: Type.Optional(Type.String({ description: 'Value of device detail' })),
            }),
            { description: 'An array of details' },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/overview/byModel',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        models: Type.Optional(Type.Array(Type.String())),
        networkIds: Type.Optional(Type.Array(Type.String())),
        productTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appliance'),
              Type.Literal('camera'),
              Type.Literal('campusGateway'),
              Type.Literal('cellularGateway'),
              Type.Literal('secureConnect'),
              Type.Literal('sensor'),
              Type.Literal('switch'),
              Type.Literal('systemsManager'),
              Type.Literal('wireless'),
              Type.Literal('wirelessController'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/packetCapture/captures',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        captureIds: Type.Optional(Type.Array(Type.String())),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        process: Type.Optional(Type.Array(Type.String())),
        captureStatus: Type.Optional(Type.Array(Type.String())),
        name: Type.Optional(Type.Array(Type.String())),
        clientMac: Type.Optional(Type.Array(Type.String())),
        notes: Type.Optional(Type.String()),
        deviceName: Type.Optional(Type.String()),
        adminName: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 31536000,
              () => 'must be <= 31536000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          serials: Type.Array(Type.String(), { description: 'The serial(s) of the device(s)' }),
          name: Type.String({ description: 'Name of packet capture file' }),
          outputType: Type.Optional(
            Type.String({
              description:
                'Output type of packet capture file. Possible values: text, pcap, cloudshark, or upload_to_cloud',
            }),
          ),
          destination: Type.Optional(
            Type.String({
              description: 'Destination of packet capture file. Possible values: [upload_to_cloud]',
            }),
          ),
          ports: Type.Optional(
            Type.String({ description: 'Ports of packet capture file, comma-separated' }),
          ),
          notes: Type.Optional(
            Type.String({ description: 'Reason for taking the packet capture' }),
          ),
          duration: Type.Optional(
            Type.Integer({ description: 'Duration in seconds of packet capture' }),
          ),
          filterExpression: Type.Optional(
            Type.String({ description: 'Filter expression for packet capture' }),
          ),
          interface: Type.Optional(Type.String({ description: 'Interface of the device' })),
          advanced: Type.Optional(
            Type.Object(
              {
                physicalInterfaceDirection: Type.Optional(
                  Type.Union([Type.Literal('both'), Type.Literal('in'), Type.Literal('out')], {
                    description: 'Direction for physical interface capture',
                  }),
                ),
                controlPlaneDirection: Type.Optional(
                  Type.Union([Type.Literal('both'), Type.Literal('in'), Type.Literal('out')], {
                    description: 'Direction for control plane capture',
                  }),
                ),
                innerFilterMacs: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Inner MAC address filter for tunneled traffic (up to 5 MAC addresses for Campus Gateway devices)',
                  }),
                ),
                bufferFiles: Type.Optional(
                  Type.Integer({
                    description:
                      'Number of buffer files for circular buffer capture (1-5 for Campus Gateway devices)',
                  }),
                ),
                maxFilesize: Type.Optional(
                  Type.Integer({
                    description:
                      'Maximum file size in megabytes (MB). Range: 1-100 MB when bufferFiles=1, 1-500 MB when bufferFiles=2-5',
                  }),
                ),
                captureType: Type.Optional(
                  Type.String({
                    description: 'Type of capture. Possible values: linear (default), circular',
                  }),
                ),
                packetsPerSecond: Type.Optional(
                  Type.Integer({
                    description: 'Packets per second limit for Campus Gateway devices (1-1000000).',
                  }),
                ),
              },
              {
                description:
                  'Advanced filters for IOSXE devices (supported for Campus Gateway devices only)',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/bulkCreate',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          devices: Type.Array(
            Type.Object({
              serial: Type.Optional(
                Type.String({ description: 'Serial of the devices to schedule packet capture' }),
              ),
              switchports: Type.Optional(Type.String({ description: 'switchports to capture' })),
              interface: Type.Optional(Type.String({ description: 'interfaces to capture' })),
            }),
            { description: 'Device details (maximum of 20 devices allowed)' },
          ),
          notes: Type.Optional(Type.String({ description: 'Reason for capture' })),
          duration: Type.Optional(
            Type.Integer({ description: 'Duration of the capture in seconds' }),
          ),
          filterExpression: Type.Optional(
            Type.String({ description: 'Filter expression for the capture' }),
          ),
          name: Type.String({ description: 'Name of packet capture file' }),
          advanced: Type.Optional(
            Type.Object(
              {
                physicalInterfaceDirection: Type.Optional(
                  Type.Union([Type.Literal('both'), Type.Literal('in'), Type.Literal('out')], {
                    description: 'Direction for physical interface capture',
                  }),
                ),
                controlPlaneDirection: Type.Optional(
                  Type.Union([Type.Literal('both'), Type.Literal('in'), Type.Literal('out')], {
                    description: 'Direction for control plane capture',
                  }),
                ),
                innerFilterMac: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Inner MAC address filter for tunneled traffic (up to 5 MAC addresses for Campus Gateway devices)',
                  }),
                ),
                bufferFiles: Type.Optional(
                  Type.Integer({
                    description:
                      'Number of buffer files for circular buffer capture (1-5 for Campus Gateway devices)',
                  }),
                ),
                maxFilesize: Type.Optional(
                  Type.Integer({
                    description:
                      'Maximum file size in megabytes (MB). Range: 1-100 MB when bufferFiles=1, 1-500 MB when bufferFiles=2-5',
                  }),
                ),
                captureType: Type.Optional(
                  Type.String({
                    description: 'Type of capture. Possible values: linear (default), circular',
                  }),
                ),
              },
              { description: 'Advanced capture options (optional)' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/bulkDelete',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          captureIds: Type.Array(Type.String(), {
            description: 'Delete the packet captures of the specified capture ids',
          }),
        },
        { examples: [{ captureIds: ['1234', '4567'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), captureId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId/downloadUrl/generate',
    tbValidator('param', Type.Object({ organizationId: Type.String(), captureId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId/stop',
    tbValidator('param', Type.Object({ organizationId: Type.String(), captureId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          serials: Type.Array(Type.String(), {
            description: 'The serial(s) of the device(s) to stop the capture on',
          }),
        },
        { examples: [{ serials: ['Q234-ABCD-5678'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/packetCapture/schedules',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        scheduleIds: Type.Optional(Type.Array(Type.String())),
        networkIds: Type.Optional(Type.Array(Type.String())),
        deviceIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/schedules',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          devices: Type.Array(
            Type.Object({
              serial: Type.Optional(
                Type.String({ description: 'Serial of the devices to schedule packet capture' }),
              ),
              switchports: Type.Optional(Type.String({ description: 'switchports to capture' })),
              interface: Type.Optional(Type.String({ description: 'interface to capture' })),
            }),
            { description: 'device details' },
          ),
          name: Type.Optional(Type.String({ description: 'Name of the packet capture file' })),
          notes: Type.Optional(Type.String({ description: 'Reason for capture' })),
          duration: Type.Optional(
            Type.Integer({ description: 'Duration of the capture in seconds' }),
          ),
          filterExpression: Type.Optional(
            Type.String({ description: 'Filter expression for the capture' }),
          ),
          enabled: Type.Optional(Type.Boolean({ description: 'Enable or disable the schedule' })),
          schedule: Type.Optional(
            Type.Object(
              {
                name: Type.Optional(Type.String({ description: 'Name of the schedule' })),
                startTs: Type.Optional(
                  Type.String({
                    description: 'Start date and time of the recurring schedule entry',
                  }),
                ),
                endTs: Type.Optional(
                  Type.String({ description: 'End date and time of the recurring schedule entry' }),
                ),
                frequency: Type.Optional(
                  Type.String({
                    description:
                      'Frequency of the recurring schedule entry (hour, week, month, day, minute)',
                  }),
                ),
                weekdays: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Weekdays for the schedule: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday',
                  }),
                ),
                recurrence: Type.Optional(
                  Type.Integer({
                    description:
                      'Cardinality of the schedule frequency, ex. 1 = every day, 2 = every other day (when frequency = day)',
                  }),
                ),
              },
              { description: 'Schedule details' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/schedules/reorder',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          order: Type.Array(
            Type.Object({
              scheduleId: Type.Optional(
                Type.String({
                  description: 'ID of the schedule to update to the specified priority',
                }),
              ),
              priority: Type.Optional(
                Type.Integer({ description: 'The priority of the schedule' }),
              ),
            }),
            { description: 'Array of schedule IDs and their priorities to reorder.' },
          ),
        },
        { examples: [{ order: [{ scheduleId: '1234', priority: 1 }] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/devices/packetCapture/schedules/:scheduleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), scheduleId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          devices: Type.Array(
            Type.Object({
              serial: Type.Optional(
                Type.String({ description: 'Serial of the devices to schedule packet capture' }),
              ),
              switchports: Type.Optional(Type.String({ description: 'switchports to capture' })),
              interface: Type.Optional(Type.String({ description: 'interface to capture' })),
            }),
            { description: 'device details' },
          ),
          name: Type.Optional(Type.String({ description: 'Name of the packet capture file' })),
          notes: Type.Optional(Type.String({ description: 'Reason for capture' })),
          duration: Type.Optional(
            Type.Integer({ description: 'Duration of the capture in seconds' }),
          ),
          filterExpression: Type.Optional(
            Type.String({ description: 'Filter expression for the capture' }),
          ),
          enabled: Type.Optional(Type.Boolean({ description: 'Enable or disable the schedule' })),
          schedule: Type.Optional(
            Type.Object(
              {
                name: Type.Optional(Type.String({ description: 'Name of the schedule' })),
                startTs: Type.Optional(
                  Type.String({
                    description: 'Start date and time of the recurring schedule entry',
                  }),
                ),
                endTs: Type.Optional(
                  Type.String({ description: 'End date and time of the recurring schedule entry' }),
                ),
                frequency: Type.Optional(
                  Type.String({
                    description:
                      'Frequency of the recurring schedule entry (hour, week, month, day, minute)',
                  }),
                ),
                weekdays: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Weekdays for the schedule: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday',
                  }),
                ),
                recurrence: Type.Optional(
                  Type.Integer({
                    description:
                      'Cardinality of the schedule frequency, ex. 1 = every day, 2 = every other day (when frequency = day)',
                  }),
                ),
              },
              { description: 'Schedule details' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/devices/packetCapture/schedules/:scheduleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), scheduleId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          scheduleId: Type.String({
            description: 'Delete the capture schedules of the specified capture schedule id',
          }),
        },
        { examples: [{ scheduleId: '1234' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/powerModules/statuses/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        productTypes: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        tags: Type.Optional(Type.Array(Type.String())),
        tagsFilterType: Type.Optional(
          Type.Union([Type.Literal('withAllTags'), Type.Literal('withAnyTags')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/provisioning/statuses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        productTypes: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        status: Type.Optional(
          Type.Union([
            Type.Literal('complete'),
            Type.Literal('incomplete'),
            Type.Literal('unprovisioned'),
          ]),
        ),
        tags: Type.Optional(Type.Array(Type.String())),
        tagsFilterType: Type.Optional(
          Type.Union([Type.Literal('withAllTags'), Type.Literal('withAnyTags')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/statuses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        statuses: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('alerting'),
              Type.Literal('dormant'),
              Type.Literal('offline'),
              Type.Literal('online'),
            ]),
          ),
        ),
        productTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appliance'),
              Type.Literal('camera'),
              Type.Literal('campusGateway'),
              Type.Literal('cellularGateway'),
              Type.Literal('secureConnect'),
              Type.Literal('sensor'),
              Type.Literal('switch'),
              Type.Literal('systemsManager'),
              Type.Literal('wireless'),
              Type.Literal('wirelessController'),
            ]),
          ),
        ),
        models: Type.Optional(Type.Array(Type.String())),
        tags: Type.Optional(Type.Array(Type.String())),
        tagsFilterType: Type.Optional(
          Type.Union([Type.Literal('withAllTags'), Type.Literal('withAnyTags')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/statuses/overview',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        productTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appliance'),
              Type.Literal('camera'),
              Type.Literal('campusGateway'),
              Type.Literal('cellularGateway'),
              Type.Literal('secureConnect'),
              Type.Literal('sensor'),
              Type.Literal('switch'),
              Type.Literal('systemsManager'),
              Type.Literal('wireless'),
              Type.Literal('wirelessController'),
            ]),
          ),
        ),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/syslog/servers/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/syslog/servers/roles/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/system/memory/usage/history/byInterval',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        interval: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        productTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appliance'),
              Type.Literal('camera'),
              Type.Literal('campusGateway'),
              Type.Literal('cellularGateway'),
              Type.Literal('secureConnect'),
              Type.Literal('sensor'),
              Type.Literal('switch'),
              Type.Literal('systemsManager'),
              Type.Literal('wireless'),
              Type.Literal('wirelessController'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/uplinks/addresses/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        productTypes: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        tags: Type.Optional(Type.Array(Type.String())),
        tagsFilterType: Type.Optional(
          Type.Union([Type.Literal('withAllTags'), Type.Literal('withAnyTags')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/uplinksLossAndLatency',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 300,
              () => 'must be <= 300',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        uplink: Type.Optional(
          Type.Union([
            Type.Literal('cellular'),
            Type.Literal('wan1'),
            Type.Literal('wan2'),
            Type.Literal('wan3'),
          ]),
        ),
        ip: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features/optIns',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/earlyAccess/features/optIns',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          shortName: Type.String({ description: 'Short name of the early access feature' }),
          limitScopeToNetworks: Type.Optional(
            Type.Array(Type.String(), {
              description: 'A list of network IDs to apply the opt-in to',
            }),
          ),
        },
        { examples: [{ shortName: 'has_beta_api', limitScopeToNetworks: ['N_12345'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), optInId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), optInId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          limitScopeToNetworks: Type.Optional(
            Type.Array(Type.String(), {
              description: 'A list of network IDs to apply the opt-in to',
            }),
          ),
        },
        { examples: [{ limitScopeToNetworks: ['N_12345'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), optInId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/firmware/upgrades',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        status: Type.Optional(Type.Array(Type.String())),
        productTypes: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/firmware/upgrades/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        macs: Type.Optional(Type.Array(Type.String())),
        firmwareUpgradeBatchIds: Type.Optional(Type.Array(Type.String())),
        upgradeStatuses: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('canceled'),
              Type.Literal('completed'),
              Type.Literal('scheduled'),
              Type.Literal('started'),
            ]),
          ),
        ),
        currentUpgradesOnly: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limitPerDevice: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/floorPlans/autoLocate/devices',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        floorPlanIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/floorPlans/autoLocate/statuses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        floorPlanIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/applications',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'The name of the VoIP provider' }),
          address: Type.String({
            description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
          }),
          bestEffortMonitoringEnabled: Type.Optional(
            Type.Boolean({
              description:
                "Indicates that if the media server doesn't respond to ICMP pings, the nearest hop will be used in its stead.",
            }),
          ),
        },
        {
          examples: [
            {
              name: 'Sample VoIP Provider',
              address: '123.123.123.1',
              bestEffortMonitoringEnabled: true,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), monitoredMediaServerId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), monitoredMediaServerId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'The name of the VoIP provider' })),
          address: Type.Optional(
            Type.String({
              description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
            }),
          ),
          bestEffortMonitoringEnabled: Type.Optional(
            Type.Boolean({
              description:
                "Indicates that if the media server doesn't respond to ICMP pings, the nearest hop will be used in its stead.",
            }),
          ),
        },
        {
          examples: [
            {
              name: 'Sample VoIP Provider',
              address: '123.123.123.1',
              bestEffortMonitoringEnabled: true,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), monitoredMediaServerId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/deployable',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/deployed',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/xdr/networks',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/integrations/xdr/networks/disable',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          networks: Type.Array(
            Type.Object({
              networkId: Type.String({ description: 'Network ID' }),
              productTypes: Type.Array(Type.Literal('appliance'), {
                description: 'List of products for which to disable XDR',
              }),
            }),
            {
              description: 'List containing the network ID and the product type to disable XDR on',
            },
          ),
        },
        { examples: [{ networks: [{ networkId: 'N_1234567', productTypes: ['appliance'] }] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/integrations/xdr/networks/enable',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          networks: Type.Array(
            Type.Object({
              networkId: Type.String({ description: 'Network ID' }),
              productTypes: Type.Array(Type.Literal('appliance'), {
                description: 'List of products for which to enable XDR',
              }),
            }),
            { description: 'List containing the network ID and the product type to enable XDR on' },
          ),
        },
        { examples: [{ networks: [{ networkId: 'N_1234567', productTypes: ['appliance'] }] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/claim',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          orders: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The numbers of the orders that should be claimed',
            }),
          ),
          serials: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The serials of the devices that should be claimed',
            }),
          ),
          licenses: Type.Optional(
            Type.Array(
              Type.Object({
                key: Type.String({ description: 'The key of the license' }),
                mode: Type.Optional(
                  Type.Union([Type.Literal('addDevices'), Type.Literal('renew')], {
                    description:
                      "Co-term licensing only: either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. Does not apply to organizations using per-device licensing model.",
                  }),
                ),
              }),
              { description: 'The licenses that should be claimed' },
            ),
          ),
        },
        {
          examples: [
            {
              orders: ['4CXXXXXXX'],
              serials: ['Q234-ABCD-5678'],
              licenses: [{ key: 'Z2XXXXXXXXXX', mode: 'addDevices' }],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        usedState: Type.Optional(Type.Union([Type.Literal('unused'), Type.Literal('used')])),
        search: Type.Optional(Type.String()),
        macs: Type.Optional(Type.Array(Type.String())),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        models: Type.Optional(Type.Array(Type.String())),
        orderNumbers: Type.Optional(Type.Array(Type.String())),
        tags: Type.Optional(Type.Array(Type.String())),
        tagsFilterType: Type.Optional(
          Type.Union([Type.Literal('withAllTags'), Type.Literal('withAnyTags')]),
        ),
        productTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appliance'),
              Type.Literal('camera'),
              Type.Literal('campusGateway'),
              Type.Literal('cellularGateway'),
              Type.Literal('secureConnect'),
              Type.Literal('sensor'),
              Type.Literal('switch'),
              Type.Literal('systemsManager'),
              Type.Literal('wireless'),
              Type.Literal('wirelessController'),
            ]),
          ),
        ),
        eoxStatuses: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('endOfSale'),
              Type.Literal('endOfSupport'),
              Type.Literal('nearEndOfSupport'),
              Type.Literal('null'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices/eox/overview',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/devices/swaps/bulk',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          swaps: Type.Array(
            Type.Object({
              devices: Type.Object(
                {
                  old: Type.String({ description: 'The serial of the device to be cloned.' }),
                  new: Type.String({
                    description:
                      "The serial of the device that the old device's settings will be cloned to.",
                  }),
                },
                { description: 'The devices involved in the swap.' },
              ),
              afterAction: Type.Union(
                [
                  Type.Literal('release from organization inventory'),
                  Type.Literal('remove from network'),
                ],
                {
                  description:
                    "What action to perform on devices.old after the device cloning is complete. 'remove from network' will return the device to inventory, while 'release from organization inventory' will free up the license attached to the device.",
                },
              ),
            }),
            { description: 'List of replacments to perform' },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices/swaps/bulk/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices/:serial',
    tbValidator('param', Type.Object({ organizationId: Type.String(), serial: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/orders/claim',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          claimId: Type.String({ description: 'The unique order claim id' }),
          subscriptions: Type.Optional(
            Type.Array(
              Type.Object({
                subscriptionId: Type.String({ description: 'Subscription ID' }),
                name: Type.Optional(Type.String({ description: 'Subscription name' })),
                description: Type.Optional(
                  Type.String({ description: 'Subscription description' }),
                ),
              }),
              { description: 'The individual subscriptions to claim' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/orders/preview',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { claimId: Type.String({ description: 'The unique order claim id' }) },
        { examples: [{ claimId: '12345' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/release',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          serials: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Serials of the devices that should be released',
            }),
          ),
        },
        { examples: [{ serials: ['Q234-ABCD-5678'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        deviceSerial: Type.Optional(Type.String()),
        networkId: Type.Optional(Type.String()),
        state: Type.Optional(
          Type.Union([
            Type.Literal('active'),
            Type.Literal('expired'),
            Type.Literal('expiring'),
            Type.Literal('recentlyQueued'),
            Type.Literal('unused'),
            Type.Literal('unusedActive'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/assignSeats',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          licenseId: Type.String({ description: 'The ID of the SM license to assign seats from' }),
          networkId: Type.String({
            description: 'The ID of the SM network to assign the seats to',
          }),
          seatCount: Type.Integer({
            description:
              'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
          }),
        },
        { examples: [{ licenseId: '1234', networkId: 'N_24329156', seatCount: 20 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/move',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          destOrganizationId: Type.String({
            description: 'The ID of the organization to move the licenses to',
          }),
          licenseIds: Type.Array(Type.String(), {
            description: 'A list of IDs of licenses to move to the new organization',
          }),
        },
        { examples: [{ destOrganizationId: '2930418', licenseIds: ['123', '456'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/moveSeats',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          destOrganizationId: Type.String({
            description: 'The ID of the organization to move the SM seats to',
          }),
          licenseId: Type.String({
            description: 'The ID of the SM license to move the seats from',
          }),
          seatCount: Type.Integer({
            description:
              'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
          }),
        },
        { examples: [{ destOrganizationId: '2930418', licenseId: '1234', seatCount: 20 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/overview',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/renewSeats',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          licenseIdToRenew: Type.String({
            description:
              'The ID of the SM license to renew. This license must already be assigned to an SM network',
          }),
          unusedLicenseId: Type.String({
            description:
              "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
          }),
        },
        { examples: [{ licenseIdToRenew: '123', unusedLicenseId: '1234' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/:licenseId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), licenseId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/licenses/:licenseId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), licenseId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          deviceSerial: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The serial number of the device to assign this license to. Set this to  null to unassign the license. If a different license is already active on the device, this parameter will control queueing/dequeuing this license.',
              }),
              Type.Null(),
            ]),
          ),
        },
        { examples: [{ deviceSerial: 'Q234-ABCD-5678' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licensing/coterm/licenses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        invalidated: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        expired: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licensing/coterm/licenses/move',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          destination: Type.Object(
            {
              organizationId: Type.String({
                description: 'The organization to move the license to',
              }),
              mode: Type.Union([Type.Literal('addDevices'), Type.Literal('renew')], {
                description: 'The claim mode of the moved license',
              }),
            },
            { description: 'Destination data for the license move' },
          ),
          licenses: Type.Array(
            Type.Object({
              key: Type.String({ description: 'The license key to move counts from' }),
              counts: Type.Array(
                Type.Object({
                  model: Type.String({ description: 'The license model type to move counts of' }),
                  count: Type.Integer({ description: 'The number of counts to move' }),
                }),
                { description: 'The counts to move from the license by model type' },
              ),
            }),
            { description: 'The list of licenses to move' },
          ),
        },
        {
          examples: [
            {
              destination: { organizationId: '123', mode: 'addDevices' },
              licenses: [{ key: 'Z2AA-BBBB-CCCC', counts: [{ model: 'MR Enterprise', count: 5 }] }],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/loginSecurity',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/loginSecurity',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          enforcePasswordExpiration: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating whether users are forced to change their password every X number of days.',
            }),
          ),
          passwordExpirationDays: Type.Optional(
            Type.Integer({
              description:
                'Number of days after which users will be forced to change their password.',
            }),
          ),
          enforceDifferentPasswords: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating whether users, when setting a new password, are forced to choose a new password that is different from any past passwords.',
            }),
          ),
          numDifferentPasswords: Type.Optional(
            Type.Integer({
              description: 'Number of recent passwords that new password must be distinct from.',
            }),
          ),
          enforceStrongPasswords: Type.Optional(
            Type.Boolean({ description: "Deprecated. Values of 'false' are always ignored." }),
          ),
          minimumPasswordLength: Type.Optional(
            Type.Integer({
              minimum: 8,
              maximum: 16,
              description: "Minimum number of characters required in admins' passwords.",
            }),
          ),
          enforceAccountLockout: Type.Optional(
            Type.Boolean({
              description:
                "Boolean indicating whether users' Dashboard accounts will be locked out after a specified number of consecutive failed login attempts.",
            }),
          ),
          accountLockoutAttempts: Type.Optional(
            Type.Integer({
              description:
                "Number of consecutive failed login attempts after which users' accounts will be locked.",
            }),
          ),
          enforceIdleTimeout: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating whether users will be logged out after being idle for the specified number of minutes.',
            }),
          ),
          idleTimeoutMinutes: Type.Optional(
            Type.Integer({
              description:
                'Number of minutes users can remain idle before being logged out of their accounts.',
            }),
          ),
          enforceTwoFactorAuth: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating whether users in this organization will be required to use an extra verification code when logging in to Dashboard. This code will be sent to their mobile phone via SMS, or can be generated by the authenticator application.',
            }),
          ),
          enforceLoginIpRanges: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating whether organization will restrict access to Dashboard (including the API) from certain IP addresses.',
            }),
          ),
          loginIpRanges: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'List of acceptable IP ranges. Entries can be single IP addresses, IP address ranges, and CIDR subnets.',
            }),
          ),
          enforceLockedIpSessions: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating whether Dashboard sessions are locked to the IP address from which they were established. Only applicable to organizations that support locked-IP sessions; otherwise the parameter is ignored.',
            }),
          ),
          apiAuthentication: Type.Optional(
            Type.Object(
              {
                ipRestrictionsForKeys: Type.Optional(
                  Type.Object(
                    {
                      enabled: Type.Optional(
                        Type.Boolean({
                          description:
                            'Boolean indicating whether the organization will restrict API key (not Dashboard GUI) usage to a specific list of IP addresses or CIDR ranges.',
                        }),
                      ),
                      ranges: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'List of acceptable IP ranges. Entries can be single IP addresses, IP address ranges, and CIDR subnets.',
                        }),
                      ),
                    },
                    { description: 'Details for API-only IP restrictions.' },
                  ),
                ),
              },
              {
                description:
                  'Details for indicating whether organization will restrict access to API (but not Dashboard) to certain IP addresses.',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        configTemplateId: Type.Optional(Type.String()),
        isBoundToConfigTemplate: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        tags: Type.Optional(Type.Array(Type.String())),
        tagsFilterType: Type.Optional(
          Type.Union([Type.Literal('withAllTags'), Type.Literal('withAnyTags')]),
        ),
        productTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appliance'),
              Type.Literal('camera'),
              Type.Literal('campusGateway'),
              Type.Literal('cellularGateway'),
              Type.Literal('secureConnect'),
              Type.Literal('sensor'),
              Type.Literal('switch'),
              Type.Literal('systemsManager'),
              Type.Literal('wireless'),
              Type.Literal('wirelessController'),
            ]),
          ),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'The name of the new network' }),
          productTypes: Type.Array(
            Type.Union([
              Type.Literal('appliance'),
              Type.Literal('camera'),
              Type.Literal('campusGateway'),
              Type.Literal('cellularGateway'),
              Type.Literal('secureConnect'),
              Type.Literal('sensor'),
              Type.Literal('switch'),
              Type.Literal('systemsManager'),
              Type.Literal('wireless'),
              Type.Literal('wirelessController'),
            ]),
            {
              description:
                'The product type(s) of the new network. If more than one type is included, the network will be a combined network.',
            },
          ),
          tags: Type.Optional(
            Type.Array(Type.String(), {
              description: 'A list of tags to be applied to the network',
            }),
          ),
          timeZone: Type.Optional(
            Type.String({
              description:
                "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            }),
          ),
          copyFromNetworkId: Type.Optional(
            Type.String({
              description:
                "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
            }),
          ),
          notes: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Add any notes or additional information about this network here.',
              }),
              Type.Null(),
            ]),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/combine',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'The name of the combined network' }),
          networkIds: Type.Array(Type.String(), {
            description:
              'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
          }),
          enrollmentString: Type.Optional(
            Type.String({
              description:
                "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
            }),
          ),
        },
        {
          examples: [
            {
              name: 'Long Island Office',
              networkIds: ['N_1234', 'N_5678'],
              enrollmentString: 'my-enrollment-string',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks/groups',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        groupIds: Type.Optional(Type.Array(Type.String())),
        search: Type.Optional(Type.String()),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.String({ description: 'The name of the network group' }) },
        { examples: [{ name: 'Main campus' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks/groups/overview/byGroup',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sortBy: Type.Optional(Type.Literal('status')),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/networks/groups/:groupId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), groupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.String({ description: 'The new name of the network group' }) },
        { examples: [{ name: 'Main campus' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/networks/groups/:groupId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), groupId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups/:groupId/bulkAssign',
    tbValidator('param', Type.Object({ organizationId: Type.String(), groupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          networkIds: Type.Array(Type.String(), {
            description: 'A list of network IDs to add to the network group',
          }),
        },
        { examples: [{ networkIds: ['N_839506', 'N_17389'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups/:groupId/bulkUnassign',
    tbValidator('param', Type.Object({ organizationId: Type.String(), groupId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          networkIds: Type.Array(Type.String(), {
            description: 'A list of network IDs to remove from the network group',
          }),
        },
        { examples: [{ networkIds: ['N_839506', 'N_17389'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks/moves',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        moveIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/moves',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          network: Type.Object(
            { id: Type.String({ description: 'ID of the network to move' }) },
            { description: 'Network to be moved' },
          ),
          organizations: Type.Object(
            {
              target: Type.Object(
                {
                  id: Type.String({
                    description: 'ID of the organization to which the network is moving',
                  }),
                },
                { description: 'The organization to which the network is moving' },
              ),
            },
            { description: 'Organizations involved in the network move' },
          ),
          simulate: Type.Optional(
            Type.Boolean({
              description:
                'If true, simulates the network move and validates the operation without committing changes. The network will remain in the source organization.',
            }),
          ),
        },
        {
          examples: [
            {
              network: { id: 'N_569142402909112097' },
              organizations: { target: { id: '146308' } },
              simulate: false,
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/openapiSpec',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ version: Type.Optional(Type.Union([Type.Literal(2), Type.Literal(3)])) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/assignments/byClient',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        includeUndetectedClients: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        networkIds: Type.Array(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/applicationCategories',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/rulesets',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rulesetIds: Type.Optional(Type.Array(Type.String())),
        name: Type.Optional(Type.String()),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/firewall/rulesets',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'Name of the firewall ruleset' }),
          description: Type.Optional(
            Type.String({ description: 'Description of the firewall ruleset' }),
          ),
        },
        { examples: [{ name: 'Block Social Media', description: 'Block all Social Media' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rulesetIds: Type.Optional(Type.Array(Type.String())),
        ruleIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'Name of the firewall rule' }),
          rulesetId: Type.String({ description: 'Firewall ruleset ID to associate the rule with' }),
          policy: Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
            description: 'Rule policy - allow or deny traffic',
          }),
          enabled: Type.Optional(Type.Boolean({ description: 'Whether the rule is enabled' })),
          priority: Type.Optional(
            Type.Integer({ description: 'Rule priority (lower numbers = higher priority)' }),
          ),
          description: Type.Optional(
            Type.String({ description: 'Description of the firewall rule' }),
          ),
          logging: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description: 'Whether logging is enabled for traffic matching this rule',
                  }),
                ),
              },
              { description: 'Logging settings for the rule' },
            ),
          ),
          sources: Type.Object(
            {
              matchCriteria: Type.Array(
                Type.Union([
                  Type.Literal('addressRanges'),
                  Type.Literal('any'),
                  Type.Literal('applianceVlans'),
                  Type.Literal('policyObjectGroups'),
                  Type.Literal('policyObjects'),
                  Type.Literal('ports'),
                  Type.Literal('siteSpecificVlans'),
                ]),
                { description: 'Source match criteria types' },
              ),
              criteria: Type.Optional(
                Type.Object(
                  {
                    addressRanges: Type.Optional(
                      Type.Array(Type.String(), { description: 'Address ranges or addresses' }),
                    ),
                    ports: Type.Optional(
                      Type.Array(Type.String(), { description: 'Port numbers or ranges' }),
                    ),
                    policyObjects: Type.Optional(
                      Type.Array(
                        Type.Object({ id: Type.String({ description: 'Policy object ID' }) }),
                        { description: 'Policy objects' },
                      ),
                    ),
                    policyObjectGroups: Type.Optional(
                      Type.Array(
                        Type.Object({ id: Type.String({ description: 'Policy object group ID' }) }),
                        { description: 'Policy object groups' },
                      ),
                    ),
                    applianceVlans: Type.Optional(
                      Type.Array(
                        Type.Object({ interfaceId: Type.String({ description: 'Interface ID' }) }),
                        { description: 'Appliance VLANs' },
                      ),
                    ),
                    siteSpecificVlans: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Integer({ description: 'VLAN ID (1-4094)' }),
                          address: Type.Optional(
                            Type.Object(
                              {
                                offsets: Type.Optional(
                                  Type.Object(
                                    {
                                      ipv4: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                        }),
                                      ),
                                      ipv6: Type.Optional(
                                        Type.String({
                                          description:
                                            "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                                    },
                                  ),
                                ),
                              },
                              {
                                description:
                                  "Address offsets added to the VLAN's base network address to form the target host address",
                              },
                            ),
                          ),
                        }),
                        { description: 'Site-specific VLANs with address offset configuration.' },
                      ),
                    ),
                  },
                  {
                    description:
                      "Source criteria values (not present if 'any' is in matchCriteria)",
                  },
                ),
              ),
            },
            {
              description:
                'Source traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
            },
          ),
          destinations: Type.Object(
            {
              matchCriteria: Type.Array(
                Type.Union([
                  Type.Literal('adaptivePolicyGroups'),
                  Type.Literal('addressRanges'),
                  Type.Literal('any'),
                  Type.Literal('applianceVlans'),
                  Type.Literal('applicationCategories'),
                  Type.Literal('applications'),
                  Type.Literal('countries'),
                  Type.Literal('fqdns'),
                  Type.Literal('policyObjectGroups'),
                  Type.Literal('policyObjects'),
                  Type.Literal('ports'),
                  Type.Literal('services'),
                  Type.Literal('siteSpecificVlans'),
                ]),
                { description: 'Destination match criteria types' },
              ),
              criteria: Type.Optional(
                Type.Object(
                  {
                    addressRanges: Type.Optional(
                      Type.Array(Type.String(), { description: 'Address ranges or addresses' }),
                    ),
                    ports: Type.Optional(
                      Type.Array(Type.String(), { description: 'Port numbers or ranges' }),
                    ),
                    services: Type.Optional(
                      Type.Array(
                        Type.Object({
                          protocol: Type.String({ description: 'Protocol (tcp, udp, etc)' }),
                          ports: Type.Array(Type.String(), {
                            description: 'Port numbers or ranges',
                          }),
                        }),
                        { description: 'Protocol and port services' },
                      ),
                    ),
                    applicationCategories: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String({ description: 'Category ID' }),
                          name: Type.Optional(Type.String({ description: 'Category name' })),
                          applications: Type.Optional(
                            Type.Array(
                              Type.Object({
                                id: Type.String({ description: 'Application ID' }),
                                name: Type.Optional(
                                  Type.String({ description: 'Application name' }),
                                ),
                              }),
                              { description: 'Applications in this category' },
                            ),
                          ),
                        }),
                        { description: 'Application categories' },
                      ),
                    ),
                    applications: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String({ description: 'Application ID' }),
                          name: Type.Optional(Type.String({ description: 'Application name' })),
                        }),
                        { description: 'Applications' },
                      ),
                    ),
                    policyObjects: Type.Optional(
                      Type.Array(
                        Type.Object({ id: Type.String({ description: 'Policy object ID' }) }),
                        { description: 'Policy objects' },
                      ),
                    ),
                    policyObjectGroups: Type.Optional(
                      Type.Array(
                        Type.Object({ id: Type.String({ description: 'Policy object group ID' }) }),
                        { description: 'Policy object groups' },
                      ),
                    ),
                    adaptivePolicyGroups: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.String({ description: 'Adaptive policy group ID' }),
                        }),
                        { description: 'Adaptive policy groups' },
                      ),
                    ),
                    applianceVlans: Type.Optional(
                      Type.Array(
                        Type.Object({ interfaceId: Type.String({ description: 'Interface ID' }) }),
                        { description: 'Appliance VLANs' },
                      ),
                    ),
                    countries: Type.Optional(
                      Type.Array(
                        Type.Object({
                          code: Type.Union(
                            [
                              Type.Literal('AD'),
                              Type.Literal('AE'),
                              Type.Literal('AF'),
                              Type.Literal('AG'),
                              Type.Literal('AI'),
                              Type.Literal('AL'),
                              Type.Literal('AM'),
                              Type.Literal('AN'),
                              Type.Literal('AO'),
                              Type.Literal('AQ'),
                              Type.Literal('AR'),
                              Type.Literal('AS'),
                              Type.Literal('AT'),
                              Type.Literal('AU'),
                              Type.Literal('AW'),
                              Type.Literal('AX'),
                              Type.Literal('AZ'),
                              Type.Literal('BA'),
                              Type.Literal('BB'),
                              Type.Literal('BD'),
                              Type.Literal('BE'),
                              Type.Literal('BF'),
                              Type.Literal('BG'),
                              Type.Literal('BH'),
                              Type.Literal('BI'),
                              Type.Literal('BJ'),
                              Type.Literal('BL'),
                              Type.Literal('BM'),
                              Type.Literal('BN'),
                              Type.Literal('BO'),
                              Type.Literal('BR'),
                              Type.Literal('BS'),
                              Type.Literal('BT'),
                              Type.Literal('BV'),
                              Type.Literal('BW'),
                              Type.Literal('BY'),
                              Type.Literal('BZ'),
                              Type.Literal('CA'),
                              Type.Literal('CC'),
                              Type.Literal('CD'),
                              Type.Literal('CF'),
                              Type.Literal('CG'),
                              Type.Literal('CH'),
                              Type.Literal('CI'),
                              Type.Literal('CK'),
                              Type.Literal('CL'),
                              Type.Literal('CM'),
                              Type.Literal('CN'),
                              Type.Literal('CO'),
                              Type.Literal('CR'),
                              Type.Literal('CU'),
                              Type.Literal('CV'),
                              Type.Literal('CW'),
                              Type.Literal('CX'),
                              Type.Literal('CY'),
                              Type.Literal('CZ'),
                              Type.Literal('DE'),
                              Type.Literal('DJ'),
                              Type.Literal('DK'),
                              Type.Literal('DM'),
                              Type.Literal('DO'),
                              Type.Literal('DZ'),
                              Type.Literal('EC'),
                              Type.Literal('EE'),
                              Type.Literal('EG'),
                              Type.Literal('EH'),
                              Type.Literal('ER'),
                              Type.Literal('ES'),
                              Type.Literal('ET'),
                              Type.Literal('FI'),
                              Type.Literal('FJ'),
                              Type.Literal('FK'),
                              Type.Literal('FM'),
                              Type.Literal('FO'),
                              Type.Literal('FR'),
                              Type.Literal('GA'),
                              Type.Literal('GB'),
                              Type.Literal('GD'),
                              Type.Literal('GE'),
                              Type.Literal('GF'),
                              Type.Literal('GG'),
                              Type.Literal('GH'),
                              Type.Literal('GI'),
                              Type.Literal('GL'),
                              Type.Literal('GM'),
                              Type.Literal('GN'),
                              Type.Literal('GP'),
                              Type.Literal('GQ'),
                              Type.Literal('GR'),
                              Type.Literal('GS'),
                              Type.Literal('GT'),
                              Type.Literal('GU'),
                              Type.Literal('GW'),
                              Type.Literal('GY'),
                              Type.Literal('HK'),
                              Type.Literal('HM'),
                              Type.Literal('HN'),
                              Type.Literal('HR'),
                              Type.Literal('HT'),
                              Type.Literal('HU'),
                              Type.Literal('ID'),
                              Type.Literal('IE'),
                              Type.Literal('IL'),
                              Type.Literal('IM'),
                              Type.Literal('IN'),
                              Type.Literal('IO'),
                              Type.Literal('IQ'),
                              Type.Literal('IR'),
                              Type.Literal('IS'),
                              Type.Literal('IT'),
                              Type.Literal('JE'),
                              Type.Literal('JM'),
                              Type.Literal('JO'),
                              Type.Literal('JP'),
                              Type.Literal('KE'),
                              Type.Literal('KG'),
                              Type.Literal('KH'),
                              Type.Literal('KI'),
                              Type.Literal('KM'),
                              Type.Literal('KN'),
                              Type.Literal('KP'),
                              Type.Literal('KR'),
                              Type.Literal('KW'),
                              Type.Literal('KY'),
                              Type.Literal('KZ'),
                              Type.Literal('LA'),
                              Type.Literal('LB'),
                              Type.Literal('LC'),
                              Type.Literal('LI'),
                              Type.Literal('LK'),
                              Type.Literal('LR'),
                              Type.Literal('LS'),
                              Type.Literal('LT'),
                              Type.Literal('LU'),
                              Type.Literal('LV'),
                              Type.Literal('LY'),
                              Type.Literal('MA'),
                              Type.Literal('MC'),
                              Type.Literal('MD'),
                              Type.Literal('ME'),
                              Type.Literal('MF'),
                              Type.Literal('MG'),
                              Type.Literal('MH'),
                              Type.Literal('MK'),
                              Type.Literal('ML'),
                              Type.Literal('MM'),
                              Type.Literal('MN'),
                              Type.Literal('MO'),
                              Type.Literal('MP'),
                              Type.Literal('MQ'),
                              Type.Literal('MR'),
                              Type.Literal('MS'),
                              Type.Literal('MT'),
                              Type.Literal('MU'),
                              Type.Literal('MV'),
                              Type.Literal('MW'),
                              Type.Literal('MX'),
                              Type.Literal('MY'),
                              Type.Literal('MZ'),
                              Type.Literal('NA'),
                              Type.Literal('NC'),
                              Type.Literal('NE'),
                              Type.Literal('NF'),
                              Type.Literal('NG'),
                              Type.Literal('NI'),
                              Type.Literal('NL'),
                              Type.Literal('NO'),
                              Type.Literal('NP'),
                              Type.Literal('NR'),
                              Type.Literal('NU'),
                              Type.Literal('NZ'),
                              Type.Literal('OM'),
                              Type.Literal('PA'),
                              Type.Literal('PE'),
                              Type.Literal('PF'),
                              Type.Literal('PG'),
                              Type.Literal('PH'),
                              Type.Literal('PK'),
                              Type.Literal('PL'),
                              Type.Literal('PM'),
                              Type.Literal('PN'),
                              Type.Literal('PR'),
                              Type.Literal('PS'),
                              Type.Literal('PT'),
                              Type.Literal('PW'),
                              Type.Literal('PY'),
                              Type.Literal('QA'),
                              Type.Literal('RE'),
                              Type.Literal('RO'),
                              Type.Literal('RS'),
                              Type.Literal('RU'),
                              Type.Literal('RW'),
                              Type.Literal('SA'),
                              Type.Literal('SB'),
                              Type.Literal('SC'),
                              Type.Literal('SD'),
                              Type.Literal('SE'),
                              Type.Literal('SG'),
                              Type.Literal('SH'),
                              Type.Literal('SI'),
                              Type.Literal('SJ'),
                              Type.Literal('SK'),
                              Type.Literal('SL'),
                              Type.Literal('SM'),
                              Type.Literal('SN'),
                              Type.Literal('SO'),
                              Type.Literal('SR'),
                              Type.Literal('SS'),
                              Type.Literal('ST'),
                              Type.Literal('SV'),
                              Type.Literal('SY'),
                              Type.Literal('SZ'),
                              Type.Literal('TC'),
                              Type.Literal('TD'),
                              Type.Literal('TF'),
                              Type.Literal('TG'),
                              Type.Literal('TH'),
                              Type.Literal('TJ'),
                              Type.Literal('TK'),
                              Type.Literal('TL'),
                              Type.Literal('TM'),
                              Type.Literal('TN'),
                              Type.Literal('TO'),
                              Type.Literal('TR'),
                              Type.Literal('TT'),
                              Type.Literal('TV'),
                              Type.Literal('TW'),
                              Type.Literal('TZ'),
                              Type.Literal('UA'),
                              Type.Literal('UG'),
                              Type.Literal('UM'),
                              Type.Literal('US'),
                              Type.Literal('UY'),
                              Type.Literal('UZ'),
                              Type.Literal('VA'),
                              Type.Literal('VC'),
                              Type.Literal('VE'),
                              Type.Literal('VG'),
                              Type.Literal('VI'),
                              Type.Literal('VN'),
                              Type.Literal('VU'),
                              Type.Literal('WF'),
                              Type.Literal('WS'),
                              Type.Literal('XK'),
                              Type.Literal('YE'),
                              Type.Literal('YT'),
                              Type.Literal('ZA'),
                              Type.Literal('ZM'),
                              Type.Literal('ZW'),
                            ],
                            { description: 'Country code (ISO 3166-1 alpha-2)' },
                          ),
                        }),
                        { description: 'Countries' },
                      ),
                    ),
                    fqdns: Type.Optional(
                      Type.Array(Type.String(), {
                        description: 'Fully qualified domain names or wildcard patterns.',
                      }),
                    ),
                    siteSpecificVlans: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Integer({ description: 'VLAN ID (1-4094)' }),
                          address: Type.Optional(
                            Type.Object(
                              {
                                offsets: Type.Optional(
                                  Type.Object(
                                    {
                                      ipv4: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                        }),
                                      ),
                                      ipv6: Type.Optional(
                                        Type.String({
                                          description:
                                            "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                        }),
                                      ),
                                    },
                                    {
                                      description:
                                        "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                                    },
                                  ),
                                ),
                              },
                              {
                                description:
                                  "Address offsets added to the VLAN's base network address to form the target host address",
                              },
                            ),
                          ),
                        }),
                        { description: 'Site-specific VLANs with address offset configuration.' },
                      ),
                    ),
                  },
                  {
                    description:
                      "Destination criteria values (not present if 'any' is in matchCriteria)",
                  },
                ),
              ),
            },
            {
              description:
                'Destination traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
            },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules/:ruleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), ruleId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'Name of the firewall rule' })),
          rulesetId: Type.Optional(
            Type.String({ description: 'Firewall ruleset ID to associate the rule with' }),
          ),
          policy: Type.Optional(
            Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
              description: 'Rule policy - allow or deny traffic',
            }),
          ),
          enabled: Type.Optional(Type.Boolean({ description: 'Whether the rule is enabled' })),
          priority: Type.Optional(
            Type.Integer({ description: 'Rule priority (lower numbers = higher priority)' }),
          ),
          description: Type.Optional(
            Type.String({ description: 'Description of the firewall rule' }),
          ),
          logging: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description: 'Whether logging is enabled for traffic matching this rule',
                  }),
                ),
              },
              { description: 'Logging settings for the rule' },
            ),
          ),
          sources: Type.Optional(
            Type.Object(
              {
                matchCriteria: Type.Array(
                  Type.Union([
                    Type.Literal('addressRanges'),
                    Type.Literal('any'),
                    Type.Literal('applianceVlans'),
                    Type.Literal('policyObjectGroups'),
                    Type.Literal('policyObjects'),
                    Type.Literal('ports'),
                    Type.Literal('siteSpecificVlans'),
                  ]),
                  { description: 'Source match criteria types' },
                ),
                criteria: Type.Optional(
                  Type.Object(
                    {
                      addressRanges: Type.Optional(
                        Type.Array(Type.String(), { description: 'Address ranges or addresses' }),
                      ),
                      ports: Type.Optional(
                        Type.Array(Type.String(), { description: 'Port numbers or ranges' }),
                      ),
                      policyObjects: Type.Optional(
                        Type.Array(
                          Type.Object({ id: Type.String({ description: 'Policy object ID' }) }),
                          { description: 'Policy objects' },
                        ),
                      ),
                      policyObjectGroups: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.String({ description: 'Policy object group ID' }),
                          }),
                          { description: 'Policy object groups' },
                        ),
                      ),
                      applianceVlans: Type.Optional(
                        Type.Array(
                          Type.Object({
                            interfaceId: Type.String({ description: 'Interface ID' }),
                          }),
                          { description: 'Appliance VLANs' },
                        ),
                      ),
                      siteSpecificVlans: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Integer({ description: 'VLAN ID (1-4094)' }),
                            address: Type.Optional(
                              Type.Object(
                                {
                                  offsets: Type.Optional(
                                    Type.Object(
                                      {
                                        ipv4: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                          }),
                                        ),
                                        ipv6: Type.Optional(
                                          Type.String({
                                            description:
                                              "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                          }),
                                        ),
                                      },
                                      {
                                        description:
                                          "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                                      },
                                    ),
                                  ),
                                },
                                {
                                  description:
                                    "Address offsets added to the VLAN's base network address to form the target host address",
                                },
                              ),
                            ),
                          }),
                          { description: 'Site-specific VLANs with address offset configuration.' },
                        ),
                      ),
                    },
                    {
                      description:
                        "Source criteria values (not present if 'any' is in matchCriteria)",
                    },
                  ),
                ),
              },
              {
                description:
                  'Source traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
              },
            ),
          ),
          destinations: Type.Optional(
            Type.Object(
              {
                matchCriteria: Type.Array(
                  Type.Union([
                    Type.Literal('adaptivePolicyGroups'),
                    Type.Literal('addressRanges'),
                    Type.Literal('any'),
                    Type.Literal('applianceVlans'),
                    Type.Literal('applicationCategories'),
                    Type.Literal('applications'),
                    Type.Literal('countries'),
                    Type.Literal('fqdns'),
                    Type.Literal('policyObjectGroups'),
                    Type.Literal('policyObjects'),
                    Type.Literal('ports'),
                    Type.Literal('services'),
                    Type.Literal('siteSpecificVlans'),
                  ]),
                  { description: 'Destination match criteria types' },
                ),
                criteria: Type.Optional(
                  Type.Object(
                    {
                      addressRanges: Type.Optional(
                        Type.Array(Type.String(), { description: 'Address ranges or addresses' }),
                      ),
                      ports: Type.Optional(
                        Type.Array(Type.String(), { description: 'Port numbers or ranges' }),
                      ),
                      services: Type.Optional(
                        Type.Array(
                          Type.Object({
                            protocol: Type.String({ description: 'Protocol (tcp, udp, etc)' }),
                            ports: Type.Array(Type.String(), {
                              description: 'Port numbers or ranges',
                            }),
                          }),
                          { description: 'Protocol and port services' },
                        ),
                      ),
                      applicationCategories: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.String({ description: 'Category ID' }),
                            name: Type.Optional(Type.String({ description: 'Category name' })),
                            applications: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  id: Type.String({ description: 'Application ID' }),
                                  name: Type.Optional(
                                    Type.String({ description: 'Application name' }),
                                  ),
                                }),
                                { description: 'Applications in this category' },
                              ),
                            ),
                          }),
                          { description: 'Application categories' },
                        ),
                      ),
                      applications: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.String({ description: 'Application ID' }),
                            name: Type.Optional(Type.String({ description: 'Application name' })),
                          }),
                          { description: 'Applications' },
                        ),
                      ),
                      policyObjects: Type.Optional(
                        Type.Array(
                          Type.Object({ id: Type.String({ description: 'Policy object ID' }) }),
                          { description: 'Policy objects' },
                        ),
                      ),
                      policyObjectGroups: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.String({ description: 'Policy object group ID' }),
                          }),
                          { description: 'Policy object groups' },
                        ),
                      ),
                      adaptivePolicyGroups: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.String({ description: 'Adaptive policy group ID' }),
                          }),
                          { description: 'Adaptive policy groups' },
                        ),
                      ),
                      applianceVlans: Type.Optional(
                        Type.Array(
                          Type.Object({
                            interfaceId: Type.String({ description: 'Interface ID' }),
                          }),
                          { description: 'Appliance VLANs' },
                        ),
                      ),
                      countries: Type.Optional(
                        Type.Array(
                          Type.Object({
                            code: Type.Union(
                              [
                                Type.Literal('AD'),
                                Type.Literal('AE'),
                                Type.Literal('AF'),
                                Type.Literal('AG'),
                                Type.Literal('AI'),
                                Type.Literal('AL'),
                                Type.Literal('AM'),
                                Type.Literal('AN'),
                                Type.Literal('AO'),
                                Type.Literal('AQ'),
                                Type.Literal('AR'),
                                Type.Literal('AS'),
                                Type.Literal('AT'),
                                Type.Literal('AU'),
                                Type.Literal('AW'),
                                Type.Literal('AX'),
                                Type.Literal('AZ'),
                                Type.Literal('BA'),
                                Type.Literal('BB'),
                                Type.Literal('BD'),
                                Type.Literal('BE'),
                                Type.Literal('BF'),
                                Type.Literal('BG'),
                                Type.Literal('BH'),
                                Type.Literal('BI'),
                                Type.Literal('BJ'),
                                Type.Literal('BL'),
                                Type.Literal('BM'),
                                Type.Literal('BN'),
                                Type.Literal('BO'),
                                Type.Literal('BR'),
                                Type.Literal('BS'),
                                Type.Literal('BT'),
                                Type.Literal('BV'),
                                Type.Literal('BW'),
                                Type.Literal('BY'),
                                Type.Literal('BZ'),
                                Type.Literal('CA'),
                                Type.Literal('CC'),
                                Type.Literal('CD'),
                                Type.Literal('CF'),
                                Type.Literal('CG'),
                                Type.Literal('CH'),
                                Type.Literal('CI'),
                                Type.Literal('CK'),
                                Type.Literal('CL'),
                                Type.Literal('CM'),
                                Type.Literal('CN'),
                                Type.Literal('CO'),
                                Type.Literal('CR'),
                                Type.Literal('CU'),
                                Type.Literal('CV'),
                                Type.Literal('CW'),
                                Type.Literal('CX'),
                                Type.Literal('CY'),
                                Type.Literal('CZ'),
                                Type.Literal('DE'),
                                Type.Literal('DJ'),
                                Type.Literal('DK'),
                                Type.Literal('DM'),
                                Type.Literal('DO'),
                                Type.Literal('DZ'),
                                Type.Literal('EC'),
                                Type.Literal('EE'),
                                Type.Literal('EG'),
                                Type.Literal('EH'),
                                Type.Literal('ER'),
                                Type.Literal('ES'),
                                Type.Literal('ET'),
                                Type.Literal('FI'),
                                Type.Literal('FJ'),
                                Type.Literal('FK'),
                                Type.Literal('FM'),
                                Type.Literal('FO'),
                                Type.Literal('FR'),
                                Type.Literal('GA'),
                                Type.Literal('GB'),
                                Type.Literal('GD'),
                                Type.Literal('GE'),
                                Type.Literal('GF'),
                                Type.Literal('GG'),
                                Type.Literal('GH'),
                                Type.Literal('GI'),
                                Type.Literal('GL'),
                                Type.Literal('GM'),
                                Type.Literal('GN'),
                                Type.Literal('GP'),
                                Type.Literal('GQ'),
                                Type.Literal('GR'),
                                Type.Literal('GS'),
                                Type.Literal('GT'),
                                Type.Literal('GU'),
                                Type.Literal('GW'),
                                Type.Literal('GY'),
                                Type.Literal('HK'),
                                Type.Literal('HM'),
                                Type.Literal('HN'),
                                Type.Literal('HR'),
                                Type.Literal('HT'),
                                Type.Literal('HU'),
                                Type.Literal('ID'),
                                Type.Literal('IE'),
                                Type.Literal('IL'),
                                Type.Literal('IM'),
                                Type.Literal('IN'),
                                Type.Literal('IO'),
                                Type.Literal('IQ'),
                                Type.Literal('IR'),
                                Type.Literal('IS'),
                                Type.Literal('IT'),
                                Type.Literal('JE'),
                                Type.Literal('JM'),
                                Type.Literal('JO'),
                                Type.Literal('JP'),
                                Type.Literal('KE'),
                                Type.Literal('KG'),
                                Type.Literal('KH'),
                                Type.Literal('KI'),
                                Type.Literal('KM'),
                                Type.Literal('KN'),
                                Type.Literal('KP'),
                                Type.Literal('KR'),
                                Type.Literal('KW'),
                                Type.Literal('KY'),
                                Type.Literal('KZ'),
                                Type.Literal('LA'),
                                Type.Literal('LB'),
                                Type.Literal('LC'),
                                Type.Literal('LI'),
                                Type.Literal('LK'),
                                Type.Literal('LR'),
                                Type.Literal('LS'),
                                Type.Literal('LT'),
                                Type.Literal('LU'),
                                Type.Literal('LV'),
                                Type.Literal('LY'),
                                Type.Literal('MA'),
                                Type.Literal('MC'),
                                Type.Literal('MD'),
                                Type.Literal('ME'),
                                Type.Literal('MF'),
                                Type.Literal('MG'),
                                Type.Literal('MH'),
                                Type.Literal('MK'),
                                Type.Literal('ML'),
                                Type.Literal('MM'),
                                Type.Literal('MN'),
                                Type.Literal('MO'),
                                Type.Literal('MP'),
                                Type.Literal('MQ'),
                                Type.Literal('MR'),
                                Type.Literal('MS'),
                                Type.Literal('MT'),
                                Type.Literal('MU'),
                                Type.Literal('MV'),
                                Type.Literal('MW'),
                                Type.Literal('MX'),
                                Type.Literal('MY'),
                                Type.Literal('MZ'),
                                Type.Literal('NA'),
                                Type.Literal('NC'),
                                Type.Literal('NE'),
                                Type.Literal('NF'),
                                Type.Literal('NG'),
                                Type.Literal('NI'),
                                Type.Literal('NL'),
                                Type.Literal('NO'),
                                Type.Literal('NP'),
                                Type.Literal('NR'),
                                Type.Literal('NU'),
                                Type.Literal('NZ'),
                                Type.Literal('OM'),
                                Type.Literal('PA'),
                                Type.Literal('PE'),
                                Type.Literal('PF'),
                                Type.Literal('PG'),
                                Type.Literal('PH'),
                                Type.Literal('PK'),
                                Type.Literal('PL'),
                                Type.Literal('PM'),
                                Type.Literal('PN'),
                                Type.Literal('PR'),
                                Type.Literal('PS'),
                                Type.Literal('PT'),
                                Type.Literal('PW'),
                                Type.Literal('PY'),
                                Type.Literal('QA'),
                                Type.Literal('RE'),
                                Type.Literal('RO'),
                                Type.Literal('RS'),
                                Type.Literal('RU'),
                                Type.Literal('RW'),
                                Type.Literal('SA'),
                                Type.Literal('SB'),
                                Type.Literal('SC'),
                                Type.Literal('SD'),
                                Type.Literal('SE'),
                                Type.Literal('SG'),
                                Type.Literal('SH'),
                                Type.Literal('SI'),
                                Type.Literal('SJ'),
                                Type.Literal('SK'),
                                Type.Literal('SL'),
                                Type.Literal('SM'),
                                Type.Literal('SN'),
                                Type.Literal('SO'),
                                Type.Literal('SR'),
                                Type.Literal('SS'),
                                Type.Literal('ST'),
                                Type.Literal('SV'),
                                Type.Literal('SY'),
                                Type.Literal('SZ'),
                                Type.Literal('TC'),
                                Type.Literal('TD'),
                                Type.Literal('TF'),
                                Type.Literal('TG'),
                                Type.Literal('TH'),
                                Type.Literal('TJ'),
                                Type.Literal('TK'),
                                Type.Literal('TL'),
                                Type.Literal('TM'),
                                Type.Literal('TN'),
                                Type.Literal('TO'),
                                Type.Literal('TR'),
                                Type.Literal('TT'),
                                Type.Literal('TV'),
                                Type.Literal('TW'),
                                Type.Literal('TZ'),
                                Type.Literal('UA'),
                                Type.Literal('UG'),
                                Type.Literal('UM'),
                                Type.Literal('US'),
                                Type.Literal('UY'),
                                Type.Literal('UZ'),
                                Type.Literal('VA'),
                                Type.Literal('VC'),
                                Type.Literal('VE'),
                                Type.Literal('VG'),
                                Type.Literal('VI'),
                                Type.Literal('VN'),
                                Type.Literal('VU'),
                                Type.Literal('WF'),
                                Type.Literal('WS'),
                                Type.Literal('XK'),
                                Type.Literal('YE'),
                                Type.Literal('YT'),
                                Type.Literal('ZA'),
                                Type.Literal('ZM'),
                                Type.Literal('ZW'),
                              ],
                              { description: 'Country code (ISO 3166-1 alpha-2)' },
                            ),
                          }),
                          { description: 'Countries' },
                        ),
                      ),
                      fqdns: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'Fully qualified domain names or wildcard patterns.',
                        }),
                      ),
                      siteSpecificVlans: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Integer({ description: 'VLAN ID (1-4094)' }),
                            address: Type.Optional(
                              Type.Object(
                                {
                                  offsets: Type.Optional(
                                    Type.Object(
                                      {
                                        ipv4: Type.Optional(
                                          Type.Integer({
                                            description:
                                              'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                          }),
                                        ),
                                        ipv6: Type.Optional(
                                          Type.String({
                                            description:
                                              "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                          }),
                                        ),
                                      },
                                      {
                                        description:
                                          "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                                      },
                                    ),
                                  ),
                                },
                                {
                                  description:
                                    "Address offsets added to the VLAN's base network address to form the target host address",
                                },
                              ),
                            ),
                          }),
                          { description: 'Site-specific VLANs with address offset configuration.' },
                        ),
                      ),
                    },
                    {
                      description:
                        "Destination criteria values (not present if 'any' is in matchCriteria)",
                    },
                  ),
                ),
              },
              {
                description:
                  'Destination traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
              },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules/:ruleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), ruleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/firewall/rulesets/:rulesetId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), rulesetId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'Name of the firewall ruleset' })),
          description: Type.Optional(
            Type.String({ description: 'Description of the firewall ruleset' }),
          ),
        },
        { examples: [{ name: 'Block Social Media', description: 'Block all Social Media' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/firewall/rulesets/:rulesetId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), rulesetId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        policyIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'Name of the policy' }),
          description: Type.Optional(Type.String({ description: 'Description of the policy' })),
        },
        { examples: [{ name: 'My policy', description: 'My policy description' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/assign',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          policy: Type.Object(
            { id: Type.String({ description: 'Policy ID' }) },
            { description: 'Policy to assign adaptive policy groups to' },
          ),
          adaptivePolicyGroups: Type.Array(
            Type.Object({ id: Type.String({ description: 'Adaptive policy group ID' }) }),
            { description: 'Adaptive policy groups to assign' },
          ),
        },
        { examples: [{ policy: { id: '123' }, adaptivePolicyGroups: [{ id: '1234' }] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/assignments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        assignmentIds: Type.Optional(Type.Array(Type.String())),
        policyIds: Type.Optional(Type.Array(Type.String())),
        adaptivePolicyGroupIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/remove',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          policy: Type.Object(
            { id: Type.String({ description: 'Policy ID' }) },
            { description: 'Policy to remove adaptive policy groups from' },
          ),
          adaptivePolicyGroups: Type.Array(
            Type.Object({ id: Type.String({ description: 'Adaptive policy group ID' }) }),
            { description: 'Adaptive policy groups to remove' },
          ),
        },
        { examples: [{ policy: { id: '123' }, adaptivePolicyGroups: [{ id: '1234' }] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assign',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          policy: Type.Object(
            { id: Type.String({ description: 'Policy ID' }) },
            { description: 'Policy to assign VLANs to' },
          ),
          vlans: Type.Array(
            Type.Object({ interfaceId: Type.String({ description: 'Interface ID of the VLAN' }) }),
            { description: 'VLANs to assign' },
          ),
        },
        {
          examples: [
            { policy: { id: '123' }, vlans: [{ interfaceId: 'L_123456789012345678_vlan_4' }] },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assignments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        assignmentIds: Type.Optional(Type.Array(Type.String())),
        policyIds: Type.Optional(Type.Array(Type.String())),
        interfaceIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assignments/byVlan',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(Type.String()),
        vlanIds: Type.Optional(Type.Array(Type.String())),
        interfaceIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/remove',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          policy: Type.Object(
            { id: Type.String({ description: 'Policy ID' }) },
            { description: 'Policy to remove VLANs from' },
          ),
          vlans: Type.Array(
            Type.Object({ interfaceId: Type.String({ description: 'Interface ID of the VLAN' }) }),
            { description: 'VLANs to remove' },
          ),
        },
        {
          examples: [
            { policy: { id: '123' }, vlans: [{ interfaceId: 'L_123456789012345678_vlan_4' }] },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        rulesetIds: Type.Optional(Type.Array(Type.String())),
        policyIds: Type.Optional(Type.Array(Type.String())),
        assignmentIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          rulesetId: Type.String({ description: 'ID of the ruleset to assign' }),
          policyId: Type.String({ description: 'ID of the policy to assign the ruleset to' }),
          priority: Type.Optional(
            Type.Integer({
              description: 'Priority of the ruleset assignment (lower numbers = higher priority)',
              default: 1,
            }),
          ),
          staged: Type.Optional(
            Type.Boolean({
              description: 'Stage an assignment without applying it immediately to the policy',
            }),
          ),
        },
        { examples: [{ rulesetId: '456', policyId: '789', priority: 1, staged: false }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/commit',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          policy: Type.Object(
            { id: Type.String({ description: 'Policy ID' }) },
            { description: 'Policy in which all staged rulesets will be committed' },
          ),
        },
        { examples: [{ policy: { id: '123' } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/:assignmentId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), assignmentId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          rulesetId: Type.Optional(Type.String({ description: 'ID of the ruleset to assign' })),
          policyId: Type.Optional(
            Type.String({ description: 'ID of the policy to assign the ruleset to' }),
          ),
          priority: Type.Optional(
            Type.Integer({
              description: 'Priority of the ruleset assignment (lower numbers = higher priority)',
            }),
          ),
        },
        { examples: [{ rulesetId: '456', policyId: '789', priority: 1 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/:assignmentId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), assignmentId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/networks',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        policyIds: Type.Optional(Type.Array(Type.String())),
        networkIds: Type.Optional(Type.Array(Type.String())),
        firewallTypes: Type.Optional(Type.Array(Type.Literal('vpnInbound'))),
        name: Type.Optional(Type.String()),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        assignmentIds: Type.Optional(Type.Array(Type.String())),
        policyIds: Type.Optional(Type.Array(Type.String())),
        networkIds: Type.Optional(Type.Array(Type.String())),
        firewallTypes: Type.Optional(Type.Array(Type.Literal('vpnInbound'))),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments/bulkAssign',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          policy: Type.Object(
            { id: Type.String({ description: 'Policy ID' }) },
            { description: 'Policy to assign network enforcement targets to' },
          ),
          targets: Type.Array(
            Type.Object({
              network: Type.Object(
                { id: Type.String({ description: 'Network ID' }) },
                { description: 'Network to assign to the policy' },
              ),
              firewall: Type.Object(
                {
                  type: Type.Literal('vpnInbound', {
                    description:
                      "The type of network enforcement target that will determine where a policy's rules will be applied",
                  }),
                },
                { description: 'Firewall configurations for the network enforcement target' },
              ),
            }),
            {
              description:
                'Network enforcement targets to assign to the specified policy. Maximum 1000 per request.',
            },
          ),
        },
        {
          examples: [
            {
              policy: { id: '12345' },
              targets: [
                { network: { id: 'N_123456789012345678' }, firewall: { type: 'vpnInbound' } },
              ],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments/bulkDelete',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          policy: Type.Object(
            { id: Type.String({ description: 'Policy ID' }) },
            { description: 'Policy to remove network enforcement targets from' },
          ),
          targets: Type.Array(
            Type.Object({
              network: Type.Object(
                { id: Type.String({ description: 'Network ID' }) },
                { description: 'Network to remove from the policy' },
              ),
              firewall: Type.Object(
                {
                  type: Type.Literal('vpnInbound', {
                    description:
                      "The type of network enforcement target that determines where a policy's rules will be applied",
                  }),
                },
                { description: 'Firewall to remove from the policy' },
              ),
            }),
            {
              description:
                'Network enforcement targets to remove for the specified policy. Maximum 1000 per request.',
            },
          ),
        },
        {
          examples: [
            {
              policy: { id: '12345' },
              targets: [
                { network: { id: 'N_123456789012345678' }, firewall: { type: 'vpnInbound' } },
              ],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/group/policies/:policyId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), policyId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'Name of the policy' })),
          description: Type.Optional(Type.String({ description: 'Description of the policy' })),
        },
        { examples: [{ name: 'My policy', description: 'My policy description' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/group/policies/:policyId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), policyId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policyObjects',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            description:
              'Name of a policy object, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
          }),
          category: Type.String({
            description: 'Category of a policy object (one of: adaptivePolicy, network)',
          }),
          type: Type.Union(
            [Type.Literal('adaptivePolicyIpv4Cidr'), Type.Literal('cidr'), Type.Literal('fqdn')],
            {
              description:
                'Type of a policy object (one of: adaptivePolicyIpv4Cidr, cidr, fqdn). DEPRECATED: `ipAndMask` is deprecated and will be removed in a future release. Use `cidr` instead.',
            },
          ),
          cidr: Type.Optional(
            Type.String({ description: 'CIDR Value of a policy object (e.g. 10.11.12.1/24")' }),
          ),
          fqdn: Type.Optional(
            Type.String({
              description: 'Fully qualified domain name of policy object (e.g. "example.com")',
            }),
          ),
          mask: Type.Optional(
            Type.String({
              description:
                'Mask of a policy object (e.g. "255.255.0.0"). Used only with deprecated `type=ipAndMask`.',
            }),
          ),
          ip: Type.Optional(
            Type.String({
              description:
                'IP Address of a policy object (e.g. "1.2.3.4"). Used only with deprecated `type=ipAndMask`.',
            }),
          ),
          groupIds: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The IDs of policy object groups the policy object belongs to',
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects/groups',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policyObjects/groups',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({
            description:
              'A name for the group of network addresses, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
          }),
          category: Type.Optional(
            Type.String({
              description:
                'Category of a policy object group (one of: NetworkObjectGroup, GeoLocationGroup, PortObjectGroup, ApplicationGroup)',
            }),
          ),
          objectIds: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "A list of Policy Object ID's that this NetworkObjectGroup should be associated to (note: these ID's will replace the existing associated Policy Objects)",
            }),
          ),
        },
        {
          examples: [
            {
              name: 'Web Servers - Datacenter 10',
              category: 'NetworkObjectGroup',
              objectIds: ['100'],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), policyObjectGroupId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), policyObjectGroupId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({
              description:
                'A name for the group of network addresses, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
            }),
          ),
          objectIds: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "A list of Policy Object ID's that this NetworkObjectGroup should be associated to (note: these ID's will replace the existing associated Policy Objects)",
            }),
          ),
        },
        { examples: [{ name: 'Web Servers - Datacenter 10', objectIds: ['100'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), policyObjectGroupId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects/:policyObjectId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), policyObjectId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policyObjects/:policyObjectId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), policyObjectId: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({
              description:
                'Name of a policy object, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
            }),
          ),
          cidr: Type.Optional(
            Type.String({ description: 'CIDR Value of a policy object (e.g. 10.11.12.1/24")' }),
          ),
          fqdn: Type.Optional(
            Type.String({
              description: 'Fully qualified domain name of policy object (e.g. "example.com")',
            }),
          ),
          mask: Type.Optional(
            Type.String({
              description:
                'Mask of a policy object (e.g. "255.255.0.0"). Used only with deprecated `type=ipAndMask`.',
            }),
          ),
          ip: Type.Optional(
            Type.String({
              description:
                'IP Address of a policy object (e.g. "1.2.3.4"). Used only with deprecated `type=ipAndMask`.',
            }),
          ),
          groupIds: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The IDs of policy object groups the policy object belongs to',
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policyObjects/:policyObjectId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), policyObjectId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/saml',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/saml',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          enabled: Type.Optional(
            Type.Boolean({ description: 'Boolean for updating SAML SSO enabled settings.' }),
          ),
          spInitiated: Type.Optional(
            Type.Object(
              {
                subdomain: Type.Optional(
                  Type.String({ description: "Organization's unique SSO identifier" }),
                ),
                idpId: Type.Optional(
                  Type.String({ description: 'SAML IdP ID for SP-Initiated SSO Authentication' }),
                ),
              },
              { description: 'SP-Initiated SSO settings' },
            ),
          ),
        },
        {
          examples: [
            {
              enabled: true,
              spInitiated: { subdomain: 'example_subdomain', idpId: 'uu3H_bx28Nnd' },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/saml/idps',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/saml/idps',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          x509certSha1Fingerprint: Type.String({
            description:
              'Fingerprint (SHA1) of the SAML certificate provided by your Identity Provider (IdP). This will be used for encryption / validation.',
          }),
          ssoLoginUrl: Type.Optional(
            Type.String({
              description:
                'Dashboard will redirect users to this URL to log in again when their sessions expire.',
            }),
          ),
          sloLogoutUrl: Type.Optional(
            Type.String({
              description: 'Dashboard will redirect users to this URL when they sign out.',
            }),
          ),
        },
        {
          examples: [
            {
              x509certSha1Fingerprint:
                '00:11:22:33:44:55:66:77:88:99:00:11:22:33:44:55:66:77:88:99',
              ssoLoginUrl:
                'https://onelogin.com/trust/saml2/http-post/sso/3de5f942-e7b8-4cb9-94e3-85828111158b',
              sloLogoutUrl: 'https://onelogin.com/trust/saml2/http-redirect/slo/4155000',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/saml/idps/:idpId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), idpId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/saml/idps/:idpId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), idpId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          x509certSha1Fingerprint: Type.Optional(
            Type.String({
              description:
                'Fingerprint (SHA1) of the SAML certificate provided by your Identity Provider (IdP). This will be used for encryption / validation.',
            }),
          ),
          ssoLoginUrl: Type.Optional(
            Type.String({
              description:
                'Dashboard will redirect users to this URL to log in again when their sessions expire.',
            }),
          ),
          sloLogoutUrl: Type.Optional(
            Type.String({
              description: 'Dashboard will redirect users to this URL when they sign out.',
            }),
          ),
        },
        {
          examples: [
            {
              x509certSha1Fingerprint:
                '00:11:22:33:44:55:66:77:88:99:00:11:22:33:44:55:66:77:88:99',
              ssoLoginUrl:
                'https://onelogin.com/trust/saml2/http-post/sso/3de5f942-e7b8-4cb9-94e3-85828111158b',
              sloLogoutUrl: 'https://onelogin.com/trust/saml2/http-redirect/slo/4155000',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/saml/idps/:idpId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), idpId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/samlRoles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          role: Type.String({ description: 'The role of the SAML administrator' }),
          orgAccess: Type.String({
            description:
              "The privilege of the SAML administrator on the organization. Can be one of 'none', 'read-only', 'full' or 'enterprise' or a custom role in the format custom-role:ID:NAME.",
          }),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                tag: Type.String({ description: 'The name of the tag' }),
                access: Type.String({
                  description:
                    "The privilege of the SAML administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only' or a custom role in the format custom-role:ID.",
                }),
              }),
              { description: 'The list of tags that the SAML administrator has privileges on' },
            ),
          ),
          networks: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.String({ description: 'The network ID' }),
                access: Type.String({
                  description:
                    "The privilege of the SAML administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'ssid-admin', 'port-tags', 'switchport' or 'switch-port-manager' or a custom role in the format custom-role:ID.",
                }),
              }),
              { description: 'The list of networks that the SAML administrator has privileges on' },
            ),
          ),
        },
        {
          examples: [
            {
              role: 'myrole',
              orgAccess: 'none',
              tags: [{ tag: 'west', access: 'read-only' }],
              networks: [{ id: 'N_24329156', access: 'full' }],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), samlRoleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), samlRoleId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          role: Type.Optional(Type.String({ description: 'The role of the SAML administrator' })),
          orgAccess: Type.Optional(
            Type.String({
              description:
                "The privilege of the SAML administrator on the organization. Can be one of 'none', 'read-only', 'full' or 'enterprise' or a custom role in the format custom-role:ID:NAME.",
            }),
          ),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                tag: Type.String({ description: 'The name of the tag' }),
                access: Type.String({
                  description:
                    "The privilege of the SAML administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only' or a custom role in the format custom-role:ID.",
                }),
              }),
              { description: 'The list of tags that the SAML administrator has privileges on' },
            ),
          ),
          networks: Type.Optional(
            Type.Array(
              Type.Object({
                id: Type.String({ description: 'The network ID' }),
                access: Type.String({
                  description:
                    "The privilege of the SAML administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'ssid-admin', 'port-tags', 'switchport' or 'switch-port-manager' or a custom role in the format custom-role:ID.",
                }),
              }),
              { description: 'The list of networks that the SAML administrator has privileges on' },
            ),
          ),
        },
        {
          examples: [
            {
              role: 'myrole',
              orgAccess: 'none',
              tags: [{ tag: 'west', access: 'read-only' }],
              networks: [{ id: 'N_24329156', access: 'full' }],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), samlRoleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/connectors',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/connectors/batchDelete',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Optional(
            Type.Array(
              Type.Object({ connectorId: Type.String({ description: 'Connector ID to delete' }) }),
              { description: 'List of connectors to delete (maximum 20 items)' },
            ),
          ),
        },
        { examples: [{ items: [{ connectorId: '123' }] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/integrations',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          api: Type.Object(
            {
              key: Type.String({ description: 'The API key generated for the Secure Access org' }),
              secret: Type.String({
                description: 'The API secret generated for the Secure Access org',
              }),
            },
            { description: 'API credentials' },
          ),
        },
        { examples: [{ api: { key: 'myApiKey', secret: 'myApiSecret' } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/integrations/:integrationId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), integrationId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/sase/integrations/:integrationId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), integrationId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/networks/eligible',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/regions',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        status: Type.Optional(
          Type.Union([
            Type.Literal('bad NAT'),
            Type.Literal('bad tunnel'),
            Type.Literal('dormant'),
            Type.Literal('good'),
            Type.Literal('many bad tunnels'),
            Type.Literal('no registry'),
            Type.Literal('offline'),
          ]),
        ),
        siteId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/sites/attach',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Object({
              network: Type.Object(
                { id: Type.String({ description: 'Network ID of the site to attach' }) },
                { description: 'Meraki SD-WAN Network to be attached.' },
              ),
              region: Type.Object(
                {
                  slug: Type.String({
                    description: 'Unique identifying slug for the region to attach the site in.',
                  }),
                },
                { description: 'Region metadata for the site.' },
              ),
            }),
            {
              description:
                'List of Meraki SD-WAN sites with the associated regions to be attached.',
            },
          ),
        },
        {
          examples: [
            { items: [{ network: { id: 'N_1234567890' }, region: { slug: 'us-west-1' } }] },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites/connectivity/history/bySite',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        siteIds: Type.Optional(Type.Array(Type.String())),
        timespan: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites/connectivity/overview',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/sites/detach',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Optional(
            Type.Array(
              Type.Object({
                siteId: Type.String({ description: 'Site IDs of the sites to detach' }),
              }),
              { description: 'List of Secure Access sites to be detached.' },
            ),
          ),
        },
        { examples: [{ items: [{ siteId: '1234567890' }] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sase/sites/:siteId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), siteId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          siteId: Type.Optional(Type.String({ description: 'Site ID of the site to update' })),
          routing: Type.Optional(
            Type.Object(
              {
                defaultRoute: Type.Object(
                  {
                    enabled: Type.Boolean({
                      description: 'Whether the site has default route enabled',
                    }),
                  },
                  { description: 'Default route configuration for the site' },
                ),
              },
              { description: 'Routing configuration for the site' },
            ),
          ),
        },
        { examples: [{ siteId: '1234', routing: { defaultRoute: { enabled: true } } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/gateways/connections/latest',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        sensorSerials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/readings/history',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 604800,
              () => 'must be <= 604800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        metrics: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apparentPower'),
              Type.Literal('battery'),
              Type.Literal('button'),
              Type.Literal('co2'),
              Type.Literal('current'),
              Type.Literal('door'),
              Type.Literal('downstreamPower'),
              Type.Literal('frequency'),
              Type.Literal('humidity'),
              Type.Literal('indoorAirQuality'),
              Type.Literal('noise'),
              Type.Literal('pm25'),
              Type.Literal('powerFactor'),
              Type.Literal('realPower'),
              Type.Literal('remoteLockoutSwitch'),
              Type.Literal('temperature'),
              Type.Literal('tvoc'),
              Type.Literal('voltage'),
              Type.Literal('water'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/readings/latest',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        metrics: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('apparentPower'),
              Type.Literal('battery'),
              Type.Literal('button'),
              Type.Literal('co2'),
              Type.Literal('current'),
              Type.Literal('door'),
              Type.Literal('downstreamPower'),
              Type.Literal('frequency'),
              Type.Literal('humidity'),
              Type.Literal('indoorAirQuality'),
              Type.Literal('noise'),
              Type.Literal('pm25'),
              Type.Literal('powerFactor'),
              Type.Literal('rawTemperature'),
              Type.Literal('realPower'),
              Type.Literal('remoteLockoutSwitch'),
              Type.Literal('temperature'),
              Type.Literal('tvoc'),
              Type.Literal('voltage'),
              Type.Literal('water'),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/admins/roles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sm/admins/roles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'The name of the Limited Access Role' }),
          scope: Type.Optional(
            Type.Union(
              [
                Type.Literal('all_tags'),
                Type.Literal('some'),
                Type.Literal('without_all_tags'),
                Type.Literal('without_some'),
              ],
              { description: 'The scope of the Limited Access Role' },
            ),
          ),
          tags: Type.Optional(
            Type.Array(Type.String(), { description: 'The tags of the Limited Access Role' }),
          ),
        },
        { examples: [{ name: 'sample name', scope: 'all_tags', tags: ['tag'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), roleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), roleId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'The name of the Limited Access Role' })),
          scope: Type.Optional(
            Type.Union(
              [
                Type.Literal('all_tags'),
                Type.Literal('some'),
                Type.Literal('without_all_tags'),
                Type.Literal('without_some'),
              ],
              { description: 'The scope of the Limited Access Role' },
            ),
          ),
          tags: Type.Optional(
            Type.Array(Type.String(), { description: 'The tags of the Limited Access Role' }),
          ),
        },
        { examples: [{ name: 'sample name', scope: 'all_tags', tags: ['tag'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), roleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/apnsCert',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sm/sentry/policies/assignments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Object({
              networkId: Type.String({ description: 'The Id of the Network' }),
              policies: Type.Optional(
                Type.Array(
                  Type.Object({
                    policyId: Type.Optional(
                      Type.String({
                        description: 'The Sentry Policy Id, if updating an existing Sentry Policy',
                      }),
                    ),
                    smNetworkId: Type.String({
                      description: 'The Id of the Systems Manager Network',
                    }),
                    scope: Type.Union(
                      [
                        Type.Literal('all'),
                        Type.Literal('none'),
                        Type.Literal('withAll'),
                        Type.Literal('withAny'),
                        Type.Literal('withoutAll'),
                        Type.Literal('withoutAny'),
                      ],
                      { description: 'The scope of the Sentry Policy' },
                    ),
                    tags: Type.Array(Type.String(), {
                      description: 'The tags for the Sentry Policy',
                    }),
                    groupPolicyId: Type.String({ description: 'The Group Policy Id' }),
                  }),
                  { description: 'Array of Sentry Group Policies for the Network' },
                ),
              ),
            }),
            { description: 'Sentry Group Policies for the Organization keyed by Network Id' },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/sentry/policies/assignments/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/vppAccounts',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/vppAccounts/:vppAccountId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), vppAccountId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/snmp',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/snmp',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          v2cEnabled: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating whether SNMP version 2c is enabled for the organization.',
            }),
          ),
          v3Enabled: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating whether SNMP version 3 is enabled for the organization.',
            }),
          ),
          v3AuthMode: Type.Optional(
            Type.Union(
              [
                Type.Literal('MD5'),
                Type.Literal('SHA'),
                Type.Literal('SHA256'),
                Type.Literal('SHA384'),
                Type.Literal('SHA512'),
              ],
              {
                description:
                  "The SNMP version 3 authentication mode. Can be one of 'SHA', 'MD5', 'SHA256', 'SHA384', or 'SHA512'. MD5 is not supported in the Cisco Meraki US Government Region.",
              },
            ),
          ),
          v3AuthPass: Type.Optional(
            Type.String({
              description:
                'The SNMP version 3 authentication password. Must be at least 8 characters if specified.',
            }),
          ),
          v3PrivMode: Type.Optional(
            Type.Union([Type.Literal('AES128'), Type.Literal('DES')], {
              description: "The SNMP version 3 privacy mode. Can be either 'DES' or 'AES128'.",
            }),
          ),
          v3PrivPass: Type.Optional(
            Type.String({
              description:
                'The SNMP version 3 privacy password. Must be at least 8 characters if specified.',
            }),
          ),
          peerIps: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The list of IPv4 addresses that are allowed to access the SNMP server.',
            }),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/spaces/integrate/status',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/spaces/integration/remove',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/splash/assets/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/splash/assets/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/splash/themes',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/splash/themes',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'theme name' })),
          baseTheme: Type.Optional(Type.String({ description: 'base theme id ' })),
        },
        { examples: [{}] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/splash/themes/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/splash/themes/:themeIdentifier/assets',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), themeIdentifier: Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: 'File name. Will overwrite files with same name.' }),
          ),
          content: Type.Optional(
            Type.String({ description: 'a file containing the asset content' }),
          ),
        },
        { examples: [{}] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/dailyConsumerMetrics/networks',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2764800,
              () => 'must be <= 2764800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/deviceCategories',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/deviceCategories/aggregated',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2764800,
              () => 'must be <= 2764800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/devices',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2764800,
              () => 'must be <= 2764800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/networks',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2764800,
              () => 'must be <= 2764800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/networks/aggregated',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2764800,
              () => 'must be <= 2764800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/switch/power/history',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 16070400,
              () => 'must be <= 16070400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/appliances/byUtilization',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkTag: Type.Optional(Type.String()),
        deviceTag: Type.Optional(Type.String()),
        quantity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssidName: Type.Optional(Type.String()),
        usageUplink: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1500,
                () => 'must be >= 1500',
              ),
              (value) => Number(value) <= 16070400,
              () => 'must be <= 16070400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/applications/byUsage',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkTag: Type.Optional(Type.String()),
        device: Type.Optional(Type.String()),
        networkId: Type.Optional(Type.String()),
        quantity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssidName: Type.Optional(Type.String()),
        usageUplink: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1500,
                () => 'must be >= 1500',
              ),
              (value) => Number(value) <= 16070400,
              () => 'must be <= 16070400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/applications/categories/byUsage',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkTag: Type.Optional(Type.String()),
        deviceTag: Type.Optional(Type.String()),
        networkId: Type.Optional(Type.String()),
        quantity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssidName: Type.Optional(Type.String()),
        usageUplink: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1500,
                () => 'must be >= 1500',
              ),
              (value) => Number(value) <= 16070400,
              () => 'must be <= 16070400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/clients/byUsage',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkTag: Type.Optional(Type.String()),
        deviceTag: Type.Optional(Type.String()),
        quantity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssidName: Type.Optional(Type.String()),
        usageUplink: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 28800,
                () => 'must be >= 28800',
              ),
              (value) => Number(value) <= 16070400,
              () => 'must be <= 16070400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/clients/manufacturers/byUsage',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkTag: Type.Optional(Type.String()),
        deviceTag: Type.Optional(Type.String()),
        quantity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssidName: Type.Optional(Type.String()),
        usageUplink: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 16070400,
              () => 'must be <= 16070400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/devices/byUsage',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkTag: Type.Optional(Type.String()),
        deviceTag: Type.Optional(Type.String()),
        quantity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssidName: Type.Optional(Type.String()),
        usageUplink: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 28800,
                () => 'must be >= 28800',
              ),
              (value) => Number(value) <= 16070400,
              () => 'must be <= 16070400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/devices/models/byUsage',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkTag: Type.Optional(Type.String()),
        deviceTag: Type.Optional(Type.String()),
        quantity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssidName: Type.Optional(Type.String()),
        usageUplink: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 28800,
                () => 'must be >= 28800',
              ),
              (value) => Number(value) <= 16070400,
              () => 'must be <= 16070400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/networks/byStatus',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkTag: Type.Optional(Type.String()),
        deviceTag: Type.Optional(Type.String()),
        quantity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssidName: Type.Optional(Type.String()),
        usageUplink: Type.Optional(Type.String()),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/ssids/byUsage',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkTag: Type.Optional(Type.String()),
        deviceTag: Type.Optional(Type.String()),
        quantity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssidName: Type.Optional(Type.String()),
        usageUplink: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 28800,
                () => 'must be >= 28800',
              ),
              (value) => Number(value) <= 16070400,
              () => 'must be <= 16070400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/switches/byEnergyUsage',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkTag: Type.Optional(Type.String()),
        deviceTag: Type.Optional(Type.String()),
        quantity: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssidName: Type.Optional(Type.String()),
        usageUplink: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1500,
                () => 'must be >= 1500',
              ),
              (value) => Number(value) <= 16070400,
              () => 'must be <= 16070400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/switch/devices/clone',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          sourceSerial: Type.String({
            description:
              'Serial number of the source switch (must be on a network not bound to a template)',
          }),
          targetSerials: Type.Array(Type.String(), {
            description:
              'Array of serial numbers of one or more target switches (must be on a network not bound to a template)',
          }),
        },
        {
          examples: [
            {
              sourceSerial: 'Q234-ABCD-5678',
              targetSerials: ['Q234-ABCD-0001', 'Q234-ABCD-0002', 'Q234-ABCD-0003'],
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/bySwitch',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        configurationUpdatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        mac: Type.Optional(Type.String()),
        macs: Type.Optional(Type.Array(Type.String())),
        name: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        portProfileIds: Type.Optional(Type.Array(Type.String())),
        serial: Type.Optional(Type.String()),
        serials: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/clients/overview/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        configurationUpdatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        mac: Type.Optional(Type.String()),
        macs: Type.Optional(Type.Array(Type.String())),
        name: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        portProfileIds: Type.Optional(Type.Array(Type.String())),
        serial: Type.Optional(Type.String()),
        serials: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/overview',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 43200,
                () => 'must be >= 43200',
              ),
              (value) => Number(value) <= 16070400,
              () => 'must be <= 16070400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/statuses/bySwitch',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        configurationUpdatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        mac: Type.Optional(Type.String()),
        macs: Type.Optional(Type.Array(Type.String())),
        name: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        portProfileIds: Type.Optional(Type.Array(Type.String())),
        serial: Type.Optional(Type.String()),
        serials: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/topology/discovery/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        configurationUpdatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        mac: Type.Optional(Type.String()),
        macs: Type.Optional(Type.Array(Type.String())),
        name: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        portProfileIds: Type.Optional(Type.Array(Type.String())),
        serial: Type.Optional(Type.String()),
        serials: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/usage/history/byDevice/byInterval',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        interval: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        configurationUpdatedAfter: Type.Optional(Type.String({ format: 'date-time' })),
        mac: Type.Optional(Type.String()),
        macs: Type.Optional(Type.Array(Type.String())),
        name: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        portProfileIds: Type.Optional(Type.Array(Type.String())),
        serial: Type.Optional(Type.String()),
        serials: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/uplinks/statuses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        iccids: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/alertTypes',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        productType: Type.Optional(
          Type.Union([
            Type.Literal('appliance'),
            Type.Literal('camera'),
            Type.Literal('cellularGateway'),
            Type.Literal('platform'),
            Type.Literal('sensor'),
            Type.Literal('sm'),
            Type.Literal('switch'),
            Type.Literal('wireless'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/callbacks/statuses/:callbackId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), callbackId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/logs',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2592000,
              () => 'must be <= 2592000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        url: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/airMarshal/rules',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/airMarshal/settings/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/connections/impacted/byNetwork/bySsid',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        networkGroupIds: Type.Optional(Type.Array(Type.String())),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 300,
                () => 'must be >= 300',
              ),
              (value) => Number(value) <= 604800,
              () => 'must be <= 604800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/overview/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        campusGatewayClusterIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 3600,
                () => 'must be >= 3600',
              ),
              (value) => Number(value) <= 604800,
              () => 'must be <= 604800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        networkIds: Type.Optional(Type.Array(Type.String())),
        networkGroupIds: Type.Optional(Type.Array(Type.String())),
        gatewayNetworkIds: Type.Optional(Type.Array(Type.String())),
        usageUnits: Type.Optional(
          Type.Union([
            Type.Literal('GB'),
            Type.Literal('KB'),
            Type.Literal('MB'),
            Type.Literal('TB'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/byNetwork/bySsid',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 3600,
                () => 'must be >= 3600',
              ),
              (value) => Number(value) <= 604800,
              () => 'must be <= 604800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        networkIds: Type.Optional(Type.Array(Type.String())),
        networkGroupIds: Type.Optional(Type.Array(Type.String())),
        ssidIds: Type.Optional(Type.Array(Type.String())),
        ssidNames: Type.Optional(Type.Array(Type.String())),
        gatewayNetworkIds: Type.Optional(Type.Array(Type.String())),
        usageUnits: Type.Optional(
          Type.Union([
            Type.Literal('GB'),
            Type.Literal('KB'),
            Type.Literal('MB'),
            Type.Literal('TB'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/bySsid',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 3600,
                () => 'must be >= 3600',
              ),
              (value) => Number(value) <= 604800,
              () => 'must be <= 604800',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ssidNames: Type.Optional(Type.Array(Type.String())),
        networkIds: Type.Optional(Type.Array(Type.String())),
        networkGroupIds: Type.Optional(Type.Array(Type.String())),
        gatewayNetworkIds: Type.Optional(Type.Array(Type.String())),
        usageUnits: Type.Optional(
          Type.Union([
            Type.Literal('GB'),
            Type.Literal('KB'),
            Type.Literal('MB'),
            Type.Literal('TB'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 7776000,
              () => 'must be <= 7776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        interval: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 7776000,
              () => 'must be <= 7776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        interval: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/history/byDevice/byInterval',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        interval: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/history/byNetwork/byInterval',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        interval: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/ethernet/statuses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byClient',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        ssids: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        bands: Type.Optional(Type.Array(Type.String())),
        macs: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 300,
                () => 'must be >= 300',
              ),
              (value) => Number(value) <= 7776000,
              () => 'must be <= 7776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        ssids: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        bands: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 300,
                () => 'must be >= 300',
              ),
              (value) => Number(value) <= 7776000,
              () => 'must be <= 7776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        ssids: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        bands: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 300,
                () => 'must be >= 300',
              ),
              (value) => Number(value) <= 7776000,
              () => 'must be <= 7776000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/power/mode/history',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 86400,
              () => 'must be <= 86400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        sortBy: Type.Optional(
          Type.Union([
            Type.Literal('afterAction'),
            Type.Literal('createdAt'),
            Type.Literal('deploymentId'),
            Type.Literal('name'),
            Type.Literal('status'),
          ]),
        ),
        sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        deploymentType: Type.Optional(
          Type.Union([Type.Literal('deploy'), Type.Literal('replace')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Object({
              deploymentId: Type.Optional(
                Type.String({ description: 'zero touch deployment request identifier' }),
              ),
              devices: Type.Object(
                {
                  old: Type.Optional(
                    Type.Object(
                      {
                        serial: Type.Optional(
                          Type.String({ description: 'Serial number of the old device' }),
                        ),
                        afterAction: Type.Optional(
                          Type.String({ description: 'Action to be taken on the old device' }),
                        ),
                        name: Type.Optional(Type.String({ description: 'Name of the old device' })),
                        model: Type.Optional(
                          Type.String({ description: 'Model of the old device' }),
                        ),
                        mac: Type.Optional(
                          Type.String({ description: 'MAC address of the old device' }),
                        ),
                        tags: Type.Optional(
                          Type.Array(Type.String(), { description: 'Tag(s) of the old device' }),
                        ),
                        rfProfile: Type.Optional(
                          Type.Object(
                            {
                              id: Type.Optional(
                                Type.String({ description: 'ID of the RF profile' }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'Name of the RF profile' }),
                              ),
                            },
                            { description: 'RF profile of the old device' },
                          ),
                        ),
                      },
                      { description: 'Old device' },
                    ),
                  ),
                  new: Type.Object(
                    {
                      serial: Type.Optional(
                        Type.String({ description: 'Serial number of the new device' }),
                      ),
                      name: Type.Optional(
                        Type.String({
                          description: 'Name of the new device or serial number if not named',
                        }),
                      ),
                      model: Type.Optional(Type.String({ description: 'Model of the new device' })),
                      mac: Type.Optional(
                        Type.String({ description: 'MAC address of the new device' }),
                      ),
                      tags: Type.Optional(
                        Type.Array(Type.String(), { description: 'Tag(s) of the new device' }),
                      ),
                      rfProfile: Type.Optional(
                        Type.Object(
                          {
                            id: Type.Optional(
                              Type.String({ description: 'ID of RfProfile for new device' }),
                            ),
                            name: Type.Optional(
                              Type.String({ description: 'Name of RfProfile for new device' }),
                            ),
                          },
                          { description: 'RF profile of the new device' },
                        ),
                      ),
                    },
                    { description: 'New device' },
                  ),
                },
                { description: 'An array composed of old and new devices' },
              ),
              status: Type.String({
                description:
                  'Status of the zero touch deployment request. enum = [ready, in progress, completed, failed]',
              }),
              type: Type.String({
                description: 'Type of the zero touch deployment request. enum = [deploy, replace]',
              }),
              network: Type.Optional(
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.String({
                        description: 'ID of the network the device is being added to',
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'Name of the network the device is being added to',
                      }),
                    ),
                  },
                  { description: 'Network information' },
                ),
              ),
              createdAt: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'Timestamp of when the zero touch deployment request was created',
                }),
              ),
              requestedAt: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'Timestamp of when the zero touch deployment request was created',
                }),
              ),
              lastUpdatedAt: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Timestamp of when the zero touch deployment request was last updated',
                }),
              ),
              completedAt: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'Timestamp of when the zero touch deployment request was completed',
                }),
              ),
              errors: Type.Optional(
                Type.Array(Type.String(), { description: 'Array of error message(s) if any' }),
              ),
            }),
            { description: 'List of zero touch deployments to create' },
          ),
          meta: Type.Optional(
            Type.Object(
              {
                counts: Type.Optional(
                  Type.Object(
                    {
                      items: Type.Optional(
                        Type.Object(
                          {
                            total: Type.Optional(
                              Type.Integer({
                                description: 'The total number of items in the dataset',
                              }),
                            ),
                            remaining: Type.Optional(
                              Type.Integer({
                                description:
                                  'The number of items in the dataset that are available on subsequent pages',
                              }),
                            ),
                          },
                          { description: 'Counts relating to the paginated items' },
                        ),
                      ),
                    },
                    { description: 'Counts relating to the paginated dataset' },
                  ),
                ),
              },
              { description: 'Metadata relevant to the paginated dataset' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          items: Type.Array(
            Type.Object({
              deploymentId: Type.Optional(
                Type.String({ description: 'zero touch deployment request identifier' }),
              ),
              devices: Type.Object(
                {
                  old: Type.Optional(
                    Type.Object(
                      {
                        serial: Type.Optional(
                          Type.String({ description: 'Serial number of the old device' }),
                        ),
                        afterAction: Type.Optional(
                          Type.String({ description: 'Action to be taken on the old device' }),
                        ),
                        name: Type.Optional(Type.String({ description: 'Name of the old device' })),
                        model: Type.Optional(
                          Type.String({ description: 'Model of the old device' }),
                        ),
                        mac: Type.Optional(
                          Type.String({ description: 'MAC address of the old device' }),
                        ),
                        tags: Type.Optional(
                          Type.Array(Type.String(), { description: 'Tag(s) of the old device' }),
                        ),
                        rfProfile: Type.Optional(
                          Type.Object(
                            {
                              id: Type.Optional(
                                Type.String({ description: 'ID of the RF profile' }),
                              ),
                              name: Type.Optional(
                                Type.String({ description: 'Name of the RF profile' }),
                              ),
                            },
                            { description: 'RF profile of the old device' },
                          ),
                        ),
                      },
                      { description: 'Old device' },
                    ),
                  ),
                  new: Type.Object(
                    {
                      serial: Type.Optional(
                        Type.String({ description: 'Serial number of the new device' }),
                      ),
                      name: Type.Optional(
                        Type.String({
                          description: 'Name of the new device or serial number if not named',
                        }),
                      ),
                      model: Type.Optional(Type.String({ description: 'Model of the new device' })),
                      mac: Type.Optional(
                        Type.String({ description: 'MAC address of the new device' }),
                      ),
                      tags: Type.Optional(
                        Type.Array(Type.String(), { description: 'Tag(s) of the new device' }),
                      ),
                      rfProfile: Type.Optional(
                        Type.Object(
                          {
                            id: Type.Optional(
                              Type.String({ description: 'ID of RfProfile for new device' }),
                            ),
                            name: Type.Optional(
                              Type.String({ description: 'Name of RfProfile for new device' }),
                            ),
                          },
                          { description: 'RF profile of the new device' },
                        ),
                      ),
                    },
                    { description: 'New device' },
                  ),
                },
                { description: 'An array composed of old and new devices' },
              ),
              status: Type.String({
                description:
                  'Status of the zero touch deployment request. enum = [ready, in progress, completed, failed]',
              }),
              type: Type.String({
                description: 'Type of the zero touch deployment request. enum = [deploy, replace]',
              }),
              network: Type.Optional(
                Type.Object(
                  {
                    id: Type.Optional(
                      Type.String({
                        description: 'ID of the network the device is being added to',
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description: 'Name of the network the device is being added to',
                      }),
                    ),
                  },
                  { description: 'Network information' },
                ),
              ),
              createdAt: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'Timestamp of when the zero touch deployment request was created',
                }),
              ),
              requestedAt: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'Timestamp of when the zero touch deployment request was created',
                }),
              ),
              lastUpdatedAt: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Timestamp of when the zero touch deployment request was last updated',
                }),
              ),
              completedAt: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description: 'Timestamp of when the zero touch deployment request was completed',
                }),
              ),
              errors: Type.Optional(
                Type.Array(Type.String(), { description: 'Array of error message(s) if any' }),
              ),
            }),
            { description: 'List of zero touch deployments to create' },
          ),
          meta: Type.Optional(
            Type.Object(
              {
                counts: Type.Optional(
                  Type.Object(
                    {
                      items: Type.Optional(
                        Type.Object(
                          {
                            total: Type.Optional(
                              Type.Integer({
                                description: 'The total number of items in the dataset',
                              }),
                            ),
                            remaining: Type.Optional(
                              Type.Integer({
                                description:
                                  'The number of items in the dataset that are available on subsequent pages',
                              }),
                            ),
                          },
                          { description: 'Counts relating to the paginated items' },
                        ),
                      ),
                    },
                    { description: 'Counts relating to the paginated dataset' },
                  ),
                ),
              },
              { description: 'Metadata relevant to the paginated dataset' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments/:deploymentId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), deploymentId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ certificateAuthorityIds: Type.Optional(Type.Array(Type.String())) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          status: Type.Optional(
            Type.String({
              description:
                'The "status" to update the Certificate Authority to. Only valid option is "trusted".',
            }),
          ),
          certificateAuthorityId: Type.Optional(
            Type.String({ description: 'The ID of the Certificate Authority to update.' }),
          ),
        },
        { examples: [{ status: 'trusted', certificateAuthorityId: '1234' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities/crls',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ certificateAuthorityIds: Type.Optional(Type.Array(Type.String())) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities/crls/deltas',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({ certificateAuthorityIds: Type.Optional(Type.Array(Type.String())) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/system/cpu/load/history',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 86400,
              () => 'must be <= 86400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/wirelessControllers/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        controllerSerials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/location/scanning/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/location/scanning/receivers',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/location/scanning/receivers',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          network: Type.Object(
            { id: Type.String({ description: 'Network ID' }) },
            { description: 'Add scanning API receiver for network' },
          ),
          url: Type.String({ description: 'Receiver Url' }),
          version: Type.String({ description: 'Scanning API Version' }),
          radio: Type.Object(
            { type: Type.String({ description: 'Radio Type whether WiFi or Bluetooth' }) },
            { description: 'Add scanning API Radio' },
          ),
          sharedSecret: Type.String({ description: 'Secret Value for Receiver' }),
        },
        {
          examples: [
            {
              network: { id: 'L_1234' },
              url: 'https://www.myreceiver.com',
              version: '3',
              radio: { type: 'Wi-Fi' },
              sharedSecret: 'mysecretvalue',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/location/scanning/receivers/:receiverId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), receiverId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          url: Type.Optional(Type.String({ description: 'Receiver Url' })),
          version: Type.Optional(Type.String({ description: 'Scanning API Version' })),
          radio: Type.Optional(
            Type.Object(
              {
                type: Type.Optional(
                  Type.String({ description: 'Radio Type whether WiFi or Bluetooth' }),
                ),
              },
              { description: 'Add scanning API Radio' },
            ),
          ),
        },
        {
          examples: [{ url: 'https://www.myreceiver.com', version: '3', radio: { type: 'Wi-Fi' } }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/location/scanning/receivers/:receiverId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), receiverId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/mqtt/settings',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/mqtt/settings',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          network: Type.Object(
            { id: Type.String({ description: 'Network ID' }) },
            { description: 'Add MQTT Settings for network' },
          ),
          mqtt: Type.Object(
            {
              enabled: Type.Boolean({ description: 'MQTT Enabled' }),
              topic: Type.Optional(Type.String({ description: 'MQTT Topic' })),
              messageFields: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Select fields to populate in MQTT messages. Valid types are: RSSI, AP MAC address, Client MAC address, Timestamp, Radio, Network ID, Beacon type, Raw payload, Client UUID, Client major value, Client minor value, Signal power, Band, Slot ID',
                }),
              ),
              publishing: Type.Optional(
                Type.Object(
                  {
                    frequency: Type.Optional(
                      Type.Integer({
                        description:
                          'MQTT Publishing Frequency in seconds. Will be between 1 and 2147483647. Default is 1 second',
                      }),
                    ),
                    qos: Type.Optional(
                      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
                        description: 'MQTT Publishing QoS. Valid types are: 0, 1, 2',
                      }),
                    ),
                  },
                  { description: 'MQTT Publishing Settings' },
                ),
              ),
              broker: Type.Optional(
                Type.Object(
                  { name: Type.Optional(Type.String({ description: 'Broker Config Name' })) },
                  { description: 'MQTT Broker Settings for network' },
                ),
              ),
            },
            { description: 'MQTT Settings for network' },
          ),
          ble: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(Type.Boolean({ description: 'BLE Enabled' })),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('all'),
                      Type.Literal('eddystone'),
                      Type.Literal('ibeacon'),
                      Type.Literal('unknown'),
                    ],
                    {
                      description:
                        'BLE type of clients to publish telemetry. Valid types are: all, ibeacon, eddystone, unknown',
                    },
                  ),
                ),
                flush: Type.Optional(
                  Type.Object(
                    {
                      frequency: Type.Optional(
                        Type.Integer({
                          description:
                            'BLE Flush frequency in seconds. Will be between 1 and 2147483647. Default is 60 seconds',
                        }),
                      ),
                    },
                    { description: 'BLE Flush frequency' },
                  ),
                ),
                allowLists: Type.Optional(
                  Type.Object(
                    {
                      uuids: Type.Optional(
                        Type.Array(Type.String(), { description: 'Allowed UUID List' }),
                      ),
                      macs: Type.Optional(
                        Type.Array(Type.String(), { description: 'Allowed MAC List' }),
                      ),
                    },
                    { description: 'Allowed List for MAC and UUID' },
                  ),
                ),
                hysteresis: Type.Optional(
                  Type.Object(
                    {
                      enabled: Type.Optional(
                        Type.Boolean({ description: 'BLE Hysteresis Enabled' }),
                      ),
                      threshold: Type.Optional(
                        Type.Integer({
                          description:
                            'BLE Threshold. Will be between 1 and 2147483647. Default is 1 second',
                        }),
                      ),
                    },
                    { description: 'BLE Hysteresis Settings for network' },
                  ),
                ),
              },
              { description: 'MQTT BLE Settings for network' },
            ),
          ),
          wifi: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(Type.Boolean({ description: 'Wi-Fi Enabled' })),
                type: Type.Optional(
                  Type.Union([Type.Literal('associated'), Type.Literal('visible')], {
                    description: 'Wi-Fi client type. Valid types are: visible, associated',
                  }),
                ),
                flush: Type.Optional(
                  Type.Object(
                    {
                      frequency: Type.Optional(
                        Type.Integer({
                          description:
                            'Wi-Fi Flush frequency in seconds. Will be between 1 and 2147483647. Default is 60 seconds',
                        }),
                      ),
                    },
                    { description: 'BLE Flush frequency' },
                  ),
                ),
                allowLists: Type.Optional(
                  Type.Object(
                    {
                      macs: Type.Optional(
                        Type.Array(Type.String(), { description: 'Allowed MAC List' }),
                      ),
                    },
                    { description: 'Allowed List for MAC and UUID' },
                  ),
                ),
                hysteresis: Type.Optional(
                  Type.Object(
                    {
                      enabled: Type.Optional(
                        Type.Boolean({ description: 'Wi-Fi Hysteresis Enabled ' }),
                      ),
                      threshold: Type.Optional(
                        Type.Integer({
                          description:
                            'Wi-Fi Threshold. Will be between 1 and 2147483647. Default is 1 second',
                        }),
                      ),
                    },
                    { description: 'Wi-Fi Hysteresis Settings for network' },
                  ),
                ),
              },
              { description: 'MQTT Wi-Fi Settings for network' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/radio/autoRf/channels/recalculate',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          networkIds: Type.Array(Type.String(), {
            description: 'A list of network ids (limit: 15).',
          }),
        },
        { examples: [{ networkIds: ['N_678910', 'L_12345'] }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/radio/overrides/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/radio/rrm/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sortOrder: Type.Optional(
          Type.Union([Type.Literal('ascending'), Type.Literal('descending')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/rfProfiles/assignments/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        productTypes: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('appliance'),
              Type.Literal('camera'),
              Type.Literal('campusGateway'),
              Type.Literal('cellularGateway'),
              Type.Literal('secureConnect'),
              Type.Literal('sensor'),
              Type.Literal('switch'),
              Type.Literal('systemsManager'),
              Type.Literal('wireless'),
              Type.Literal('wirelessController'),
            ]),
          ),
        ),
        name: Type.Optional(Type.String()),
        mac: Type.Optional(Type.String()),
        serial: Type.Optional(Type.String()),
        model: Type.Optional(Type.String()),
        macs: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        models: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        ssids: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal(0),
              Type.Literal(1),
              Type.Literal(2),
              Type.Literal(3),
              Type.Literal(4),
              Type.Literal(5),
              Type.Literal(6),
              Type.Literal(7),
              Type.Literal(8),
              Type.Literal(9),
              Type.Literal(10),
              Type.Literal(11),
              Type.Literal(12),
              Type.Literal(13),
              Type.Literal(14),
            ]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ description: 'The description of mac address' }),
          ),
          client: Type.Object(
            { mac: Type.String({ description: 'L2 Isolation mac address' }) },
            { description: 'The client of allowlist' },
          ),
          ssid: Type.Object(
            { number: Type.Integer({ description: 'The number of SSID' }) },
            { description: 'The SSID that allowlist belongs to' },
          ),
          network: Type.Object(
            { id: Type.String({ description: 'The ID of network' }) },
            { description: 'The Network that allowlist belongs to' },
          ),
        },
        {
          examples: [
            {
              description: 'Example mac address',
              client: { mac: 'A1:B2:C3:D4:E5:F6' },
              ssid: { number: 2 },
              network: { id: 'N_123' },
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries/:entryId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), entryId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          description: Type.Optional(
            Type.String({ description: 'The description of mac address' }),
          ),
          client: Type.Optional(
            Type.Object(
              { mac: Type.Optional(Type.String({ description: 'L2 Isolation mac address' })) },
              { description: 'The client of allowlist' },
            ),
          ),
        },
        {
          examples: [{ description: 'Example mac address', client: { mac: 'A1:B2:C3:D4:E5:F6' } }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries/:entryId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), entryId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/openRoaming/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        includeDisabledSsids: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/owe/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        sortBy: Type.Optional(Type.Literal('name')),
        sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        profileIds: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/profiles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.String({ description: 'Name of the SSID profile' }),
          precedence: Type.Optional(
            Type.Object(
              {
                radius: Type.Optional(
                  Type.Union([Type.Literal('network'), Type.Literal('profile')], {
                    description:
                      "Source of RADIUS configuration - 'profile' means profile-level config takes precedence, 'network' means SSID-level config takes precedence",
                  }),
                ),
              },
              { description: 'Precedence configuration for the SSID profile' },
            ),
          ),
          ssid: Type.Object(
            {
              name: Type.String({ description: 'SSID name' }),
              advertisement: Type.Optional(
                Type.Object(
                  {
                    enabled: Type.Optional(
                      Type.Boolean({ description: 'Whether the SSID is advertised' }),
                    ),
                  },
                  { description: 'SSID advertisement settings' },
                ),
              ),
              security: Type.Optional(
                Type.Object(
                  {
                    mode: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('8021x-entra'),
                          Type.Literal('8021x-google'),
                          Type.Literal('8021x-localradius'),
                          Type.Literal('8021x-meraki'),
                          Type.Literal('8021x-radius'),
                          Type.Literal('ipsk-with-radius'),
                          Type.Literal('ipsk-with-radius-easy-psk'),
                          Type.Literal('ipsk-without-radius'),
                          Type.Literal('open'),
                          Type.Literal('open-enhanced'),
                          Type.Literal('open-with-radius'),
                          Type.Literal('psk'),
                        ],
                        { description: 'Security mode of the SSID' },
                      ),
                    ),
                    protocol: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('WPA1 and WPA2'),
                          Type.Literal('WPA2 only'),
                          Type.Literal('WPA3 192-bit Security'),
                          Type.Literal('WPA3 Transition Mode'),
                          Type.Literal('WPA3 only'),
                        ],
                        { description: 'Security protocol used by the SSID' },
                      ),
                    ),
                    encryption: Type.Optional(
                      Type.Object(
                        {
                          ciphers: Type.Optional(
                            Type.Array(
                              Type.Union([Type.Literal('CCMP 128'), Type.Literal('GCMP 256')]),
                              {
                                description:
                                  'Encryption ciphers used by the SSID (applicable for WPA3 only)',
                              },
                            ),
                          ),
                          akms: Type.Optional(
                            Type.Array(Type.Union([Type.Literal('SAE'), Type.Literal('SAE-EXT')]), {
                              description:
                                'Authentication key management systems used by the SSID (applicable for WPA3 only)',
                            }),
                          ),
                          passphrase: Type.Optional(
                            Type.String({ description: 'Passphrase for the SSID' }),
                          ),
                          dot11w: Type.Optional(
                            Type.Object(
                              {
                                enabled: Type.Optional(
                                  Type.Boolean({ description: 'Whether 802.11w is enabled' }),
                                ),
                                required: Type.Optional(
                                  Type.Boolean({ description: 'Whether 802.11w is required' }),
                                ),
                              },
                              { description: '802.11w settings' },
                            ),
                          ),
                          dot11r: Type.Optional(
                            Type.Object(
                              {
                                enabled: Type.Optional(
                                  Type.Boolean({ description: 'Whether 802.11r is enabled' }),
                                ),
                                adaptive: Type.Optional(
                                  Type.Boolean({ description: 'Whether 802.11r is adaptive' }),
                                ),
                              },
                              { description: '802.11r settings' },
                            ),
                          ),
                        },
                        { description: 'Encryption settings for the SSID' },
                      ),
                    ),
                    identityPassphrase: Type.Optional(
                      Type.Object(
                        {
                          personalNetwork: Type.Optional(
                            Type.Object(
                              {
                                enabled: Type.Optional(
                                  Type.Boolean({
                                    description: 'Whether personal network is enabled',
                                  }),
                                ),
                              },
                              { description: 'Personal network settings' },
                            ),
                          ),
                        },
                        { description: 'Identity passphrase settings' },
                      ),
                    ),
                  },
                  { description: 'Security settings for the SSID' },
                ),
              ),
              radius: Type.Optional(
                Type.Object(
                  {
                    servers: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String({ description: 'RADIUS server ID' })),
                        }),
                        { description: 'Organization RADIUS servers, ordered by priority' },
                      ),
                    ),
                    accounting: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({ description: 'Whether RADIUS accounting is enabled' }),
                          ),
                          updateInterval: Type.Optional(
                            Type.Integer({ description: 'Update interval for RADIUS accounting' }),
                          ),
                        },
                        { description: 'RADIUS accounting settings' },
                      ),
                    ),
                    policies: Type.Optional(
                      Type.Object(
                        {
                          failover: Type.Optional(
                            Type.Object(
                              {
                                mode: Type.Optional(
                                  Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
                                    description: 'Failover mode',
                                  }),
                                ),
                              },
                              { description: 'Failover policy' },
                            ),
                          ),
                          loadBalancing: Type.Optional(
                            Type.Object(
                              {
                                mode: Type.Optional(
                                  Type.Union(
                                    [Type.Literal('priority'), Type.Literal('round_robin')],
                                    { description: 'Load balancing mode' },
                                  ),
                                ),
                              },
                              { description: 'Load balancing policy' },
                            ),
                          ),
                          fallback: Type.Optional(
                            Type.Object(
                              {
                                enabled: Type.Optional(
                                  Type.Boolean({ description: 'Whether fallback is enabled' }),
                                ),
                              },
                              { description: 'Fallback policy' },
                            ),
                          ),
                          attribute: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('Airespace-ACL-Name'),
                                Type.Literal('Aruba-User-Role'),
                                Type.Literal('Filter-Id'),
                                Type.Literal('Reply-Message'),
                              ],
                              { description: 'RADIUS attribute for policies' },
                            ),
                          ),
                        },
                        { description: 'RADIUS policies' },
                      ),
                    ),
                    proxy: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({ description: 'Whether RADIUS proxy is enabled' }),
                          ),
                        },
                        { description: 'RADIUS proxy settings' },
                      ),
                    ),
                    testing: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({ description: 'Whether RADIUS testing is enabled' }),
                          ),
                        },
                        { description: 'RADIUS testing settings' },
                      ),
                    ),
                    identifiers: Type.Optional(
                      Type.Object(
                        {
                          calledStation: Type.Optional(
                            Type.String({ description: 'Called station identifier' }),
                          ),
                          nas: Type.Optional(Type.String({ description: 'NAS identifier' })),
                        },
                        { description: 'RADIUS identifiers' },
                      ),
                    ),
                    das: Type.Optional(
                      Type.Object(
                        {
                          coa: Type.Optional(
                            Type.Object(
                              {
                                enabled: Type.Optional(
                                  Type.Boolean({ description: 'Whether CoA is enabled' }),
                                ),
                              },
                              { description: 'Change of Authorization settings' },
                            ),
                          ),
                        },
                        { description: 'Direct Access Server settings' },
                      ),
                    ),
                    eapTimers: Type.Optional(
                      Type.Object(
                        {
                          timeout: Type.Optional(
                            Type.Integer({ description: 'General EAP timeout in seconds' }),
                          ),
                          identity: Type.Optional(
                            Type.Object(
                              {
                                maxRetries: Type.Optional(
                                  Type.Integer({ description: 'Maximum number of EAP retries' }),
                                ),
                                timeout: Type.Optional(
                                  Type.Integer({ description: 'EAP timeout in seconds' }),
                                ),
                              },
                              { description: 'EAP settings for identity requests' },
                            ),
                          ),
                          maxRetries: Type.Optional(
                            Type.Integer({ description: 'Maximum number of general EAP retries' }),
                          ),
                          eapolKey: Type.Optional(
                            Type.Object(
                              {
                                maxRetries: Type.Optional(
                                  Type.Integer({
                                    description: 'Maximum number of EAPOL key retries.',
                                  }),
                                ),
                                timeoutInMs: Type.Optional(
                                  Type.Integer({
                                    description: 'EAPOL Key timeout in milliseconds.',
                                  }),
                                ),
                              },
                              { description: 'EAPOL Key settings' },
                            ),
                          ),
                        },
                        { description: 'Update the EAP timers settings' },
                      ),
                    ),
                  },
                  { description: 'RADIUS settings for the SSID' },
                ),
              ),
              addressing: Type.Optional(
                Type.Object(
                  {
                    mode: Type.Optional(Type.String({ description: 'Addressing mode' })),
                    bonjourForwarding: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({ description: 'Whether Bonjour forwarding is enabled' }),
                          ),
                          rules: Type.Optional(
                            Type.Array(
                              Type.Object({
                                description: Type.Optional(
                                  Type.String({ description: 'Description of the rule' }),
                                ),
                                vlan: Type.Object(
                                  { id: Type.Integer({ description: 'VLAN ID' }) },
                                  { description: 'VLAN settings for the rule' },
                                ),
                                services: Type.Optional(
                                  Type.Array(
                                    Type.Union([
                                      Type.Literal('AFP'),
                                      Type.Literal('AirPlay'),
                                      Type.Literal('All Services'),
                                      Type.Literal('Apple screen share'),
                                      Type.Literal('BitTorrent'),
                                      Type.Literal('Chromecast'),
                                      Type.Literal('FTP'),
                                      Type.Literal('Printers'),
                                      Type.Literal('SSH'),
                                      Type.Literal('Samba'),
                                      Type.Literal('Scanners'),
                                      Type.Literal('Spotify'),
                                      Type.Literal('iChat'),
                                      Type.Literal('iTunes'),
                                    ]),
                                    { description: 'Services' },
                                  ),
                                ),
                              }),
                              { description: 'Bonjour forwarding rules' },
                            ),
                          ),
                        },
                        { description: 'Bonjour forwarding settings' },
                      ),
                    ),
                    mdns: Type.Optional(
                      Type.Object(
                        {
                          enabled: Type.Optional(
                            Type.Boolean({
                              description: 'If true, mDNS is enabled for the SSID or cluster',
                            }),
                          ),
                          rules: Type.Optional(
                            Type.Array(
                              Type.Object({
                                services: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description:
                                      'Predefined or same-organization custom mDNS service keys',
                                  }),
                                ),
                              }),
                              { description: 'List of mDNS forwarding rules' },
                            ),
                          ),
                        },
                        { description: 'mDNS gateway settings and rules for an SSID and cluster' },
                      ),
                    ),
                    radius: Type.Optional(
                      Type.Object(
                        {
                          guest: Type.Optional(
                            Type.Object(
                              {
                                vlan: Type.Optional(
                                  Type.Object(
                                    {
                                      enabled: Type.Optional(
                                        Type.Boolean({
                                          description: 'Whether guest VLAN is enabled',
                                        }),
                                      ),
                                    },
                                    { description: 'VLAN settings for guest networks' },
                                  ),
                                ),
                              },
                              { description: 'Guest VLAN settings' },
                            ),
                          ),
                          overrideVlanTag: Type.Optional(
                            Type.Boolean({ description: 'Whether to override VLAN tag' }),
                          ),
                        },
                        { description: 'RADIUS addressing settings' },
                      ),
                    ),
                  },
                  { description: 'Addressing settings for the SSID' },
                ),
              ),
              splash: Type.Optional(
                Type.Object(
                  {
                    mode: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('cisco-ise'),
                          Type.Literal('click-through'),
                          Type.Literal('custom-radius'),
                          Type.Literal('disabled'),
                          Type.Literal('google-oauth'),
                          Type.Literal('microsoft-entra-id'),
                        ],
                        { description: 'Splash mode' },
                      ),
                    ),
                    captivePortal: Type.Optional(
                      Type.Object(
                        {
                          provider: Type.Optional(
                            Type.Union([Type.Literal('external'), Type.Literal('hosted')], {
                              description: 'Captive portal provider selection',
                            }),
                          ),
                          external: Type.Optional(
                            Type.Object(
                              {
                                url: Type.Optional(
                                  Type.String({ description: 'External captive portal URL' }),
                                ),
                              },
                              { description: 'External captive portal configuration' },
                            ),
                          ),
                          hosted: Type.Optional(
                            Type.Object(
                              {
                                theme: Type.Optional(
                                  Type.Object(
                                    {
                                      id: Type.Optional(
                                        Type.String({ description: 'Splash theme identifier' }),
                                      ),
                                    },
                                    { description: 'Hosted theme' },
                                  ),
                                ),
                                language: Type.Optional(
                                  Type.Object(
                                    {
                                      code: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('DA'),
                                            Type.Literal('DE'),
                                            Type.Literal('EL'),
                                            Type.Literal('EN'),
                                            Type.Literal('ES'),
                                            Type.Literal('FI'),
                                            Type.Literal('FR'),
                                            Type.Literal('GL'),
                                            Type.Literal('IT'),
                                            Type.Literal('JA'),
                                            Type.Literal('KO'),
                                            Type.Literal('NL'),
                                            Type.Literal('NO'),
                                            Type.Literal('PL'),
                                            Type.Literal('PT'),
                                            Type.Literal('RU'),
                                            Type.Literal('SK'),
                                            Type.Literal('SV'),
                                            Type.Literal('UK'),
                                            Type.Literal('ZH'),
                                          ],
                                          { description: 'Language code' },
                                        ),
                                      ),
                                    },
                                    { description: 'Splash page language' },
                                  ),
                                ),
                                consent: Type.Optional(
                                  Type.Object(
                                    {
                                      required: Type.Optional(
                                        Type.Boolean({
                                          description: 'Whether users must provide consent',
                                        }),
                                      ),
                                      message: Type.Optional(
                                        Type.String({
                                          description: 'Consent message displayed to users',
                                        }),
                                      ),
                                    },
                                    { description: 'User consent settings' },
                                  ),
                                ),
                              },
                              { description: 'Hosted splash configuration' },
                            ),
                          ),
                        },
                        { description: 'Captive portal configuration' },
                      ),
                    ),
                    redirect: Type.Optional(
                      Type.Object(
                        {
                          override: Type.Optional(
                            Type.Object(
                              {
                                enabled: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Whether users will be redirected to a configured URL after completing the Splash or to the their originally requested URL ',
                                  }),
                                ),
                                url: Type.Optional(
                                  Type.String({
                                    description:
                                      'Custom URL where users will be redirected after completing the Splash',
                                  }),
                                ),
                              },
                              { description: 'Override settings for post-Splash redirection' },
                            ),
                          ),
                        },
                        { description: 'Post-Splash redirect settings' },
                      ),
                    ),
                    timeout: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal(30),
                          Type.Literal(60),
                          Type.Literal(120),
                          Type.Literal(240),
                          Type.Literal(480),
                          Type.Literal(720),
                          Type.Literal(1080),
                          Type.Literal(1440),
                          Type.Literal(2880),
                          Type.Literal(5760),
                          Type.Literal(7200),
                          Type.Literal(10080),
                          Type.Literal(20160),
                          Type.Literal(43200),
                          Type.Literal(86400),
                          Type.Literal(129600),
                        ],
                        {
                          description:
                            'Splash timeout in minutes. How often users must complete the Splash',
                        },
                      ),
                    ),
                    auth: Type.Optional(
                      Type.Object(
                        {
                          simultaneousLogins: Type.Optional(
                            Type.Object(
                              {
                                enabled: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Allow the same credentials to be used on multiple devices simultaneously',
                                  }),
                                ),
                              },
                              { description: 'Simultaneous login settings' },
                            ),
                          ),
                          oauth: Type.Optional(
                            Type.Object(
                              {
                                domains: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description: 'Email domains allowed by OAuth',
                                  }),
                                ),
                              },
                              { description: 'OAuth settings' },
                            ),
                          ),
                        },
                        { description: 'Authentication-related splash settings' },
                      ),
                    ),
                    controllerUnreachable: Type.Optional(
                      Type.Object(
                        {
                          mode: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('default'),
                                Type.Literal('open'),
                                Type.Literal('restricted'),
                              ],
                              {
                                description:
                                  'How authentication attempts are handled when the controller is unreachable',
                              },
                            ),
                          ),
                        },
                        {
                          description:
                            'Behavior when the Meraki Cloud Splash controller is unreachable',
                        },
                      ),
                    ),
                    preAccess: Type.Optional(
                      Type.Object(
                        {
                          mode: Type.Optional(
                            Type.Union(
                              [Type.Literal('allow-non-http'), Type.Literal('block-all')],
                              { description: 'Pre-access mode' },
                            ),
                          ),
                          walledGarden: Type.Optional(
                            Type.Object(
                              {
                                enabled: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Allow access to specific IP ranges and domains before Splash',
                                  }),
                                ),
                                ranges: Type.Optional(
                                  Type.Array(Type.String(), {
                                    description:
                                      'List of IP address ranges and domains accessible before Splash',
                                  }),
                                ),
                              },
                              { description: 'Walled garden settings' },
                            ),
                          ),
                        },
                        { description: 'Pre-access settings before splash completion' },
                      ),
                    ),
                  },
                  { description: 'Splash settings for the SSID' },
                ),
              ),
            },
            { description: 'SSID configuration for the profile' },
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        ssidIds: Type.Optional(Type.Array(Type.String())),
        profileIds: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          profile: Type.Object(
            { id: Type.String({ description: 'SSID profile ID' }) },
            { description: 'SSID profile to assign' },
          ),
          ssid: Type.Object(
            {
              id: Type.Optional(Type.String({ description: 'SSID ID' })),
              number: Type.Optional(Type.Integer({ description: 'SSID number' })),
            },
            { description: 'SSID to assign the SSID profile to' },
          ),
          network: Type.Optional(
            Type.Object(
              { id: Type.Optional(Type.String({ description: 'Network ID' })) },
              { description: 'Network containing the SSID (required if SSID number is used)' },
            ),
          ),
        },
        {
          examples: [
            { profile: { id: '123' }, ssid: { id: '123', number: 1 }, network: { id: 'N_12345' } },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          ssid: Type.Object(
            {
              id: Type.Optional(Type.String({ description: 'SSID ID' })),
              number: Type.Optional(Type.Integer({ description: 'SSID number' })),
            },
            { description: 'SSID to delete the SSID profile assignment of' },
          ),
          network: Type.Optional(
            Type.Object(
              { id: Type.Optional(Type.String({ description: 'Network ID' })) },
              { description: 'Network containing the SSID (required if SSID number is used)' },
            ),
          ),
        },
        { examples: [{ ssid: { id: '123', number: 1 }, network: { id: 'N_12345' } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        profileIds: Type.Optional(Type.Array(Type.String())),
        networkGroupIds: Type.Optional(Type.Array(Type.String())),
        includeAllNetworks: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        excludeProfileIds: Type.Optional(Type.Array(Type.String())),
        sortBy: Type.Optional(Type.Union([Type.Literal('group'), Type.Literal('network')])),
        sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        search: Type.Optional(Type.String()),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/overviews',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        sortBy: Type.Optional(Type.Union([Type.Literal('attached'), Type.Literal('name')])),
        sortOrder: Type.Optional(Type.Union([Type.Literal('asc'), Type.Literal('desc')])),
        profileIds: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        networkIds: Type.Optional(Type.Array(Type.String(), { maxItems: 1 })),
        ssidNumbers: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            { maxItems: 1 },
          ),
        ),
        attachable: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/ssids/profiles/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(Type.String({ description: 'Name of the SSID profile' })),
          ssid: Type.Optional(
            Type.Object(
              {
                name: Type.Optional(Type.String({ description: 'SSID name' })),
                advertisement: Type.Optional(
                  Type.Object(
                    {
                      enabled: Type.Optional(
                        Type.Boolean({ description: 'Whether the SSID is advertised' }),
                      ),
                    },
                    { description: 'SSID advertisement settings' },
                  ),
                ),
                security: Type.Optional(
                  Type.Object(
                    {
                      mode: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('8021x-entra'),
                            Type.Literal('8021x-google'),
                            Type.Literal('8021x-localradius'),
                            Type.Literal('8021x-meraki'),
                            Type.Literal('8021x-radius'),
                            Type.Literal('ipsk-with-radius'),
                            Type.Literal('ipsk-with-radius-easy-psk'),
                            Type.Literal('ipsk-without-radius'),
                            Type.Literal('open'),
                            Type.Literal('open-enhanced'),
                            Type.Literal('open-with-radius'),
                            Type.Literal('psk'),
                          ],
                          { description: 'Security mode of the SSID' },
                        ),
                      ),
                      protocol: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('WPA1 and WPA2'),
                            Type.Literal('WPA2 only'),
                            Type.Literal('WPA3 192-bit Security'),
                            Type.Literal('WPA3 Transition Mode'),
                            Type.Literal('WPA3 only'),
                          ],
                          { description: 'Security protocol used by the SSID' },
                        ),
                      ),
                      encryption: Type.Optional(
                        Type.Object(
                          {
                            ciphers: Type.Optional(
                              Type.Array(
                                Type.Union([Type.Literal('CCMP 128'), Type.Literal('GCMP 256')]),
                                {
                                  description:
                                    'Encryption ciphers used by the SSID (applicable for WPA3 only)',
                                },
                              ),
                            ),
                            akms: Type.Optional(
                              Type.Array(
                                Type.Union([Type.Literal('SAE'), Type.Literal('SAE-EXT')]),
                                {
                                  description:
                                    'Authentication key management systems used by the SSID (applicable for WPA3 only)',
                                },
                              ),
                            ),
                            passphrase: Type.Optional(
                              Type.String({ description: 'Passphrase for the SSID' }),
                            ),
                            dot11w: Type.Optional(
                              Type.Object(
                                {
                                  enabled: Type.Optional(
                                    Type.Boolean({ description: 'Whether 802.11w is enabled' }),
                                  ),
                                  required: Type.Optional(
                                    Type.Boolean({ description: 'Whether 802.11w is required' }),
                                  ),
                                },
                                { description: '802.11w settings' },
                              ),
                            ),
                            dot11r: Type.Optional(
                              Type.Object(
                                {
                                  enabled: Type.Optional(
                                    Type.Boolean({ description: 'Whether 802.11r is enabled' }),
                                  ),
                                  adaptive: Type.Optional(
                                    Type.Boolean({ description: 'Whether 802.11r is adaptive' }),
                                  ),
                                },
                                { description: '802.11r settings' },
                              ),
                            ),
                          },
                          { description: 'Encryption settings for the SSID' },
                        ),
                      ),
                      identityPassphrase: Type.Optional(
                        Type.Object(
                          {
                            personalNetwork: Type.Optional(
                              Type.Object(
                                {
                                  enabled: Type.Optional(
                                    Type.Boolean({
                                      description: 'Whether personal network is enabled',
                                    }),
                                  ),
                                },
                                { description: 'Personal network settings' },
                              ),
                            ),
                          },
                          { description: 'Identity passphrase settings' },
                        ),
                      ),
                    },
                    { description: 'Security settings for the SSID' },
                  ),
                ),
                radius: Type.Optional(
                  Type.Object(
                    {
                      servers: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Optional(Type.String({ description: 'RADIUS server ID' })),
                          }),
                          { description: 'Organization RADIUS servers, ordered by priority' },
                        ),
                      ),
                      accounting: Type.Optional(
                        Type.Object(
                          {
                            enabled: Type.Optional(
                              Type.Boolean({ description: 'Whether RADIUS accounting is enabled' }),
                            ),
                            updateInterval: Type.Optional(
                              Type.Integer({
                                description: 'Update interval for RADIUS accounting',
                              }),
                            ),
                          },
                          { description: 'RADIUS accounting settings' },
                        ),
                      ),
                      policies: Type.Optional(
                        Type.Object(
                          {
                            failover: Type.Optional(
                              Type.Object(
                                {
                                  mode: Type.Optional(
                                    Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
                                      description: 'Failover mode',
                                    }),
                                  ),
                                },
                                { description: 'Failover policy' },
                              ),
                            ),
                            loadBalancing: Type.Optional(
                              Type.Object(
                                {
                                  mode: Type.Optional(
                                    Type.Union(
                                      [Type.Literal('priority'), Type.Literal('round_robin')],
                                      { description: 'Load balancing mode' },
                                    ),
                                  ),
                                },
                                { description: 'Load balancing policy' },
                              ),
                            ),
                            fallback: Type.Optional(
                              Type.Object(
                                {
                                  enabled: Type.Optional(
                                    Type.Boolean({ description: 'Whether fallback is enabled' }),
                                  ),
                                },
                                { description: 'Fallback policy' },
                              ),
                            ),
                            attribute: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('Airespace-ACL-Name'),
                                  Type.Literal('Aruba-User-Role'),
                                  Type.Literal('Filter-Id'),
                                  Type.Literal('Reply-Message'),
                                ],
                                { description: 'RADIUS attribute for policies' },
                              ),
                            ),
                          },
                          { description: 'RADIUS policies' },
                        ),
                      ),
                      proxy: Type.Optional(
                        Type.Object(
                          {
                            enabled: Type.Optional(
                              Type.Boolean({ description: 'Whether RADIUS proxy is enabled' }),
                            ),
                          },
                          { description: 'RADIUS proxy settings' },
                        ),
                      ),
                      testing: Type.Optional(
                        Type.Object(
                          {
                            enabled: Type.Optional(
                              Type.Boolean({ description: 'Whether RADIUS testing is enabled' }),
                            ),
                          },
                          { description: 'RADIUS testing settings' },
                        ),
                      ),
                      identifiers: Type.Optional(
                        Type.Object(
                          {
                            calledStation: Type.Optional(
                              Type.String({ description: 'Called station identifier' }),
                            ),
                            nas: Type.Optional(Type.String({ description: 'NAS identifier' })),
                          },
                          { description: 'RADIUS identifiers' },
                        ),
                      ),
                      das: Type.Optional(
                        Type.Object(
                          {
                            coa: Type.Optional(
                              Type.Object(
                                {
                                  enabled: Type.Optional(
                                    Type.Boolean({ description: 'Whether CoA is enabled' }),
                                  ),
                                },
                                { description: 'Change of Authorization settings' },
                              ),
                            ),
                          },
                          { description: 'Direct Access Server settings' },
                        ),
                      ),
                      eapTimers: Type.Optional(
                        Type.Object(
                          {
                            timeout: Type.Optional(
                              Type.Integer({ description: 'General EAP timeout in seconds' }),
                            ),
                            identity: Type.Optional(
                              Type.Object(
                                {
                                  maxRetries: Type.Optional(
                                    Type.Integer({ description: 'Maximum number of EAP retries' }),
                                  ),
                                  timeout: Type.Optional(
                                    Type.Integer({ description: 'EAP timeout in seconds' }),
                                  ),
                                },
                                { description: 'EAP settings for identity requests' },
                              ),
                            ),
                            maxRetries: Type.Optional(
                              Type.Integer({
                                description: 'Maximum number of general EAP retries',
                              }),
                            ),
                            eapolKey: Type.Optional(
                              Type.Object(
                                {
                                  maxRetries: Type.Optional(
                                    Type.Integer({
                                      description: 'Maximum number of EAPOL key retries.',
                                    }),
                                  ),
                                  timeoutInMs: Type.Optional(
                                    Type.Integer({
                                      description: 'EAPOL Key timeout in milliseconds.',
                                    }),
                                  ),
                                },
                                { description: 'EAPOL Key settings' },
                              ),
                            ),
                          },
                          { description: 'Update the EAP timers settings' },
                        ),
                      ),
                    },
                    { description: 'RADIUS settings for the SSID' },
                  ),
                ),
                addressing: Type.Optional(
                  Type.Object(
                    {
                      bonjourForwarding: Type.Optional(
                        Type.Object(
                          {
                            enabled: Type.Optional(
                              Type.Boolean({
                                description: 'Whether Bonjour forwarding is enabled',
                              }),
                            ),
                            rules: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  description: Type.Optional(
                                    Type.String({ description: 'Description of the rule' }),
                                  ),
                                  vlan: Type.Object(
                                    { id: Type.Integer({ description: 'VLAN ID' }) },
                                    { description: 'VLAN settings for the rule' },
                                  ),
                                  services: Type.Optional(
                                    Type.Array(
                                      Type.Union([
                                        Type.Literal('AFP'),
                                        Type.Literal('AirPlay'),
                                        Type.Literal('All Services'),
                                        Type.Literal('Apple screen share'),
                                        Type.Literal('BitTorrent'),
                                        Type.Literal('Chromecast'),
                                        Type.Literal('FTP'),
                                        Type.Literal('Printers'),
                                        Type.Literal('SSH'),
                                        Type.Literal('Samba'),
                                        Type.Literal('Scanners'),
                                        Type.Literal('Spotify'),
                                        Type.Literal('iChat'),
                                        Type.Literal('iTunes'),
                                      ]),
                                      { description: 'Services' },
                                    ),
                                  ),
                                }),
                                { description: 'Bonjour forwarding rules' },
                              ),
                            ),
                          },
                          { description: 'Bonjour forwarding settings' },
                        ),
                      ),
                      mdns: Type.Optional(
                        Type.Object(
                          {
                            enabled: Type.Optional(
                              Type.Boolean({
                                description: 'If true, mDNS is enabled for the SSID or cluster',
                              }),
                            ),
                            rules: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  services: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description:
                                        'Predefined or same-organization custom mDNS service keys',
                                    }),
                                  ),
                                }),
                                { description: 'List of mDNS forwarding rules' },
                              ),
                            ),
                          },
                          {
                            description: 'mDNS gateway settings and rules for an SSID and cluster',
                          },
                        ),
                      ),
                      radius: Type.Optional(
                        Type.Object(
                          {
                            guest: Type.Optional(
                              Type.Object(
                                {
                                  vlan: Type.Optional(
                                    Type.Object(
                                      {
                                        enabled: Type.Optional(
                                          Type.Boolean({
                                            description: 'Whether guest VLAN is enabled',
                                          }),
                                        ),
                                      },
                                      { description: 'VLAN settings for guest networks' },
                                    ),
                                  ),
                                },
                                { description: 'Guest VLAN settings' },
                              ),
                            ),
                            overrideVlanTag: Type.Optional(
                              Type.Boolean({ description: 'Whether to override VLAN tag' }),
                            ),
                          },
                          { description: 'RADIUS addressing settings' },
                        ),
                      ),
                    },
                    { description: 'Addressing settings for the SSID' },
                  ),
                ),
                splash: Type.Optional(
                  Type.Object(
                    {
                      mode: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('cisco-ise'),
                            Type.Literal('click-through'),
                            Type.Literal('custom-radius'),
                            Type.Literal('disabled'),
                            Type.Literal('google-oauth'),
                            Type.Literal('microsoft-entra-id'),
                          ],
                          { description: 'Splash mode' },
                        ),
                      ),
                      captivePortal: Type.Optional(
                        Type.Object(
                          {
                            provider: Type.Optional(
                              Type.Union([Type.Literal('external'), Type.Literal('hosted')], {
                                description: 'Captive portal provider selection',
                              }),
                            ),
                            external: Type.Optional(
                              Type.Object(
                                {
                                  url: Type.Optional(
                                    Type.String({ description: 'External captive portal URL' }),
                                  ),
                                },
                                { description: 'External captive portal configuration' },
                              ),
                            ),
                            hosted: Type.Optional(
                              Type.Object(
                                {
                                  theme: Type.Optional(
                                    Type.Object(
                                      {
                                        id: Type.Optional(
                                          Type.String({ description: 'Splash theme identifier' }),
                                        ),
                                      },
                                      { description: 'Hosted theme' },
                                    ),
                                  ),
                                  language: Type.Optional(
                                    Type.Object(
                                      {
                                        code: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('DA'),
                                              Type.Literal('DE'),
                                              Type.Literal('EL'),
                                              Type.Literal('EN'),
                                              Type.Literal('ES'),
                                              Type.Literal('FI'),
                                              Type.Literal('FR'),
                                              Type.Literal('GL'),
                                              Type.Literal('IT'),
                                              Type.Literal('JA'),
                                              Type.Literal('KO'),
                                              Type.Literal('NL'),
                                              Type.Literal('NO'),
                                              Type.Literal('PL'),
                                              Type.Literal('PT'),
                                              Type.Literal('RU'),
                                              Type.Literal('SK'),
                                              Type.Literal('SV'),
                                              Type.Literal('UK'),
                                              Type.Literal('ZH'),
                                            ],
                                            { description: 'Language code' },
                                          ),
                                        ),
                                      },
                                      { description: 'Splash page language' },
                                    ),
                                  ),
                                  consent: Type.Optional(
                                    Type.Object(
                                      {
                                        required: Type.Optional(
                                          Type.Boolean({
                                            description: 'Whether users must provide consent',
                                          }),
                                        ),
                                        message: Type.Optional(
                                          Type.String({
                                            description: 'Consent message displayed to users',
                                          }),
                                        ),
                                      },
                                      { description: 'User consent settings' },
                                    ),
                                  ),
                                },
                                { description: 'Hosted splash configuration' },
                              ),
                            ),
                          },
                          { description: 'Captive portal configuration' },
                        ),
                      ),
                      redirect: Type.Optional(
                        Type.Object(
                          {
                            override: Type.Optional(
                              Type.Object(
                                {
                                  enabled: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Whether users will be redirected to a configured URL after completing the Splash or to the their originally requested URL ',
                                    }),
                                  ),
                                  url: Type.Optional(
                                    Type.String({
                                      description:
                                        'Custom URL where users will be redirected after completing the Splash',
                                    }),
                                  ),
                                },
                                { description: 'Override settings for post-Splash redirection' },
                              ),
                            ),
                          },
                          { description: 'Post-Splash redirect settings' },
                        ),
                      ),
                      timeout: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal(30),
                            Type.Literal(60),
                            Type.Literal(120),
                            Type.Literal(240),
                            Type.Literal(480),
                            Type.Literal(720),
                            Type.Literal(1080),
                            Type.Literal(1440),
                            Type.Literal(2880),
                            Type.Literal(5760),
                            Type.Literal(7200),
                            Type.Literal(10080),
                            Type.Literal(20160),
                            Type.Literal(43200),
                            Type.Literal(86400),
                            Type.Literal(129600),
                          ],
                          {
                            description:
                              'Splash timeout in minutes. How often users must complete the Splash',
                          },
                        ),
                      ),
                      auth: Type.Optional(
                        Type.Object(
                          {
                            simultaneousLogins: Type.Optional(
                              Type.Object(
                                {
                                  enabled: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Allow the same credentials to be used on multiple devices simultaneously',
                                    }),
                                  ),
                                },
                                { description: 'Simultaneous login settings' },
                              ),
                            ),
                            oauth: Type.Optional(
                              Type.Object(
                                {
                                  domains: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description: 'Email domains allowed by OAuth',
                                    }),
                                  ),
                                },
                                { description: 'OAuth settings' },
                              ),
                            ),
                          },
                          { description: 'Authentication-related splash settings' },
                        ),
                      ),
                      controllerUnreachable: Type.Optional(
                        Type.Object(
                          {
                            mode: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('default'),
                                  Type.Literal('open'),
                                  Type.Literal('restricted'),
                                ],
                                {
                                  description:
                                    'How authentication attempts are handled when the controller is unreachable',
                                },
                              ),
                            ),
                          },
                          {
                            description:
                              'Behavior when the Meraki Cloud Splash controller is unreachable',
                          },
                        ),
                      ),
                      preAccess: Type.Optional(
                        Type.Object(
                          {
                            mode: Type.Optional(
                              Type.Union(
                                [Type.Literal('allow-non-http'), Type.Literal('block-all')],
                                { description: 'Pre-access mode' },
                              ),
                            ),
                            walledGarden: Type.Optional(
                              Type.Object(
                                {
                                  enabled: Type.Optional(
                                    Type.Boolean({
                                      description:
                                        'Allow access to specific IP ranges and domains before Splash',
                                    }),
                                  ),
                                  ranges: Type.Optional(
                                    Type.Array(Type.String(), {
                                      description:
                                        'List of IP address ranges and domains accessible before Splash',
                                    }),
                                  ),
                                },
                                { description: 'Walled garden settings' },
                              ),
                            ),
                          },
                          { description: 'Pre-access settings before splash completion' },
                        ),
                      ),
                    },
                    { description: 'Splash settings for the SSID' },
                  ),
                ),
              },
              { description: 'SSID configuration for the profile' },
            ),
          ),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/profiles/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/statuses/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        bssids: Type.Optional(Type.Array(Type.String())),
        hideDisabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/byNetwork',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/devices',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        networkIds: Type.Optional(Type.Array(Type.String())),
        isEnrolled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/zigbee/devices/:id',
    tbValidator('param', Type.Object({ organizationId: Type.String(), id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          enrolled: Type.Boolean({
            description: 'Parameter to enroll or unenroll the zigbee devices',
          }),
          channel: Type.Optional(
            Type.String({ description: 'The new channel for the zigbee device' }),
          ),
        },
        { examples: [{ enrolled: true, channel: '11' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/zigbee/disenrollments',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          doorLockIds: Type.Optional(
            Type.Array(Type.String(), {
              description: 'A list of Meraki door lock ids to disenroll from the device',
            }),
          ),
        },
        { examples: [{}] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/disenrollments/:disenrollmentId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), disenrollmentId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/doorLocks',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serial: Type.Optional(Type.String()),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/zigbee/doorLocks/:doorLockId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), doorLockId: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        { name: Type.Optional(Type.String({ description: 'Door lock name to update' })) },
        { examples: [{ name: 'door #123' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/availabilities/changeHistory',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/clients/overview/history/byDevice/byInterval',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
        resolution: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/connections',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        controllerSerials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/statuses/changeHistory/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        includeInterfacesWithoutChanges: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/usage/history/byInterval',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/statuses/changeHistory/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        includeInterfacesWithoutChanges: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/usage/history/byInterval',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/packets/overview/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        names: Type.Optional(Type.Array(Type.String())),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 86400,
              () => 'must be <= 86400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/usage/history/byInterval',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        names: Type.Optional(Type.Array(Type.String())),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/redundancy/failover/history',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/redundancy/statuses',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/system/utilization/history/byInterval',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        serials: Type.Optional(Type.Array(Type.String())),
        t0: Type.Optional(Type.String()),
        t1: Type.Optional(Type.String()),
        timespan: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) <= 2678400,
              () => 'must be <= 2678400',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/overview/byDevice',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        networkIds: Type.Optional(Type.Array(Type.String())),
        serials: Type.Optional(Type.Array(Type.String())),
        perPage: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        startingAfter: Type.Optional(Type.String()),
        endingBefore: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
