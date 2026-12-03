import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the organization' }),
          management: Schema.optionalKey(
            Schema.Struct({
              details: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of management data' }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Value of management data' }),
                    ),
                  }),
                ).annotate({
                  description: 'Details related to organization management, possibly empty',
                }),
              ),
            }).annotate({ description: "Information about the organization's management system" }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the organization' }),
          ),
          management: Schema.optionalKey(
            Schema.Struct({
              details: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of management data' }),
                    ),
                    value: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Value of management data' }),
                    ),
                  }),
                ).annotate({
                  description: 'Details related to organization management, possibly empty',
                }),
              ),
            }).annotate({ description: "Information about the organization's management system" }),
          ),
          api: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'If true, enable the access to the Cisco Meraki Dashboard API',
                }),
              ),
            }).annotate({ description: 'API-specific settings' }),
          ),
          privacy: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Privacy-related settings for the organization.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/actionBatches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
          status: Schema.optionalKey(Schema.Literals(['completed', 'failed', 'pending'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/actionBatches',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confirmed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true for immediate execution. Set to false if the action should be previewed before executing. This property cannot be unset once it is true. Defaults to false.',
            }),
          ),
          synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch. Defaults to false.',
            }),
          ),
          actions: Schema.Array(
            Schema.Struct({
              resource: Schema.String.annotate({
                description: 'Unique identifier for the resource to be acted on',
              }),
              operation: Schema.String.annotate({ description: 'The operation to be used' }),
              body: Schema.Struct({})
                .pipe(Schema.withDecodingDefault(Effect.succeed({})))
                .annotate({ description: 'The body of the action' }),
            }),
          ).annotate({
            description:
              "A set of changes to make as part of this action (<a href='https://developer.cisco.com/meraki/api/#/rest/guides/action-batches/'>more details</a>)",
          }),
          callback: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The callback URL for the webhook target. If using this field, please also specify a sharedSecret.',
                }),
              ),
              sharedSecret: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A shared secret that will be included in the requests sent to the callback URL. It can be used to verify that the request was sent by Meraki. If using this field, please also specify an url.',
                }),
              ),
              httpServer: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The webhook receiver ID that will receive information. If specifying this, please leave the url and sharedSecret fields blank.',
                    }),
                  ),
                }).annotate({ description: 'The webhook receiver used for the callback webhook.' }),
              ),
              payloadTemplate: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        "The ID of the payload template. Defaults to 'wpt_00005' for the Callback (included) template.",
                    }),
                  ),
                }).annotate({
                  description: 'The payload template of the webhook used for the callback',
                }),
              ),
            }).annotate({
              description:
                'Details for the callback. Please include either an httpServerId OR url and sharedSecret',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, actionBatchId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, actionBatchId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          confirmed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean representing whether or not the batch has been confirmed. This property cannot be unset once it is true.',
            }),
          ),
          synchronous: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to true to force the batch to run synchronous. There can be at most 20 actions in synchronous batch.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ confirmed: true, synchronous: false }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/actionBatches/:actionBatchId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, actionBatchId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/acls',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/acls',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of the adaptive policy ACL' }),
          description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
            description: 'Description of the adaptive policy ACL',
          }),
          rules: Schema.Array(
            Schema.Struct({
              policy: Schema.Literals(['allow', 'deny']).annotate({
                description: "'allow' or 'deny' traffic specified by this rule.",
              }),
              protocol: Schema.Literals(['any', 'icmp', 'tcp', 'udp']).annotate({
                description: "The type of protocol (must be 'tcp', 'udp', 'icmp' or 'any').",
              }),
              srcPort: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Source port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                }),
              ),
              dstPort: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Destination port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                }),
              ),
              log: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'If enabled, when this rule is hit an entry will be logged to the event log\n',
                }),
              ),
              tcpEstablished: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "If enabled, means TCP connection with this node must be established.\nCan only be enabled when policy protocol is 'allow tcp'\n",
                }),
              ),
            }),
          ).annotate({ description: 'An ordered array of the adaptive policy ACL rules.' }),
          ipVersion: Schema.Literals(['any', 'ipv4', 'ipv6']).annotate({
            description: "IP version of adpative policy ACL. One of: 'any', 'ipv4' or 'ipv6'",
          }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, aclId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/acls/:aclId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, aclId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the adaptive policy ACL' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the adaptive policy ACL' }),
          ),
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                policy: Schema.Literals(['allow', 'deny']).annotate({
                  description: "'allow' or 'deny' traffic specified by this rule.",
                }),
                protocol: Schema.Literals(['any', 'icmp', 'tcp', 'udp']).annotate({
                  description: "The type of protocol (must be 'tcp', 'udp', 'icmp' or 'any').",
                }),
                srcPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Source port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                  }),
                ),
                dstPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Destination port. Must be in the format of single port: '1', port list: '1,2' or port range: '1-10', and in the range of 1-65535, or 'any'. Default is 'any'.",
                  }),
                ),
                log: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'If enabled, when this rule is hit an entry will be logged to the event log\n',
                  }),
                ),
                tcpEstablished: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      "If enabled, means TCP connection with this node must be established.\nCan only be enabled when policy protocol is 'allow tcp'\n",
                  }),
                ),
              }),
            ).annotate({
              description:
                'An ordered array of the adaptive policy ACL rules. An empty array will clear the rules.',
            }),
          ),
          ipVersion: Schema.optionalKey(
            Schema.Literals(['any', 'ipv4', 'ipv6']).annotate({
              description: "IP version of adpative policy ACL. One of: 'any', 'ipv4' or 'ipv6'",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, aclId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of the group' }),
          sgt: Schema.Number.check(Schema.isInt()).annotate({
            description: 'SGT value of the group',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the group (default: "")' }),
          ),
          policyObjects: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the policy object' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the policy object' }),
                ),
              }),
            ).annotate({
              description:
                "The policy objects that belong to this group; traffic from addresses specified by these policy objects will be tagged with this group's SGT value if no other tagging scheme is being used (each requires one unique attribute) (default: [])",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/groups/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the group' })),
          sgt: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'SGT value of the group' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the group' }),
          ),
          policyObjects: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the policy object' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the policy object' }),
                ),
              }),
            ).annotate({
              description:
                "The policy objects that belong to this group; traffic from addresses specified by these policy objects will be tagged with this group's SGT value if no other tagging scheme is being used (each requires one unique attribute)",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/policies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/adaptivePolicy/policies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceGroup: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({ description: 'The ID of the source adaptive policy group' }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the source adaptive policy group',
              }),
            ),
            sgt: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The SGT of the source adaptive policy group',
              }),
            ),
          }).annotate({
            description: 'The source adaptive policy group (requires one unique attribute)',
          }),
          destinationGroup: Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The ID of the destination adaptive policy group',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the destination adaptive policy group',
              }),
            ),
            sgt: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The SGT of the destination adaptive policy group',
              }),
            ),
          }).annotate({
            description: 'The destination adaptive policy group (requires one unique attribute)',
          }),
          acls: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the adaptive policy ACL' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the adaptive policy ACL' }),
                ),
              }),
            ).annotate({
              description:
                'An ordered array of adaptive policy ACLs (each requires one unique attribute) that apply to this policy (default: [])',
            }),
          ),
          lastEntryRule: Schema.optionalKey(
            Schema.Literals(['allow', 'default', 'deny']).annotate({
              description: 'The rule to apply if there is no matching ACL (default: "default")',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/policies/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceGroup: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of the source adaptive policy group',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the source adaptive policy group',
                }),
              ),
              sgt: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The SGT of the source adaptive policy group',
                }),
              ),
            }).annotate({
              description: 'The source adaptive policy group (requires one unique attribute)',
            }),
          ),
          destinationGroup: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of the destination adaptive policy group',
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the destination adaptive policy group',
                }),
              ),
              sgt: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The SGT of the destination adaptive policy group',
                }),
              ),
            }).annotate({
              description: 'The destination adaptive policy group (requires one unique attribute)',
            }),
          ),
          acls: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the adaptive policy ACL' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The name of the adaptive policy ACL' }),
                ),
              }),
            ).annotate({
              description:
                'An ordered array of adaptive policy ACLs (each requires one unique attribute) that apply to this policy',
            }),
          ),
          lastEntryRule: Schema.optionalKey(
            Schema.Literals(['allow', 'default', 'deny']).annotate({
              description: 'The rule to apply if there is no matching ACL',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/adaptivePolicy/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/adaptivePolicy/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabledNetworks: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of network IDs with adaptive policy enabled',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { enabledNetworks: ['L_11111111', 'L_22222222', 'N_33333333', 'L_44444444'] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/admins',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/admins',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.annotate({
            description:
              'The email of the dashboard administrator. This attribute can not be updated.',
          }),
          name: Schema.String.annotate({ description: 'The name of the dashboard administrator' }),
          orgAccess: Schema.Literals(['enterprise', 'full', 'none', 'read-only']).annotate({
            description:
              "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
          }),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                tag: Schema.String.annotate({ description: 'The name of the tag' }),
                access: Schema.Literals([
                  'full',
                  'guest-ambassador',
                  'monitor-only',
                  'read-only',
                ]).annotate({
                  description:
                    "The privilege of the dashboard administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only'",
                }),
              }),
            ).annotate({
              description: 'The list of tags that the dashboard administrator has privileges on',
            }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String.annotate({ description: 'The network ID' }),
                access: Schema.String.annotate({
                  description:
                    "The privilege of the dashboard administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'switchport' or 'switch-port-manager'",
                }),
                packetCaptureAllowed: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'True if admin has access to the packet capture utility. Only allowed if switch-port-manager or switchport is the access value',
                  }),
                ),
                switchPortTags: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Switch port tags the admin will have access to. Only allowed if switch-port-manager or switchport is the access value',
                  }),
                ),
              }),
            ).annotate({
              description:
                'The list of networks that the dashboard administrator has privileges on',
            }),
          ),
          authenticationMethod: Schema.optionalKey(
            Schema.Literal('Email').annotate({
              description:
                "No longer used as of Cisco SecureX end-of-life. Can be one of 'Email'. The default is Email authentication.",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, adminId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the dashboard administrator' }),
          ),
          orgAccess: Schema.optionalKey(
            Schema.Literals(['enterprise', 'full', 'none', 'read-only']).annotate({
              description:
                "The privilege of the dashboard administrator on the organization. Can be one of 'full', 'read-only', 'enterprise' or 'none'",
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                tag: Schema.String.annotate({ description: 'The name of the tag' }),
                access: Schema.Literals([
                  'full',
                  'guest-ambassador',
                  'monitor-only',
                  'read-only',
                ]).annotate({
                  description:
                    "The privilege of the dashboard administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only'",
                }),
              }),
            ).annotate({
              description: 'The list of tags that the dashboard administrator has privileges on',
            }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String.annotate({ description: 'The network ID' }),
                access: Schema.String.annotate({
                  description:
                    "The privilege of the dashboard administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'switchport' or 'switch-port-manager'",
                }),
                packetCaptureAllowed: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'True if admin has access to the packet capture utility. Only allowed if switch-port-manager or switchport is the access value',
                  }),
                ),
                switchPortTags: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description:
                      'Switch port tags the admin will have access to. Only allowed if switch-port-manager or switchport is the access value',
                  }),
                ),
              }),
            ).annotate({
              description:
                'The list of networks that the dashboard administrator has privileges on',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, adminId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/alerts/profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/alerts/profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literals([
            'appOutage',
            'voipJitter',
            'voipMos',
            'voipPacketLoss',
            'wanLatency',
            'wanPacketLoss',
            'wanStatus',
            'wanUtilization',
          ]).annotate({ description: 'The alert type' }),
          alertCondition: Schema.Struct({
            duration: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The total duration in seconds that the threshold should be crossed before alerting',
              }),
            ),
            window: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The look back period in seconds for sensing the alert',
              }),
            ),
            bit_rate_bps: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The threshold the metric must cross to be valid for alerting. Used only for WAN Utilization alerts.',
              }),
            ),
            loss_ratio: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description:
                  'The threshold the metric must cross to be valid for alerting. Used only for Packet Loss alerts.',
              }),
            ),
            latency_ms: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The threshold the metric must cross to be valid for alerting. Used only for WAN Latency alerts.',
              }),
            ),
            jitter_ms: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'The threshold the metric must cross to be valid for alerting. Used only for VoIP Jitter alerts.',
              }),
            ),
            mos: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ).annotate({
                description:
                  'The threshold the metric must drop below to be valid for alerting. Used only for VoIP MOS alerts.',
              }),
            ),
            interface: Schema.optionalKey(
              Schema.Literals(['cellular', 'wan1', 'wan2', 'wan3', 'wan4']).annotate({
                description:
                  'The uplink observed for the alert.  interface must be one of the following: wan1, wan2, wan3, cellular, wan4',
              }),
            ),
          }).annotate({ description: 'The conditions that determine if the alert triggers' }),
          recipients: Schema.Struct({
            emails: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'A list of emails that will receive information about the alert',
              }),
            ),
            httpServerIds: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'A list base64 encoded urls of webhook endpoints that will receive information about the alert',
              }),
            ),
          }).annotate({ description: 'List of recipients that will recieve the alert.' }),
          networkTags: Schema.Array(Schema.String).annotate({
            description: 'Networks with these tags will be monitored for the alert',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'User supplied description of the alert' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, alertConfigId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Is the alert config enabled' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals([
              'appOutage',
              'voipJitter',
              'voipMos',
              'voipPacketLoss',
              'wanLatency',
              'wanPacketLoss',
              'wanStatus',
              'wanUtilization',
            ]).annotate({ description: 'The alert type' }),
          ),
          alertCondition: Schema.optionalKey(
            Schema.Struct({
              duration: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The total duration in seconds that the threshold should be crossed before alerting',
                }),
              ),
              window: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The look back period in seconds for sensing the alert',
                }),
              ),
              bit_rate_bps: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for WAN Utilization alerts.',
                }),
              ),
              loss_ratio: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for Packet Loss alerts.',
                }),
              ),
              latency_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for WAN Latency alerts.',
                }),
              ),
              jitter_ms: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'The threshold the metric must cross to be valid for alerting. Used only for VoIP Jitter alerts.',
                }),
              ),
              mos: Schema.optionalKey(
                Schema.Number.check(
                  Schema.isBetween({
                    minimum: -3.4028234663852886e38,
                    maximum: 3.4028234663852886e38,
                  }),
                ).annotate({
                  description:
                    'The threshold the metric must drop below to be valid for alerting. Used only for VoIP MOS alerts.',
                }),
              ),
              interface: Schema.optionalKey(
                Schema.Literals(['cellular', 'wan1', 'wan2', 'wan3', 'wan4']).annotate({
                  description:
                    'The uplink observed for the alert.  interface must be one of the following: wan1, wan2, wan3, cellular, wan4',
                }),
              ),
            }).annotate({ description: 'The conditions that determine if the alert triggers' }),
          ),
          recipients: Schema.optionalKey(
            Schema.Struct({
              emails: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'A list of emails that will receive information about the alert',
                }),
              ),
              httpServerIds: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'A list base64 encoded urls of webhook endpoints that will receive information about the alert',
                }),
              ),
            }).annotate({ description: 'List of recipients that will recieve the alert.' }),
          ),
          networkTags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Networks with these tags will be monitored for the alert',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'User supplied description of the alert' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, alertConfigId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
          status: Schema.optionalKey(Schema.Literals(['active', 'error', 'pending', 'success'])),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(2592000),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines/jobs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          pipelineIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Literals([
              'complete',
              'deferred',
              'failed',
              'new',
              'ready',
              'running',
              'scheduled',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/api/rest/provisioning/pipelines/jobs/overviews/byPipeline',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pipelineIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          adminId: Schema.optionalKey(Schema.String),
          path: Schema.optionalKey(Schema.String),
          method: Schema.optionalKey(Schema.Literals(['DELETE', 'GET', 'POST', 'PUT'])),
          responseCode: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sourceIp: Schema.optionalKey(Schema.String),
          userAgent: Schema.optionalKey(Schema.String),
          version: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
          ),
          operationIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/apiRequests/overview/responseCodes/byInterval',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          version: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
          ),
          operationIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sourceIps: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          adminIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          userAgent: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/l3',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/ports/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          interfaces: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Struct({
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The interface name of the port' }),
                    ),
                    slot: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ).annotate({ description: 'The slot of the port' }),
                    ),
                    subslot: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) => (input === 'null' ? null : input),
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.NullOr(
                            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt()),
                          ),
                        ),
                      ).annotate({ description: 'The subslot of the port' }),
                    ),
                    number: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(Schema.isInt())
                        .annotate({ description: 'The number of the port' }),
                    ),
                  }),
                ),
              ),
            ),
          ),
          numbers: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/interfaces/ports/profiles/assignments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/ports/transceivers/readings/history/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2592000),
              ),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          portIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/devices/redundancy/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of profile' }),
        }).annotate({ jsonSchemaExamples: [{ name: 'Default profile' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments/bulkCreate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              network: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'ID of the network' }),
                  ),
                }).annotate({ description: 'The network attached to the profile' }),
              ),
              profile: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'ID of the profile' }),
                  ),
                }).annotate({ description: 'The profile the network is attached to' }),
              ),
            }),
          ).annotate({ description: 'List containing the network ID and Profile ID' }),
        }).annotate({
          jsonSchemaExamples: [
            { items: [{ network: { id: 'N_123456' }, profile: { id: '1234' } }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/profiles/assignments/bulkDelete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              assignmentId: Schema.optionalKey(
                Schema.String.annotate({ description: 'ID of the assignment' }),
              ),
            }),
          ).annotate({ description: 'List containing the assignment ID' }),
        }).annotate({ jsonSchemaExamples: [{ items: [{ assignmentId: '123456' }] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/local/profiles/:profileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, profileId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of profile' }),
        }).annotate({ jsonSchemaExamples: [{ name: 'Default profile' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/local/profiles/:profileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, profileId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/local/records',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/local/records',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.String.annotate({ description: 'Hostname for the DNS record' }),
          address: Schema.String.annotate({ description: 'IP for the DNS record' }),
          profile: Schema.Struct({
            id: Schema.String.annotate({ description: 'Profile ID' }),
          }).annotate({ description: 'The profile the DNS record is associated with' }),
        }).annotate({
          jsonSchemaExamples: [
            { hostname: 'www.test.com', address: '10.1.1.0', profile: { id: '1' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/local/records/:recordId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, recordId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hostname: Schema.optionalKey(
            Schema.String.annotate({ description: 'Hostname for the DNS record' }),
          ),
          address: Schema.optionalKey(
            Schema.String.annotate({ description: 'IP for the DNS record' }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String.annotate({ description: 'Profile ID' })),
            }).annotate({ description: 'The profile the DNS record is associated with' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { hostname: 'www.test.com', address: '10.1.1.0', profile: { id: '1' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/dns/local/records/:recordId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, recordId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/dns/split/profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of profile' }),
          hostnames: Schema.Array(Schema.String).annotate({
            description:
              'The hostname patterns to match for redirection. For more information on Split DNS hostname pattern formatting, please consult the Split DNS KB.',
          }),
          nameservers: Schema.Struct({
            addresses: Schema.Array(Schema.String).annotate({
              description:
                'The nameserver address(es) to use for redirection. A maximum of one address is supported.',
            }),
          }).annotate({ description: 'Contains the nameserver information for redirection.' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments/bulkCreate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              network: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'ID of the network' }),
                  ),
                }).annotate({ description: 'The network attached to the profile' }),
              ),
              profile: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'ID of the profile' }),
                  ),
                }).annotate({ description: 'The profile the network is attached to' }),
              ),
            }),
          ).annotate({ description: 'List containing the network ID and Profile ID' }),
        }).annotate({
          jsonSchemaExamples: [
            { items: [{ network: { id: 'N_123456' }, profile: { id: '1234' } }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/dns/split/profiles/assignments/bulkDelete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              assignmentId: Schema.optionalKey(
                Schema.String.annotate({ description: 'ID of the assignment' }),
              ),
            }),
          ).annotate({ description: 'List containing the assignment ID' }),
        }).annotate({ jsonSchemaExamples: [{ items: [{ assignmentId: '123456' }] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/dns/split/profiles/:profileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, profileId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of profile' })),
          hostnames: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The hostname patterns to match for redirection. For more information on Split DNS hostname pattern formatting, please consult the Split DNS KB.',
            }),
          ),
          nameservers: Schema.optionalKey(
            Schema.Struct({
              addresses: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'The nameserver address(es) to use for redirection. A maximum of one address is supported.',
                }),
              ),
            }).annotate({ description: 'Contains the nameserver information for redirection.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, profileId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/firewall/multicastForwarding/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/interfaces/packets/overviews/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(1209600),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/routing/vrfs/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/routing/vrfs/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.annotate({
            description: 'Boolean indicating whether VRFs are enabled for the organization.',
          }),
        }).annotate({ jsonSchemaExamples: [{ enabled: false }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/events',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(31536000),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/httpsInspection/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/httpsi',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/httpsi/certificates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contents: Schema.String.annotate({
            description:
              'The private key and certificate used to inspect HTTPS traffic. The certificate must be in .pem format.',
          }),
          serials: Schema.Array(Schema.String).annotate({
            description:
              'Serial numbers of the security appliances that will receive the new HTTPS certificate for HTTPS Inspection',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allowedRules: Schema.Array(
            Schema.Struct({
              ruleId: Schema.String.annotate({
                description:
                  'A rule identifier of the format meraki:intrusion/snort/GID/<gid>/SID/<sid>. gid and sid can be obtained from either https://www.snort.org/rule-docs or as ruleIds from the security events in /organization/[orgId]/securityEvents',
              }),
              message: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'Message is optional and is ignored on a PUT call. It is allowed in order for PUT to be compatible with GET',
                }),
              ),
            }),
          ).annotate({ description: 'Sets a list of specific SNORT signatures to allow' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          mode: Schema.optionalKey(Schema.Literals(['base', 'intrusion'])),
          policyIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy: Schema.optionalKey(
            Schema.Struct({
              name: Schema.String.annotate({ description: 'Display name for the policy' }),
              description: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Description of the policy' }),
              ),
              basePolicy: Schema.Struct({
                id: Schema.String.annotate({
                  description: 'Identifier of the base policy the intrusion rules extend',
                }),
              }).annotate({ description: 'Base policy metadata' }),
            }).annotate({ description: 'Attributes for the intrusion policy' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          policyIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, policyId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy: Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'Display name for the policy' }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Description of the policy' }),
            ),
            basePolicy: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Identifier for the base policy the intrusion rules extend.',
                    }),
                  ),
                }),
              ).annotate({ description: 'Base policy metadata' }),
            ),
          }).annotate({ description: 'Attributes for the intrusion policy' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, policyId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/overrides/declare',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, policyId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(
            Schema.Literals(['complete', 'partial']).annotate({
              description:
                'Controls how the configuration payload in the request body is applied to the resource. This parameter dictates the declarative mode:\n\n* **`complete`**: The request body represents the entire desired configuration for this resource. Any existing configurations that are not included in the payload will be removed.\n* **`partial` (default)**: The request body contains only the configurations to be created or modified. Existing configurations that are not specified in the payload will be preserved.\n',
            }),
          ),
          recursive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Controls how the configuration payload in the request body applies to the rule group hierarchy. When true, the API applies each declared override to the rule group itself and its descendants unless the payload explicitly sets a descendant override. When false (default), the API applies overrides only to the rule groups listed in the payload.\n',
            }),
          ),
          items: Schema.Array(
            Schema.Struct({
              group: Schema.Struct({
                id: Schema.String.annotate({ description: 'Identifier of the rule group' }),
              }).annotate({ description: 'Rule group reference' }),
              security: Schema.Struct({
                level: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Security level override',
                }),
              }).annotate({ description: 'Security metadata' }),
            }),
          ).annotate({ description: 'Desired overrides state' }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          policyId: Schema.String,
          ruleGroupId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          override: Schema.Struct({
            security: Schema.Struct({
              level: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Security level override',
              }),
            }).annotate({ description: 'Security metadata' }),
          }).annotate({
            description: 'Attributes for the override for a rule group in a intrusion policy',
          }),
        }).annotate({ jsonSchemaExamples: [{ override: { security: { level: 3 } } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/ruleGroups/:ruleGroupId/override',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          policyId: Schema.String,
          ruleGroupId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          override: Schema.Struct({
            security: Schema.Struct({
              level: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Security level override',
              }),
            }).annotate({ description: 'Security metadata' }),
          }).annotate({
            description: 'Attributes for the override for a rule group in a intrusion policy',
          }),
        }).annotate({ jsonSchemaExamples: [{ override: { security: { level: 3 } } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/overrides/declare',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, policyId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mode: Schema.optionalKey(
            Schema.Literals(['complete', 'partial']).annotate({
              description:
                "Controls how the configuration payload in the request body is applied to the resource. This parameter dictates the declarative mode:\n\n* **`complete`**: The request body represents the entire desired configuration for this resource. Any existing configurations that are not included in the payload will be removed. This effectively performs a full replacement or overwrite of the resource's configuration.\n* **`partial` (default)**: The request body contains only the configurations to be created or modified. Existing configurations that are not specified in the payload will be preserved. This performs a merge or partial update, applying only the changes specified.\n",
            }),
          ),
          items: Schema.Array(
            Schema.Struct({
              rule: Schema.Struct({
                id: Schema.String.annotate({ description: 'Identifier of the IPS rule' }),
              }).annotate({ description: 'IPS rule reference' }),
              action: Schema.Literals([
                'alert',
                'block',
                'disable',
                'drop',
                'log',
                'pass',
                'reset',
              ]).annotate({ description: 'Override action' }),
            }),
          ).annotate({ description: 'Desired overrides state' }),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          policyId: Schema.String,
          ruleId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          override: Schema.Struct({
            action: Schema.Literals([
              'alert',
              'block',
              'disable',
              'drop',
              'log',
              'pass',
              'reset',
            ]).annotate({ description: 'Override action' }),
          }).annotate({ description: 'Override attributes' }),
        }).annotate({ jsonSchemaExamples: [{ override: { action: 'disable' } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/appliance/security/intrusion/policies/:policyId/rules/:ruleId/override',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          policyId: Schema.String,
          ruleId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          override: Schema.Struct({
            action: Schema.Literals([
              'alert',
              'block',
              'disable',
              'drop',
              'log',
              'pass',
              'reset',
            ]).annotate({ description: 'Override action for the rule' }),
          }).annotate({ description: 'Rule override to create' }),
        }).annotate({ jsonSchemaExamples: [{ override: { action: 'disable' } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          policyIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          parentRuleGroupIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overrides',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          policyIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overrides/:overrideId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, overrideId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/ruleGroups/overviews',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          policyIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          parentRuleGroupIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/rules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          policyIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          parentRuleGroupIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/security/intrusion/rules/overrides',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          policyIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/appliance/security/intrusion/rules/overrides/:overrideId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, overrideId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/trafficShaping/vpnExclusions/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplink/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          iccids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/nat/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          interfaces: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/statuses/overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/uplinks/usage/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(1209600),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/siteToSite/ipsec/peers/slas',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/siteToSite/ipsec/peers/slas',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'SLA policy name' }),
                ),
                uri: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Endpoint for testing SLA' }),
                ),
              }),
            ).annotate({ description: 'List of IPsec SLA policies' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { items: [{ name: 'sla policy', uri: 'http://checkthisendpoint.com' }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/stats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/appliance/vpn/thirdPartyVPNPeers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/thirdPartyVPNPeers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          peers: Schema.Array(
            Schema.Struct({
              peerId: Schema.optionalKey(
                Schema.String.annotate({ description: 'The ID of the IPsec peer' }),
              ),
              name: Schema.String.annotate({ description: 'The name of the VPN peer' }),
              publicIp: Schema.optionalKey(
                Schema.String.annotate({ description: '[optional] The public IP of the VPN peer' }),
              ),
              publicHostname: Schema.optionalKey(
                Schema.String.annotate({
                  description: '[optional] The public hostname of the VPN peer',
                }),
              ),
              privateSubnets: Schema.Array(Schema.String).annotate({
                description: 'The list of the private subnets of the VPN peer',
              }),
              localId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '[optional] The local ID is used to identify the MX to the peer. This will apply to all MXs this peer applies to.',
                }),
              ),
              remoteId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    '[optional] The remote ID is used to identify the connecting VPN peer. This can either be a valid IPv4 Address, FQDN or User FQDN.',
                }),
              ),
              ipsecPolicies: Schema.optionalKey(
                Schema.Struct({
                  ikeCipherAlgo: Schema.optionalKey(
                    Schema.Array(
                      Schema.Literals(['aes128', 'aes192', 'aes256', 'des', 'tripledes']),
                    ).annotate({
                      description:
                        "This is the cipher algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des'",
                    }),
                  ),
                  ikeAuthAlgo: Schema.optionalKey(
                    Schema.Array(Schema.Literals(['md5', 'sha1', 'sha256'])).annotate({
                      description:
                        "This is the authentication algorithm to be used in Phase 1. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                    }),
                  ),
                  ikePrfAlgo: Schema.optionalKey(
                    Schema.Array(
                      Schema.Literals(['default', 'prfmd5', 'prfsha1', 'prfsha256']),
                    ).annotate({
                      description:
                        "[optional] This is the pseudo-random function to be used in IKE_SA. The value should be an array with one of the following algorithms: 'prfsha256', 'prfsha1', 'prfmd5', 'default'. The 'default' option can be used to default to the Authentication algorithm.",
                    }),
                  ),
                  ikeDiffieHellmanGroup: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "This is the Diffie-Hellman group to be used in Phase 1. The value should be an array with one of the following algorithms: 'group14', 'group5', 'group2', 'group1'",
                    }),
                  ),
                  ikeLifetime: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The lifetime of the Phase 1 SA in seconds.',
                    }),
                  ),
                  childCipherAlgo: Schema.optionalKey(
                    Schema.Array(
                      Schema.Literals(['aes128', 'aes192', 'aes256', 'des', 'null', 'tripledes']),
                    ).annotate({
                      description:
                        "This is the cipher algorithms to be used in Phase 2. The value should be an array with one or more of the following algorithms: 'aes256', 'aes192', 'aes128', 'tripledes', 'des', 'null'",
                    }),
                  ),
                  childAuthAlgo: Schema.optionalKey(
                    Schema.Array(Schema.Literals(['md5', 'sha1', 'sha256'])).annotate({
                      description:
                        "This is the authentication algorithms to be used in Phase 2. The value should be an array with one of the following algorithms: 'sha256', 'sha1', 'md5'",
                    }),
                  ),
                  childPfsGroup: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        "This is the Diffie-Hellman group to be used for Perfect Forward Secrecy in Phase 2. The value should be an array with one of the following values: 'disabled','group14', 'group5', 'group2', 'group1'",
                    }),
                  ),
                  childLifetime: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The lifetime of the Phase 2 SA in seconds.',
                    }),
                  ),
                }).annotate({
                  description:
                    'Custom IPSec policies for the VPN peer. If not included and a preset has not been chosen, the default preset for IPSec policies will be used.',
                }),
              ),
              ipsecPoliciesPreset: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    "One of the following available presets: 'default (insecure)', 'secure', 'aws (insecure)', 'aws_v2', 'azure (insecure)', 'azure_v2', 'umbrella (insecure)', 'umbrella_v2', 'umbrella (deprecated)', 'zscaler (insecure)', 'zscaler_v2'. If this is provided, the 'ipsecPolicies' parameter is ignored.",
                }),
              ),
              slaPolicy: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The ID of the SLA policy' }),
                  ),
                }).annotate({
                  description:
                    '[optional] Information about the SLA policy to be applied to the peer',
                }),
              ),
              secret: Schema.String.annotate({
                description: 'The shared secret with the VPN peer',
              }),
              ikeVersion: Schema.Literals(['1', '2'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('1')))
                .annotate({
                  description:
                    "[optional] The IKE version to be used for the IPsec VPN peer configuration. Defaults to '1' when omitted.",
                }),
              networkTags: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "A list of network tags that will connect with this peer. Use ['all'] for all networks. Use ['none'] for no networks. If not included, the default is ['all'].",
                }),
              ),
              network: Schema.optionalKey(
                Schema.Struct({
                  ids: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: '[optional] A list of network IDs.',
                    }),
                  ),
                }).annotate({
                  description:
                    '[optional] A list of network Names and IDs that will connect with this peer. Supported only for MX 19.1 and above.',
                }),
              ),
              isRouteBased: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    '[optional] If true, the VPN peer is route-based. If not included, the default is false. Supported only for MX 19.1 and above.',
                }),
              ),
              ebgpNeighbor: Schema.optionalKey(
                Schema.Struct({
                  neighborIp: Schema.optionalKey(
                    Schema.String.annotate({ description: 'IPv4/IPv6 address of the neighbor' }),
                  ),
                  ipVersion: Schema.optionalKey(
                    Schema.Literals([4, 6]).annotate({
                      description: 'The IP version of the neighbor',
                    }),
                  ),
                  remoteAsNumber: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Remote ASN of the neighbor. The remote ASN must be an integer between 1 and 4294967295.',
                    }),
                  ),
                  ebgpHoldTimer: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'The eBGP hold timer in seconds for each neighbor. The eBGP hold timer must be an integer between 12 and 240.',
                    }),
                  ),
                  ebgpMultihop: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Configure this if the neighbor is not adjacent. The eBGP multi-hop must be an integer between 1 and 255.',
                    }),
                  ),
                  sourceIp: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Source IP of eBGP neighbor' }),
                  ),
                  vrf: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.String.annotate({
                        description:
                          'VRF ID for the Catalyst BGP neighbor. Use 0 for the default VRF.',
                      }),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'VRF name for the Catalyst BGP neighbor.',
                        }),
                      ),
                    }).annotate({
                      description:
                        'The VRF associated with the BGP neighbor. Required for Catalyst BGP peers, including an explicit default VRF (id 0); optional for existing MX peers, which use the default VRF when omitted.',
                    }),
                  ),
                  pathPrepend: Schema.optionalKey(
                    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                      description:
                        'Prepends the AS_PATH BGP Attribute associated with routes received from the remote peer. Configurable value of ASNs to prepend. Length of the array may not exceed 10, and each ASN in the array must be an integer between 1 and 4294967295. AS_PATH is 4th in the decision tree when identical routes from multiple peers exist.',
                    }),
                  ),
                  multiExitDiscriminator: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Configures the local metric associated with routes received from the remote peer. Routes from peers with lower metrics are will be preferred. Must be an integer between 0 and 4294967295. MED is 6th in the decision tree when identical routes from multiple peers exist.',
                    }),
                  ),
                  weight: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Configures the local metric associated with routes received from the remote peer. Routes from peers with lower metrics are will be preferred. Must be an integer between 0 and 4294967295. MED is 6th in the decision tree when identical routes from multiple peers exist.',
                    }),
                  ),
                }).annotate({
                  description:
                    '[optional] The BGP neighbor configuration for the VPN peer. Supported only for MX 19.1 and above.',
                }),
              ),
              ecmpUplinkConfigs: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'ID of the ECMP uplink configuration',
                      }),
                    ),
                    wan: Schema.optionalKey(
                      Schema.Literals(['WAN 1', 'WAN 2', 'WAN 3', 'WAN 4']).annotate({
                        description: 'The WAN uplink associated with this ECMP configuration.',
                      }),
                    ),
                    privateSubnets: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'The list of the private subnets of the VPN peer',
                      }),
                    ),
                    ebgpNeighbor: Schema.optionalKey(
                      Schema.Struct({
                        neighborIp: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'IPv4/IPv6 address of the neighbor',
                          }),
                        ),
                        sourceIp: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Source IP of eBGP neighbor' }),
                        ),
                      }).annotate({
                        description:
                          '[optional] The BGP neighbor configuration for the VPN peer. Supported only for MX 19.1 and above.',
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    '[optional] The ECMP per-uplink BGP-over-IPsec configuration for the VPN peer.',
                }),
              ),
              priorityInGroup: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    '[optional] Represents the order of peer inside a group. If you submit a request with the numbers [1, 9, 999], these numbers will be automatically adjusted to a sequential order starting from 1. So, they will be changed to [1, 2, 3] to reflect their positions in the sequence.',
                }),
              ),
              group: Schema.optionalKey(
                Schema.Struct({
                  number: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        '[optional] Represents the ordering of primary and backup tunnels group. primary and backup tunnels are grouped by this number. If you submit a request with the numbers [1, 9, 999], these numbers will be automatically adjusted to a sequential order starting from 1. So, they will be changed to [1, 2, 3] to reflect their positions in the sequence.',
                    }),
                  ),
                  failover: Schema.optionalKey(
                    Schema.Struct({
                      directToInternet: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            '[optional] When both primary and backup tunnels are down, direct traffic to the internet. Traffic will be routed via the WAN',
                        }),
                      ),
                    }).annotate({
                      description: '[optional] Contains the failover configuration for the group.',
                    }),
                  ),
                  activeActiveTunnel: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: '[optional] Both primary and backup tunnels are active.',
                    }),
                  ),
                }).annotate({
                  description:
                    '[optional] Contains the mapping between primary tunnel and backup tunnels.',
                }),
              ),
            }),
          ).annotate({ description: 'The list of VPN peers' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/appliance/vpn/vpnFirewallRules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rules: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                comment: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Description of the rule (optional)' }),
                ),
                policy: Schema.Literals(['allow', 'deny']).annotate({
                  description: "'allow' or 'deny' traffic specified by this rule",
                }),
                protocol: Schema.Literals(['any', 'icmp', 'icmp6', 'tcp', 'udp']).annotate({
                  description:
                    "The type of protocol (must be 'tcp', 'udp', 'icmp', 'icmp6' or 'any')",
                }),
                srcPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of source port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                srcCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of source IP address(es) (in IP or CIDR notation), or 'any' (FQDN not supported)",
                }),
                destPort: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      "Comma-separated list of destination port(s) (integer in the range 1-65535), or 'any'",
                  }),
                ),
                destCidr: Schema.String.annotate({
                  description:
                    "Comma-separated list of destination IP address(es) (in IP or CIDR notation) or 'any' (FQDN not supported)",
                }),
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
          networkId: Schema.optionalKey(Schema.String),
          severity: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
          ),
          tsStart: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          tsEnd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          category: Schema.optionalKey(
            Schema.Literals([
              'configuration',
              'connectivity',
              'device_health',
              'experience_metrics',
              'insights',
            ]),
          ),
          sortBy: Schema.optionalKey(
            Schema.Literals(['category', 'dismissedAt', 'resolvedAt', 'severity', 'startedAt']),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          deviceTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
          ),
          deviceTags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dismissed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          resolved: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          suppressAlertsForOfflineNodes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/dismiss',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertIds: Schema.Array(Schema.String).annotate({
            description:
              'Array of alert IDs in this organization to dismiss. Missing or inaccessible alert IDs return 404.',
          }),
        }).annotate({ jsonSchemaExamples: [{ alertIds: ['1234', '4567'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkId: Schema.optionalKey(Schema.String),
          severity: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
          ),
          tsStart: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          tsEnd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          category: Schema.optionalKey(
            Schema.Literals([
              'configuration',
              'connectivity',
              'device_health',
              'experience_metrics',
              'insights',
            ]),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          deviceTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
          ),
          deviceTags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dismissed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          resolved: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          suppressAlertsForOfflineNodes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
          networkId: Schema.optionalKey(Schema.String),
          severity: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
          ),
          tsStart: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          tsEnd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          category: Schema.optionalKey(
            Schema.Literals([
              'configuration',
              'connectivity',
              'device_health',
              'experience_metrics',
              'insights',
            ]),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          deviceTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
          ),
          deviceTags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dismissed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          resolved: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          suppressAlertsForOfflineNodes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/byType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
          networkId: Schema.optionalKey(Schema.String),
          severity: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
          ),
          tsStart: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          tsEnd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          category: Schema.optionalKey(
            Schema.Literals([
              'configuration',
              'connectivity',
              'device_health',
              'experience_metrics',
              'insights',
            ]),
          ),
          sortBy: Schema.optionalKey(
            Schema.Literals(['count', 'lastAlertedAt', 'networkCount', 'severity', 'startedAt']),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          deviceTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
          ),
          deviceTags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          active: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dismissed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          resolved: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          includeDeviceTags: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          includeNetworks: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          suppressAlertsForOfflineNodes: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/overview/historical',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          segmentDuration: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
          networkId: Schema.optionalKey(Schema.String),
          severity: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
          ),
          tsStart: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          tsEnd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          category: Schema.optionalKey(
            Schema.Literals([
              'configuration',
              'connectivity',
              'device_health',
              'experience_metrics',
              'insights',
            ]),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          deviceTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of the alert profile' }),
          networkIds: Schema.Array(Schema.String).annotate({
            description: 'Networks associated with this alert profile',
          }),
          alertTypes: Schema.Array(Schema.String).annotate({
            description: 'Alert types associated with this alert profile',
          }),
          alertScheduleId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'ID of the alert schedule associated with this profile',
            }),
          ),
          configuration: Schema.Struct({
            enabled: Schema.Boolean.annotate({ description: 'Whether the alerts are enabled' }),
            maintenance: Schema.optionalKey(
              Schema.Struct({
                silencing: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether silencing is enabled in maintenance mode',
                      }),
                    ),
                  }).annotate({ description: 'Silencing configuration for maintenance' }),
                ),
              }).annotate({ description: 'Maintenance configuration for this profile' }),
            ),
            alertDestinations: Schema.Struct({
              email: Schema.Struct({
                enabled: Schema.Boolean.annotate({
                  description: 'Whether or not the email channel is enabled for this alert type',
                }),
                recipients: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of email addresses to receive the notifications',
                  }),
                ),
              }).annotate({ description: 'Email channel configuration' }),
              sms: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.Boolean.annotate({
                    description: 'Whether or not the sms channel is enabled for this alert type',
                  }),
                  recipients: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'List of sms recipient phone numbers to receive the notifications',
                    }),
                  ),
                }).annotate({ description: 'SMS channel configuration' }),
              ),
              webhook: Schema.Struct({
                enabled: Schema.Boolean.annotate({
                  description: 'Whether or not the webhook channel is enabled for this alert type',
                }),
                recipients: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of webhook recipient ids',
                  }),
                ),
              }).annotate({ description: 'Webhook channel configuration' }),
            }).annotate({
              description: 'List of alert channels and destinations for the alert type',
            }),
          }).annotate({ description: 'Alert configuration for this profile' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, profileId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of the alert profile' }),
          networkIds: Schema.Array(Schema.String).annotate({
            description: 'Networks associated with this alert profile',
          }),
          alertTypes: Schema.Array(Schema.String).annotate({
            description: 'Alert types associated with this alert profile',
          }),
          alertScheduleId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'ID of the alert schedule associated with this profile',
            }),
          ),
          configuration: Schema.Struct({
            enabled: Schema.Boolean.annotate({ description: 'Whether the alerts are enabled' }),
            maintenance: Schema.optionalKey(
              Schema.Struct({
                silencing: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether silencing is enabled in maintenance mode',
                      }),
                    ),
                  }).annotate({ description: 'Silencing configuration for maintenance' }),
                ),
              }).annotate({ description: 'Maintenance configuration for this profile' }),
            ),
            alertDestinations: Schema.Struct({
              email: Schema.Struct({
                enabled: Schema.Boolean.annotate({
                  description: 'Whether or not the email channel is enabled for this alert type',
                }),
                recipients: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of email addresses to receive the notifications',
                  }),
                ),
              }).annotate({ description: 'Email channel configuration' }),
              sms: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.Boolean.annotate({
                    description: 'Whether or not the sms channel is enabled for this alert type',
                  }),
                  recipients: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'List of sms recipient phone numbers to receive the notifications',
                    }),
                  ),
                }).annotate({ description: 'SMS channel configuration' }),
              ),
              webhook: Schema.Struct({
                enabled: Schema.Boolean.annotate({
                  description: 'Whether or not the webhook channel is enabled for this alert type',
                }),
                recipients: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'List of webhook recipient ids',
                  }),
                ),
              }).annotate({ description: 'Webhook channel configuration' }),
            }).annotate({
              description: 'List of alert channels and destinations for the alert type',
            }),
          }).annotate({ description: 'Alert configuration for this profile' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, profileId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/assurance/alerts/restore',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alertIds: Schema.Array(Schema.String).annotate({
            description:
              'Array of alert IDs in this organization to restore. Missing or inaccessible alert IDs return 404.',
          }),
        }).annotate({ jsonSchemaExamples: [{ alertIds: ['1234', '4567'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/taxonomy/categories',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/taxonomy/types',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/alerts/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/impactedDevice/wireless/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkGroupIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(7200),
                Schema.isLessThanOrEqualTo(1209600),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/assurance/wireless/experience/successfulConnections/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
            ),
          ),
          ssidNumbers: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
                      ),
                    ),
                ).check(Schema.isMaxLength(100)),
              ),
            ),
          ),
          bands: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['2.4', '5', '6'])).check(Schema.isMaxLength(3)),
              ),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(900),
                Schema.isLessThanOrEqualTo(1209600),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/brandingPolicies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/brandingPolicies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of the Dashboard branding policy.' }),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean indicating whether this policy is enabled.',
            }),
          ),
          appearance: Schema.optionalKey(
            Schema.Struct({
              dashboardMenuTheme: Schema.optionalKey(
                Schema.Literals(['dark', 'light']).annotate({
                  description: 'Dashboard menu theme.',
                }),
              ),
            }).annotate({ description: 'Dashboard appearance settings.' }),
          ),
          adminSettings: Schema.optionalKey(
            Schema.Struct({
              appliesTo: Schema.optionalKey(
                Schema.Literals([
                  'All SAML admins',
                  'All admins',
                  'All admins of networks tagged...',
                  'All admins of networks...',
                  'All enterprise admins',
                  'All network admins',
                  'All organization admins',
                  'Specific admins...',
                ]).annotate({
                  description:
                    "Which kinds of admins this policy applies to. Can be one of 'All organization admins', 'All enterprise admins', 'All network admins', 'All admins of networks...', 'All admins of networks tagged...', 'Specific admins...', 'All admins' or 'All SAML admins'.",
                }),
              ),
              values: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "      If 'appliesTo' is set to one of 'Specific admins...', 'All admins of networks...' or 'All admins of networks tagged...', then you must specify this 'values' property to provide the set of\n      entities to apply the branding policy to. For 'Specific admins...', specify an array of admin IDs. For 'All admins of\n      networks...', specify an array of network IDs and/or configuration template IDs. For 'All admins of networks tagged...',\n      specify an array of tag names.\n",
                }),
              ),
            }).annotate({
              description: 'Settings for describing which kinds of admins this policy applies to.',
            }),
          ),
          helpSettings: Schema.optionalKey(
            Schema.Struct({
              helpTab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The Help tab, under which all support information resides. If this tab is hidden, no other 'Help' branding\n      customizations will be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              getHelpSubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> Get Help' subtab on which Cisco Meraki KB, Product Manuals, and Support/Case Information are displayed. Note\n      that if this subtab is hidden, branding customizations for the KB on 'Get help', Cisco Meraki product documentation,\n      and support contact info will not be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              communitySubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> Community' subtab which provides a link to Meraki Community. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              casesSubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> Cases' Dashboard subtab on which Cisco Meraki support cases for this organization can be managed. Can be one\n      of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              dataProtectionRequestsSubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> Data protection requests' Dashboard subtab on which requests to delete, restrict, or export end-user data can\n      be audited. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              getHelpSubtabKnowledgeBaseSearch: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "      The KB search box which appears on the Help page. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                }),
              ),
              universalSearchKnowledgeBaseSearch: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The universal search box always visible on Dashboard will, by default, present results from the Meraki KB. This configures\n      whether these Meraki KB results should be returned. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              ciscoMerakiProductDocumentation: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "      The 'Product Manuals' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                }),
              ),
              supportContactInfo: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "      The 'Contact Meraki Support' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                }),
              ),
              newFeaturesSubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> New features' subtab where new Dashboard features are detailed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              firewallInfoSubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> Firewall info' subtab where necessary upstream firewall rules for communication to the Cisco Meraki cloud are\n      listed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              apiDocsSubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> API docs' subtab where a detailed description of the Dashboard API is listed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              hardwareReplacementsSubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> Replacement info' subtab where important information regarding device replacements is detailed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              smForums: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'SM Forums' subtab which links to community-based support for Cisco Meraki Systems Manager. Only configurable for\n      organizations that contain Systems Manager networks. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              helpWidget: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help Widget' is a support widget which provides access to live chat, documentation links, Sales contact info,\n      and other contact avenues to reach Meraki Support. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
            }).annotate({
              description:
                "      Settings for describing the modifications to various Help page features. Each property in this object accepts one of\n      'default or inherit' (do not modify functionality), 'hide' (remove the section from Dashboard), or 'show' (always show\n      the section on Dashboard). Some properties in this object also accept custom HTML used to replace the section on\n      Dashboard; see the documentation for each property to see the allowed values.\n Each property defaults to 'default or inherit' when not provided.",
            }),
          ),
          customLogo: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not there is a custom logo enabled.',
                }),
              ),
              image: Schema.optionalKey(
                Schema.Struct({
                  contents: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The file contents (a base 64 encoded string) of your new logo.',
                    }),
                  ),
                  format: Schema.optionalKey(
                    Schema.Literals(['gif', 'jpg', 'png']).annotate({
                      description:
                        "The format of the encoded contents.  Supported formats are 'png', 'gif', and jpg'.",
                    }),
                  ),
                }).annotate({ description: 'Properties for setting the image.' }),
              ),
            }).annotate({
              description: 'Properties describing the custom logo attached to the branding policy.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/brandingPolicies/priorities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          brandingPolicyIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                '      An ordered list of branding policy IDs that determines the priority order of how to apply the policies\n',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ brandingPolicyIds: ['123', '456', '789'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, brandingPolicyId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/brandingPolicies/:brandingPolicyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, brandingPolicyId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of the Dashboard branding policy.' }),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean indicating whether this policy is enabled.',
            }),
          ),
          appearance: Schema.optionalKey(
            Schema.Struct({
              dashboardMenuTheme: Schema.optionalKey(
                Schema.Literals(['dark', 'light']).annotate({
                  description: 'Dashboard menu theme.',
                }),
              ),
            }).annotate({ description: 'Dashboard appearance settings.' }),
          ),
          adminSettings: Schema.optionalKey(
            Schema.Struct({
              appliesTo: Schema.optionalKey(
                Schema.Literals([
                  'All SAML admins',
                  'All admins',
                  'All admins of networks tagged...',
                  'All admins of networks...',
                  'All enterprise admins',
                  'All network admins',
                  'All organization admins',
                  'Specific admins...',
                ]).annotate({
                  description:
                    "Which kinds of admins this policy applies to. Can be one of 'All organization admins', 'All enterprise admins', 'All network admins', 'All admins of networks...', 'All admins of networks tagged...', 'Specific admins...', 'All admins' or 'All SAML admins'.",
                }),
              ),
              values: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    "      If 'appliesTo' is set to one of 'Specific admins...', 'All admins of networks...' or 'All admins of networks tagged...', then you must specify this 'values' property to provide the set of\n      entities to apply the branding policy to. For 'Specific admins...', specify an array of admin IDs. For 'All admins of\n      networks...', specify an array of network IDs and/or configuration template IDs. For 'All admins of networks tagged...',\n      specify an array of tag names.\n",
                }),
              ),
            }).annotate({
              description: 'Settings for describing which kinds of admins this policy applies to.',
            }),
          ),
          helpSettings: Schema.optionalKey(
            Schema.Struct({
              helpTab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The Help tab, under which all support information resides. If this tab is hidden, no other 'Help' branding\n      customizations will be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              getHelpSubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> Get Help' subtab on which Cisco Meraki KB, Product Manuals, and Support/Case Information are displayed. Note\n      that if this subtab is hidden, branding customizations for the KB on 'Get help', Cisco Meraki product documentation,\n      and support contact info will not be visible. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              communitySubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> Community' subtab which provides a link to Meraki Community. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              casesSubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> Cases' Dashboard subtab on which Cisco Meraki support cases for this organization can be managed. Can be one\n      of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              dataProtectionRequestsSubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> Data protection requests' Dashboard subtab on which requests to delete, restrict, or export end-user data can\n      be audited. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              getHelpSubtabKnowledgeBaseSearch: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "      The KB search box which appears on the Help page. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                }),
              ),
              universalSearchKnowledgeBaseSearch: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The universal search box always visible on Dashboard will, by default, present results from the Meraki KB. This configures\n      whether these Meraki KB results should be returned. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              ciscoMerakiProductDocumentation: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "      The 'Product Manuals' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                }),
              ),
              supportContactInfo: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "      The 'Contact Meraki Support' section of the 'Help -> Get Help' subtab. Can be one of 'default or inherit', 'hide', 'show', or a replacement custom HTML string.\n",
                }),
              ),
              newFeaturesSubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> New features' subtab where new Dashboard features are detailed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              firewallInfoSubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> Firewall info' subtab where necessary upstream firewall rules for communication to the Cisco Meraki cloud are\n      listed. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              apiDocsSubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> API docs' subtab where a detailed description of the Dashboard API is listed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              hardwareReplacementsSubtab: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help -> Replacement info' subtab where important information regarding device replacements is detailed. Can be one of\n      'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              smForums: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'SM Forums' subtab which links to community-based support for Cisco Meraki Systems Manager. Only configurable for\n      organizations that contain Systems Manager networks. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
              helpWidget: Schema.optionalKey(
                Schema.Literals(['default or inherit', 'hide', 'show']).annotate({
                  description:
                    "      The 'Help Widget' is a support widget which provides access to live chat, documentation links, Sales contact info,\n      and other contact avenues to reach Meraki Support. Can be one of 'default or inherit', 'hide' or 'show'.\n",
                }),
              ),
            }).annotate({
              description:
                "      Settings for describing the modifications to various Help page features. Each property in this object accepts one of\n      'default or inherit' (do not modify functionality), 'hide' (remove the section from Dashboard), or 'show' (always show\n      the section on Dashboard). Some properties in this object also accept custom HTML used to replace the section on\n      Dashboard; see the documentation for each property to see the allowed values.\n",
            }),
          ),
          customLogo: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not there is a custom logo enabled.',
                }),
              ),
              image: Schema.optionalKey(
                Schema.Struct({
                  contents: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The file contents (a base 64 encoded string) of your new logo.',
                    }),
                  ),
                  format: Schema.optionalKey(
                    Schema.Literals(['gif', 'jpg', 'png']).annotate({
                      description:
                        "The format of the encoded contents.  Supported formats are 'png', 'gif', and jpg'.",
                    }),
                  ),
                }).annotate({ description: 'Properties for setting the image.' }),
              ),
            }).annotate({
              description: 'Properties describing the custom logo attached to the branding policy.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, brandingPolicyId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/boundaries/areas/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/boundaries/lines/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/customAnalytics/artifacts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/camera/customAnalytics/artifacts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique name of the artifact' }),
          ),
        }).annotate({ jsonSchemaExamples: [{ name: 'example' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/customAnalytics/artifacts/:artifactId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, artifactId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/camera/customAnalytics/artifacts/:artifactId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, artifactId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/detections/history/byBoundary/byInterval',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          boundaryIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          ranges: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Struct({
                  startTime: Schema.String.annotate({ description: 'The range start time' }),
                  endTime: Schema.String.annotate({ description: 'The range end time' }),
                  interval: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt())
                    .annotate({ description: 'The range interval in seconds' }),
                }),
              ),
            ),
          ),
          duration: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          boundaryTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['person', 'vehicle']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/onboarding/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/camera/onboarding/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serial: Schema.optionalKey(Schema.String.annotate({ description: 'Serial of camera' })),
          wirelessCredentialsSent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Note whether credentials were sent successfully',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ serial: 'Q234-ABCD-5678', wirelessCredentialsSent: true }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/permissions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/permissions/:permissionScopeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, permissionScopeId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/camera/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/camera/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the new role. Must be unique. This parameter is required.',
          }),
          appliedOnDevices: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                tag: Schema.optionalKey(Schema.String.annotate({ description: 'Device tag.' })),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Device id.' })),
                inNetworksWithTag: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Network tag scope' }),
                ),
                inNetworksWithId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Network ID scope. Legacy numeric IDs are also accepted.',
                  }),
                ),
                permissionScopeId: Schema.String.annotate({ description: 'Permission scope id' }),
              }),
            ).annotate({
              description: 'Device tag on which this specified permission is applied.',
            }),
          ),
          appliedOnNetworks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                tag: Schema.optionalKey(Schema.String.annotate({ description: 'Network tag' })),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Network ID. Legacy numeric IDs are also accepted.',
                  }),
                ),
                permissionScopeId: Schema.String.annotate({ description: 'Permission scope id' }),
              }),
            ).annotate({
              description: 'Network tag on which this specified permission is applied.',
            }),
          ),
          appliedOrgWide: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                permissionScopeId: Schema.String.annotate({ description: 'Permission scope id' }),
              }),
            ).annotate({ description: 'Permissions to be applied org wide.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/camera/roles/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the new role. Must be unique.' }),
          ),
          appliedOnDevices: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                tag: Schema.optionalKey(Schema.String.annotate({ description: 'Device tag.' })),
                id: Schema.optionalKey(Schema.String.annotate({ description: 'Device id.' })),
                inNetworksWithTag: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Network tag scope' }),
                ),
                inNetworksWithId: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Network ID scope. Legacy numeric IDs are also accepted.',
                  }),
                ),
                permissionScopeId: Schema.String.annotate({ description: 'Permission scope id' }),
              }),
            ).annotate({
              description: 'Device tag on which this specified permission is applied.',
            }),
          ),
          appliedOnNetworks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                tag: Schema.optionalKey(Schema.String.annotate({ description: 'Network tag' })),
                id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Network ID. Legacy numeric IDs are also accepted.',
                  }),
                ),
                permissionScopeId: Schema.String.annotate({ description: 'Permission scope id' }),
              }),
            ).annotate({
              description: 'Network tag on which this specified permission is applied.',
            }),
          ),
          appliedOrgWide: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                permissionScopeId: Schema.String.annotate({ description: 'Permission scope id' }),
              }),
            ).annotate({ description: 'Permissions to be applied org wide.' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clients/usage/byNetwork/byCluster',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(3600),
                Schema.isLessThanOrEqualTo(604800),
              ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkGroupIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          clusterIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          usageUnits: Schema.optionalKey(Schema.Literals(['GB', 'KB', 'MB', 'TB'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/failover/targets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          clusterIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/failover/targets/byCluster',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          clusterIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/networks/overviews',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          siteIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tunnelingSources: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['configured', 'roaming']))),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(
            Schema.Literals([
              'clients',
              'clusterId',
              'connections',
              'name',
              'networkId',
              'siteName',
              'ssids',
            ]),
          ),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/campusGateway/clusters/provision',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterId: Schema.String.annotate({ description: 'ID of the cluster to be provisioned' }),
          network: Schema.Struct({
            id: Schema.String.annotate({ description: 'ID of the network to be provisioned' }),
          }).annotate({ description: 'Network to be provisioned' }),
          name: Schema.String.annotate({ description: 'Name of the new cluster' }),
          uplinks: Schema.Array(
            Schema.Struct({
              interface: Schema.String.annotate({
                description: 'Interface identifier, should be set to man1',
              }),
              vlan: Schema.Number.check(Schema.isInt()).annotate({
                description: 'VLAN ID of the interface',
              }),
              addresses: Schema.Array(
                Schema.Struct({
                  assignmentMode: Schema.Literals(['dynamic', 'static']).annotate({
                    description: 'Assignment mode of the interface',
                  }),
                  protocol: Schema.optionalKey(
                    Schema.Literal('ipv4').annotate({
                      description: 'Protocol of the interface when assignment mode is static',
                    }),
                  ),
                  gateway: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Gateway of the interface when assignment mode is static',
                    }),
                  ),
                  subnetMask: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Subnet mask of the interface when assignment mode is static',
                    }),
                  ),
                }),
              ).annotate({ description: 'Addresses of the interface' }),
            }),
          ).annotate({ description: 'Uplink interface settings of the cluster' }),
          tunnels: Schema.Array(
            Schema.Struct({
              uplink: Schema.optionalKey(
                Schema.Struct({
                  interface: Schema.String.annotate({ description: 'Uplink interface identifier' }),
                }).annotate({
                  description: 'Uplink interface details if uplink is reused as tunnel',
                }),
              ),
              interface: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Interface identifier, should be set to tun1. Specify this interface only if uplink isn't reused as tunnel",
                }),
              ),
              vlan: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'VLAN ID of the interface',
                }),
              ),
              addresses: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    protocol: Schema.Literal('ipv4').annotate({
                      description: 'Protocol of the interface',
                    }),
                    gateway: Schema.String.annotate({ description: 'Gateway of the interface' }),
                    subnetMask: Schema.String.annotate({
                      description: 'Subnet mask of the interface',
                    }),
                  }),
                ).annotate({ description: 'Addresses of the interface' }),
              ),
            }),
          ).annotate({
            description:
              'Tunnel interface settings of the cluster: Reuse uplink or specify tunnel interface',
          }),
          nameservers: Schema.Struct({
            addresses: Schema.Array(Schema.String).annotate({
              description: 'Addresses of the nameservers',
            }),
          }).annotate({ description: 'Nameservers of the cluster' }),
          portChannels: Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'ID of the port channel(If not specified, system will create Port Channel)',
                }),
              ),
              name: Schema.String.annotate({ description: 'Name of the port channel' }),
              vlan: Schema.Number.check(Schema.isInt()).annotate({
                description: 'VLAN ID of the port channel',
              }),
              allowedVlans: Schema.String.annotate({
                description: 'Allowed VLANs of the port channel',
              }),
            }),
          ).annotate({ description: 'Port channel settings of the cluster' }),
          devices: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                serial: Schema.String.annotate({ description: 'Serial of the device' }),
                uplinks: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      interface: Schema.String.annotate({ description: 'Uplink interface name' }),
                      addresses: Schema.Array(
                        Schema.Struct({
                          protocol: Schema.Literal('ipv4').annotate({
                            description: 'Protocol of the interface',
                          }),
                          address: Schema.String.annotate({
                            description: 'IP address of the interface',
                          }),
                        }),
                      ).annotate({ description: 'Uplink IP addresses of the device' }),
                    }),
                  ).annotate({
                    description:
                      'Uplink settings of the device when uplink assignment mode of cluster is static',
                  }),
                ),
                tunnels: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      interface: Schema.String.annotate({ description: 'Tunnel interface name' }),
                      addresses: Schema.Array(
                        Schema.Struct({
                          protocol: Schema.Literal('ipv4').annotate({
                            description: 'Protocol of the interface',
                          }),
                          address: Schema.String.annotate({
                            description: 'IP address of the interface',
                          }),
                        }),
                      ).annotate({ description: 'Tunnel IP addresses of the device' }),
                    }),
                  ).annotate({
                    description:
                      'Tunnel settings of the device when tunnel interface of cluster is specified',
                  }),
                ),
              }),
            ).annotate({ description: 'Devices to be added to the cluster' }),
          ),
          failover: Schema.optionalKey(
            Schema.Struct({
              targets: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    clusterId: Schema.String.annotate({
                      description: 'ID of the failover target cluster',
                    }),
                    priority: Schema.optionalKey(
                      Schema.Literal(1).annotate({
                        description: 'Priority of the failover target cluster',
                      }),
                    ),
                  }),
                ).annotate({ description: 'Failover targets for the cluster' }),
              ),
            }).annotate({ description: 'Failover targets for the cluster' }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Notes about cluster with max size of 511 characters allowed',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.Literals(['clusterId', 'name', 'networkId', 'ssidId'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/clusters/tunnelable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromNetworkIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          excludeSsidNumbers: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/campusGateway/clusters/tunneling/batchUpdate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              cluster: Schema.Struct({
                id: Schema.String.annotate({ description: 'Cluster ID' }),
              }).annotate({ description: 'MCG cluster information' }),
              network: Schema.Struct({
                id: Schema.String.annotate({ description: 'Network ID' }),
              }).annotate({ description: 'Network information' }),
              data: Schema.Struct({
                encryption: Schema.Struct({
                  enabled: Schema.Boolean.annotate({
                    description: 'Whether or not tunnel traffic should be encrypted',
                  }),
                }).annotate({
                  description: 'Encryption settings of the data plane to be configured',
                }),
              }).annotate({ description: 'Attributes related to the data plane' }),
            }),
          ).annotate({ description: 'MCG cluster-network tunnel settings' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clusterIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          dataEncryptionEnabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/connections',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          campusGatewaySerials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          campusGatewayClusterIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          campusGatewayTunnelStatuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          campusGatewayPriorities: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
                ),
              ),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          models: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          dataEncryptionStatuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['down', 'up']))),
            ),
          ),
          sortBy: Schema.optionalKey(
            Schema.Literals([
              'clients',
              'dataEncryption',
              'interfaces',
              'name',
              'networkName',
              'serial',
              'status',
            ]),
          ),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/connections/overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          campusGatewaySerials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          campusGatewayClusterIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          campusGatewayTunnelStatuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          campusGatewayPriorities: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
                ),
              ),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          models: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          dataEncryptionStatuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['down', 'up']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/devices/system/cpu/load',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/campusGateway/devices/uplinks/localOverrides/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/inventory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/inventory/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'Status the eSIM will be updated to' }),
          ),
        }).annotate({ jsonSchemaExamples: [{ status: 'activated' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.annotate({ description: 'Service provider account ID' }),
          apiKey: Schema.String.annotate({ description: 'Service provider account API key' }),
          serviceProvider: Schema.Struct({
            name: Schema.String.annotate({ description: 'Service provider name' }),
          }).annotate({ description: 'Service Provider information' }),
          title: Schema.String.annotate({ description: 'Service provider account name' }),
          username: Schema.String.annotate({ description: 'Service provider account username' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/ratePlans',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/:accountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, accountId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Service provider account name used on the Meraki UI',
            }),
          ),
          apiKey: Schema.optionalKey(
            Schema.String.annotate({ description: 'Service provider account API key' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { title: 'My AT&T account', apiKey: 'foobarfoobarfoobarfoobarfoobarfoobar' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/cellularGateway/esims/serviceProviders/accounts/:accountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, accountId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/cellularGateway/esims/swap',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          swaps: Schema.Array(
            Schema.Struct({
              eid: Schema.String.annotate({ description: 'eSIM EID' }),
              target: Schema.optionalKey(
                Schema.Struct({
                  accountId: Schema.String.annotate({
                    description:
                      'ID of the target account; can be the account currently tied to the eSIM',
                  }),
                  communicationPlan: Schema.String.annotate({
                    description: 'Name of the target communication plan',
                  }),
                  ratePlan: Schema.String.annotate({ description: 'Name of the target rate plan' }),
                }).annotate({ description: 'Target Profile attributes' }),
              ),
            }),
          ).annotate({ description: 'Each object represents a swap for one eSIM' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, organizationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/cellularGateway/uplink/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          iccids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/authorities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorityIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sortBy: Schema.optionalKey(Schema.Literals(['authorityId', 'featureType', 'status'])),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          includeChain: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/certificates/authorities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorityId: Schema.String.annotate({
            description:
              'ID of the certificate authority to trust. The CA must currently be untrusted.',
          }),
        }).annotate({ jsonSchemaExamples: [{ authorityId: '5409' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/certificates/authorities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          featureType: Schema.String.annotate({
            description: 'Feature this CA serves (e.g., radsec, openroaming, zigbee)',
          }),
        }).annotate({ jsonSchemaExamples: [{ featureType: 'radsec' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/certificates/authorities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorityId: Schema.String.annotate({
            description: 'ID of the certificate authority to delete',
          }),
          name: Schema.String.annotate({ description: 'Certificate authority name' }),
        }).annotate({ jsonSchemaExamples: [{ authorityId: '5409', name: 'radsec-123' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/authorities/jobs/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, jobId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/certificates/authorities/revoke',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorityId: Schema.String.annotate({
            description: 'ID of the feature certificate authority to revoke',
          }),
        }).annotate({ jsonSchemaExamples: [{ authorityId: '5409' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/certificates/revocationLists',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateAuthorityIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/claim',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orders: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The numbers of the orders that should be claimed',
            }),
          ),
          serials: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The serials of the devices that should be claimed',
            }),
          ),
          licenses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.String.annotate({ description: 'The key of the license' }),
                mode: Schema.optionalKey(
                  Schema.Literals(['addDevices', 'renew']).annotate({
                    description:
                      "Either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. This parameter is legacy and does not apply to organizations with per-device licensing enabled.",
                  }),
                ),
              }),
            ).annotate({ description: 'The licenses that should be claimed' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkTag: Schema.optionalKey(Schema.String),
          deviceTag: Schema.optionalKey(Schema.String),
          ssidName: Schema.optionalKey(Schema.String),
          usageUplink: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(16070400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/clients/overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/clients/search',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          mac: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/clone',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the new organization' }),
        }).annotate({ jsonSchemaExamples: [{ name: 'My organization' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/configTemplates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the configuration template' }),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The timezone of the configuration template. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article</a>. Not applicable if copying from existing network or template",
            }),
          ),
          copyFromNetworkId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the network or config template to copy configuration from',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, configTemplateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, configTemplateId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the configuration template' }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The timezone of the configuration template. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ name: 'My config template', timeZone: 'America/Los_Angeles' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/configTemplates/:configTemplateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, configTemplateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, configTemplateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          configTemplateId: Schema.String,
          profileId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports/:portId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          configTemplateId: Schema.String,
          profileId: Schema.String,
          portId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/configTemplates/:configTemplateId/switch/profiles/:profileId/ports/:portId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationId: Schema.String,
          configTemplateId: Schema.String,
          profileId: Schema.String,
          portId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The name of the switch template port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The list of tags of the switch template port.',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The status of the switch template port.' }),
          ),
          poeEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The PoE status of the switch template port.' }),
          ),
          perpetualPoe: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether Perpetual PoE is enabled on the switch template port. Perpetual PoE can only be enabled on ports that support PoE HA.',
                }),
              ),
            }).annotate({ description: 'Perpetual PoE settings for the switch template port.' }),
          ),
          fastPoe: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether Fast PoE is enabled on the switch template port. Fast PoE requires Perpetual PoE and can only be enabled on ports that support PoE HA.',
                }),
              ),
            }).annotate({ description: 'Fast PoE settings for the switch template port.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['access', 'dad', 'routed', 'stack', 'svl', 'trunk']).annotate({
              description:
                "The type of the switch template port ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
            }),
          ),
          vlan: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The VLAN of the switch template port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
            }),
          ),
          voiceVlan: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                'The voice VLAN of the switch template port. Only applicable to access ports.',
            }),
          ),
          allowedVlans: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The VLANs allowed on the switch template port. Only applicable to trunk ports.',
            }),
          ),
          isolationEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The isolation status of the switch template port.',
            }),
          ),
          rstpEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'The rapid spanning tree protocol status.' }),
          ),
          stpGuard: Schema.optionalKey(
            Schema.Literals(['bpdu guard', 'disabled', 'loop guard', 'root guard']).annotate({
              description:
                "The state of the STP guard ('disabled', 'root guard', 'bpdu guard' or 'loop guard').",
            }),
          ),
          stpPortFastTrunk: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The state of STP PortFast Trunk on the switch template port.',
            }),
          ),
          linkNegotiation: Schema.optionalKey(
            Schema.String.annotate({ description: 'The link speed for the switch template port.' }),
          ),
          portScheduleId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The ID of the port schedule. A value of null will clear the port schedule.',
            }),
          ),
          udld: Schema.optionalKey(
            Schema.Literals(['Alert only', 'Enforce']).annotate({
              description:
                'The action to take when Unidirectional Link is detected (Alert only, Enforce). Default configuration is Alert only.',
            }),
          ),
          accessPolicyType: Schema.optionalKey(
            Schema.Literals([
              'Custom access policy',
              'MAC allow list',
              'Open',
              'Sticky MAC allow list',
            ]).annotate({
              description:
                "The type of the access policy of the switch template port. Only applicable to access ports. Can be one of 'Open', 'Custom access policy', 'MAC allow list' or 'Sticky MAC allow list'.",
            }),
          ),
          accessPolicyNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The number of a custom access policy to configure on the switch template port. Only applicable when 'accessPolicyType' is 'Custom access policy'.",
            }),
          ),
          macAllowList: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "Only devices with MAC addresses specified in this list will have access to this port. Up to 20 MAC addresses can be defined. Only applicable when 'accessPolicyType' is 'MAC allow list'.",
            }),
          ),
          macWhitelistLimit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
              description:
                "The maximum number of MAC addresses for regular MAC allow list. Only applicable when 'accessPolicyType' is 'MAC allow list'.\n          Note: Config only supported on verions greater than ms18 only for classic switches.",
            }),
          ),
          stickyMacAllowList: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The initial list of MAC addresses for sticky Mac allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            }),
          ),
          stickyMacAllowListLimit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The maximum number of MAC addresses for sticky MAC allow list. Only applicable when 'accessPolicyType' is 'Sticky MAC allow list'.",
            }),
          ),
          stormControlEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The storm control status of the switch template port.',
            }),
          ),
          flexibleStackingEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'For supported switches (e.g. MS420/MS425), whether or not the port has flexible stacking enabled.',
            }),
          ),
          daiTrusted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, ARP packets for this port will be considered trusted, and Dynamic ARP Inspection will allow the traffic.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "When enabled, override this port's configuration with a port profile.",
                }),
              ),
              id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "When enabled, the ID of the port profile used to override the port's configuration.",
                }),
              ),
              iname: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'When enabled, the IName of the profile.',
                }),
              ),
            }).annotate({ description: 'Profile attributes' }),
          ),
          dot3az: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'The Energy Efficient Ethernet status of the switch template port.',
                }),
              ),
            }).annotate({ description: 'dot3az settings for the port' }),
          ),
          highSpeed: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether the high-speed logical port is enabled.',
                }),
              ),
            }).annotate({
              description: 'High speed port enablement settings for a high-speed logical port.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(31536000),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkId: Schema.optionalKey(Schema.String),
          adminId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          configurationUpdatedAfter: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tagsFilterType: Schema.optionalKey(Schema.Literals(['withAllTags', 'withAnyTags'])),
          name: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          macs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sensorMetrics: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          sensorAlertProfileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          models: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/availabilities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tagsFilterType: Schema.optionalKey(Schema.Literals(['withAllTags', 'withAnyTags'])),
          statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['alerting', 'dormant', 'offline', 'online'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/availabilities/changeHistory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['alerting', 'dormant', 'offline', 'online'])),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          includeAssigned: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          includedSerials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          excludedSerials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          includedProfileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          excludedProfileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          deviceTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          slots: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['esim', 'sim1', 'sim2']))),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of the profile to be added. This must be unique.',
          }),
          description: Schema.String.annotate({
            description: 'Description of the profile to be added.',
          }),
          rules: Schema.Array(
            Schema.Struct({
              slot: Schema.Literals(['esim', 'sim1', 'sim2']).annotate({
                description:
                  "The logical SIM identifier that the rule is applied to. One of: 'sim1', 'sim2', or 'esim'. Devices included in this group must have an active card/profile with the defined SIM slot in order to use this rule.",
              }),
              uplink: Schema.Struct({
                priority: Schema.Literals([1, 2]).annotate({
                  description:
                    'The uplink priority for this rule. One of: 1 or 2, where 1 is the highest priority.',
                }),
                isPreferred: Schema.Boolean.annotate({
                  description:
                    'Whether this uplink is the preferred one to use once all rules have been exhausted.',
                }),
              }).annotate({ description: 'Configuration for the uplink governed by this rule.' }),
              cap: Schema.Struct({
                value: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(1024000),
                ).annotate({
                  description: 'The total bandwidth available for the specified term in megabytes.',
                }),
                threshold: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                    Schema.isGreaterThanOrEqualTo(0.01),
                    Schema.isLessThanOrEqualTo(1),
                  ).annotate({
                    description:
                      'The data usage threshold at which the rule should be triggered. This is expressed as a float between 0.01 and 1.0 (where 0.01 is equal to 1% of total and 1.0 is equal to 100%). By default this will be 1.0.',
                  }),
                ),
                term: Schema.Struct({
                  resets: Schema.Literals(['daily', 'monthly', 'weekly']).annotate({
                    description:
                      "How often the device resets the aggregated data count. One of: 'daily', 'weekly', or 'monthly'.",
                  }),
                  starts: Schema.Struct({
                    hourOfDay: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(23),
                      ).annotate({
                        description:
                          'When the data usage term is to be reset daily, the hour the accounted bandwidth usage for the term should be reset. This can be between 0 and 23 (where 0 is 0:00 GMT and 23 is 23:00 GMT).',
                      }),
                    ),
                    dayOfWeek: Schema.optionalKey(
                      Schema.Literals(['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed']).annotate({
                        description:
                          "When the data usage term resets weekly, the day of week that the accounted bandwidth usage should reset. Uses the lowercase three-letter weekday abbreviation: 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', or 'sun'. Requests are normalized case-insensitively to this form.",
                      }),
                    ),
                    dayOfMonth: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(31),
                      ).annotate({
                        description:
                          'When the data usage term is to be reset monthly, the day of month that the accounted bandwidth usage for the term should be reset. This can be between 1 and 31 (months that have a number of days less than the value for dayOfMonth will begin on the last day of the month).',
                      }),
                    ),
                  }).annotate({
                    description:
                      "The reset point for the selected term. Exactly one of the nested values must be set depending on the selected reset frequency. Use 'hourOfDay' for a daily reset, 'dayOfWeek' for a weekly reset, and 'dayOfMonth' for a monthly reset.",
                  }),
                }).annotate({
                  description:
                    'The data usage term configuration that determines when the aggregated data count resets on the device.',
                }),
              }).annotate({ description: 'The data cap values to be set with this rule.' }),
              actions: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(
                      Schema.Literals(['failover', 'send_message']).annotate({
                        description:
                          "The type of action to be undertaken. One of: 'send_message' or 'failover'.",
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'The defined actions that will occur when the profile rule is triggered. No more than two actions may be defined for a rule.',
                }),
              ),
            }),
          ).annotate({
            description:
              'The rules associated with this profile. At least one rule and no more than two rules may be defined for a profile.',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(1000))),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(1000))),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments/batchCreate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              profile: Schema.Struct({
                id: Schema.String.annotate({
                  description: 'ID of the profile to be assigned to the device',
                }),
              }).annotate({ description: 'Profile to assign to the device' }),
              device: Schema.Struct({
                serial: Schema.String.annotate({
                  description: 'Serial of the device to be assigned to the profile',
                }),
              }).annotate({ description: 'Device to assign to the profile' }),
            }),
          )
            .check(Schema.isMaxLength(100))
            .annotate({ description: 'List of device-to-profile assignments to create.' }),
        }).annotate({
          jsonSchemaExamples: [
            { items: [{ profile: { id: '42' }, device: { serial: 'Q234-ABCD-5678' } }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/cellular/data/profiles/assignments/bulkDelete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              profile: Schema.Struct({
                id: Schema.String.annotate({
                  description: 'ID of the profile to be unassigned from the device',
                }),
              }).annotate({ description: 'Profile to unassign from the device' }),
              device: Schema.Struct({
                serial: Schema.String.annotate({
                  description: 'Serial of the device to be unassigned from the profile',
                }),
              }).annotate({ description: 'Device to unassign from the profile' }),
            }),
          )
            .check(Schema.isMaxLength(100))
            .annotate({ description: 'List of device-to-profile assignments to remove.' }),
        }).annotate({
          jsonSchemaExamples: [
            { items: [{ profile: { id: '42' }, device: { serial: 'Q234-ABCD-5678' } }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/devices/cellular/data/profiles/:profileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, profileId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the profile.' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'New description of the profile.' }),
          ),
          rules: Schema.Array(
            Schema.Struct({
              slot: Schema.Literals(['esim', 'sim1', 'sim2']).annotate({
                description:
                  "The logical SIM identifier that the rule is applied to. One of: 'sim1', 'sim2', or 'esim'. Devices included in this group must have an active card/profile with the defined SIM slot in order to use this rule.",
              }),
              uplink: Schema.Struct({
                priority: Schema.Literals([1, 2]).annotate({
                  description:
                    'The uplink priority for this rule. One of: 1 or 2, where 1 is the highest priority.',
                }),
                isPreferred: Schema.Boolean.annotate({
                  description:
                    'Whether this uplink is the preferred one to use once all rules have been exhausted.',
                }),
              }).annotate({ description: 'Configuration for the uplink governed by this rule.' }),
              cap: Schema.Struct({
                value: Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(1),
                  Schema.isLessThanOrEqualTo(1024000),
                ).annotate({
                  description: 'The total bandwidth available for the specified term in megabytes.',
                }),
                threshold: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                    Schema.isGreaterThanOrEqualTo(0.01),
                    Schema.isLessThanOrEqualTo(1),
                  ).annotate({
                    description:
                      'The data usage threshold at which the rule should be triggered. This is expressed as a float between 0.01 and 1.0 (where 0.01 is equal to 1% of total and 1.0 is equal to 100%). By default this will be 1.0.',
                  }),
                ),
                term: Schema.Struct({
                  resets: Schema.Literals(['daily', 'monthly', 'weekly']).annotate({
                    description:
                      "How often the device resets the aggregated data count. One of: 'daily', 'weekly', or 'monthly'.",
                  }),
                  starts: Schema.Struct({
                    hourOfDay: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(0),
                        Schema.isLessThanOrEqualTo(23),
                      ).annotate({
                        description:
                          'When the data usage term is to be reset daily, the hour the accounted bandwidth usage for the term should be reset. This can be between 0 and 23 (where 0 is 0:00 GMT and 23 is 23:00 GMT).',
                      }),
                    ),
                    dayOfWeek: Schema.optionalKey(
                      Schema.Literals(['fri', 'mon', 'sat', 'sun', 'thu', 'tue', 'wed']).annotate({
                        description:
                          "When the data usage term resets weekly, the day of week that the accounted bandwidth usage should reset. Uses the lowercase three-letter weekday abbreviation: 'mon', 'tue', 'wed', 'thu', 'fri', 'sat', or 'sun'. Requests are normalized case-insensitively to this form.",
                      }),
                    ),
                    dayOfMonth: Schema.optionalKey(
                      Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(31),
                      ).annotate({
                        description:
                          'When the data usage term is to be reset monthly, the day of month that the accounted bandwidth usage for the term should be reset. This can be between 1 and 31 (months that have a number of days less than the value for dayOfMonth will begin on the last day of the month).',
                      }),
                    ),
                  }).annotate({
                    description:
                      "The reset point for the selected term. Exactly one of the nested values must be set depending on the selected reset frequency. Use 'hourOfDay' for a daily reset, 'dayOfWeek' for a weekly reset, and 'dayOfMonth' for a monthly reset.",
                  }),
                }).annotate({
                  description:
                    'The data usage term configuration that determines when the aggregated data count resets on the device.',
                }),
              }).annotate({ description: 'The data cap values to be set with this rule.' }),
              actions: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(
                      Schema.Literals(['failover', 'send_message']).annotate({
                        description:
                          "The type of action to be undertaken. One of: 'send_message' or 'failover'.",
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'The defined actions that will occur when the profile rule is triggered. No more than two actions may be defined for a rule.',
                }),
              ),
            }),
          ).annotate({
            description:
              'The rules associated with this profile. At least one rule and no more than two rules may be defined for a profile.',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, profileId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/usage/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(1000))),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/data/usage/history/byDevice/byInterval',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(10))),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/geolocations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/uplinks/bands/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/cellular/uplinks/towers/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/certificates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          featureTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['openroaming', 'radsec', 'zigbee']))),
            ),
          ),
          sortBy: Schema.optionalKey(Schema.Literals(['authorityId', 'featureType', 'status'])),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/controller/migrations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          target: Schema.optionalKey(Schema.Literal('wirelessController')),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/controller/migrations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.Array(Schema.String).annotate({
            description: 'A list of Meraki Serials to migrate',
          }),
          target: Schema.Literal('wirelessController').annotate({
            description: 'The controller or management mode to which the devices will be migrated',
          }),
        }).annotate({
          jsonSchemaExamples: [{ serials: ['QABC-DEFG-HIJK'], target: 'wirelessController' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/details/bulkUpdate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.Array(Schema.String).annotate({
            description: 'A list of serials of devices to update',
          }),
          details: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({ description: 'Name of device detail' }),
              value: Schema.optionalKey(
                Schema.String.annotate({ description: 'Value of device detail' }),
              ),
            }),
          ).annotate({ description: 'An array of details' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          models: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/packetCapture/captures',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          captureIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          process: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          captureStatus: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          name: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          clientMac: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          notes: Schema.optionalKey(Schema.String),
          deviceName: Schema.optionalKey(Schema.String),
          adminName: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(31536000),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          sortOrder: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.Array(Schema.String).annotate({
            description: 'The serial(s) of the device(s)',
          }),
          name: Schema.String.annotate({ description: 'Name of packet capture file' }),
          outputType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Output type of packet capture file. Possible values: text, pcap, cloudshark, or upload_to_cloud',
            }),
          ),
          destination: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Destination of packet capture file. Possible values: [upload_to_cloud]',
            }),
          ),
          ports: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Ports of packet capture file, comma-separated',
            }),
          ),
          notes: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reason for taking the packet capture' }),
          ),
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Duration in seconds of packet capture',
            }),
          ),
          filterExpression: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter expression for packet capture' }),
          ),
          interface: Schema.optionalKey(
            Schema.String.annotate({ description: 'Interface of the device' }),
          ),
          advanced: Schema.optionalKey(
            Schema.Struct({
              physicalInterfaceDirection: Schema.optionalKey(
                Schema.Literals(['both', 'in', 'out']).annotate({
                  description: 'Direction for physical interface capture',
                }),
              ),
              controlPlaneDirection: Schema.optionalKey(
                Schema.Literals(['both', 'in', 'out']).annotate({
                  description: 'Direction for control plane capture',
                }),
              ),
              innerFilterMacs: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Inner MAC address filter for tunneled traffic (up to 5 MAC addresses for Campus Gateway devices)',
                }),
              ),
              bufferFiles: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of buffer files for circular buffer capture (1-5 for Campus Gateway devices)',
                }),
              ),
              maxFilesize: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Maximum file size in megabytes (MB). Range: 1-100 MB when bufferFiles=1, 1-500 MB when bufferFiles=2-5',
                }),
              ),
              captureType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of capture. Possible values: linear (default), circular',
                }),
              ),
              packetsPerSecond: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Packets per second limit for Campus Gateway devices (1-1000000).',
                }),
              ),
            }).annotate({
              description:
                'Advanced filters for IOSXE devices (supported for Campus Gateway devices only)',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          devices: Schema.Array(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Serial of the devices to schedule packet capture',
                }),
              ),
              switchports: Schema.optionalKey(
                Schema.String.annotate({ description: 'switchports to capture' }),
              ),
              interface: Schema.optionalKey(
                Schema.String.annotate({ description: 'interfaces to capture' }),
              ),
            }),
          ).annotate({ description: 'Device details (maximum of 20 devices allowed)' }),
          notes: Schema.optionalKey(Schema.String.annotate({ description: 'Reason for capture' })),
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Duration of the capture in seconds',
            }),
          ),
          filterExpression: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter expression for the capture' }),
          ),
          name: Schema.String.annotate({ description: 'Name of packet capture file' }),
          advanced: Schema.optionalKey(
            Schema.Struct({
              physicalInterfaceDirection: Schema.optionalKey(
                Schema.Literals(['both', 'in', 'out']).annotate({
                  description: 'Direction for physical interface capture',
                }),
              ),
              controlPlaneDirection: Schema.optionalKey(
                Schema.Literals(['both', 'in', 'out']).annotate({
                  description: 'Direction for control plane capture',
                }),
              ),
              innerFilterMac: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Inner MAC address filter for tunneled traffic (up to 5 MAC addresses for Campus Gateway devices)',
                }),
              ),
              bufferFiles: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Number of buffer files for circular buffer capture (1-5 for Campus Gateway devices)',
                }),
              ),
              maxFilesize: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Maximum file size in megabytes (MB). Range: 1-100 MB when bufferFiles=1, 1-500 MB when bufferFiles=2-5',
                }),
              ),
              captureType: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of capture. Possible values: linear (default), circular',
                }),
              ),
            }).annotate({ description: 'Advanced capture options (optional)' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          captureIds: Schema.Array(Schema.String).annotate({
            description: 'Delete the packet captures of the specified capture ids',
          }),
        }).annotate({ jsonSchemaExamples: [{ captureIds: ['1234', '4567'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, captureId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId/downloadUrl/generate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, captureId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/captures/:captureId/stop',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, captureId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.Array(Schema.String).annotate({
            description: 'The serial(s) of the device(s) to stop the capture on',
          }),
        }).annotate({ jsonSchemaExamples: [{ serials: ['Q234-ABCD-5678'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/packetCapture/schedules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scheduleIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          deviceIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/devices/packetCapture/schedules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          devices: Schema.Array(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Serial of the devices to schedule packet capture',
                }),
              ),
              switchports: Schema.optionalKey(
                Schema.String.annotate({ description: 'switchports to capture' }),
              ),
              interface: Schema.optionalKey(
                Schema.String.annotate({ description: 'interface to capture' }),
              ),
            }),
          ).annotate({ description: 'device details' }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the packet capture file' }),
          ),
          notes: Schema.optionalKey(Schema.String.annotate({ description: 'Reason for capture' })),
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Duration of the capture in seconds',
            }),
          ),
          filterExpression: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter expression for the capture' }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable or disable the schedule' }),
          ),
          schedule: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the schedule' }),
              ),
              startTs: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Start date and time of the recurring schedule entry',
                }),
              ),
              endTs: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'End date and time of the recurring schedule entry',
                }),
              ),
              frequency: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Frequency of the recurring schedule entry (hour, week, month, day, minute)',
                }),
              ),
              weekdays: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Weekdays for the schedule: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday',
                }),
              ),
              recurrence: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Cardinality of the schedule frequency, ex. 1 = every day, 2 = every other day (when frequency = day)',
                }),
              ),
            }).annotate({ description: 'Schedule details' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.Array(
            Schema.Struct({
              scheduleId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'ID of the schedule to update to the specified priority',
                }),
              ),
              priority: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'The priority of the schedule',
                }),
              ),
            }),
          ).annotate({ description: 'Array of schedule IDs and their priorities to reorder.' }),
        }).annotate({ jsonSchemaExamples: [{ order: [{ scheduleId: '1234', priority: 1 }] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/devices/packetCapture/schedules/:scheduleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, scheduleId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          devices: Schema.Array(
            Schema.Struct({
              serial: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Serial of the devices to schedule packet capture',
                }),
              ),
              switchports: Schema.optionalKey(
                Schema.String.annotate({ description: 'switchports to capture' }),
              ),
              interface: Schema.optionalKey(
                Schema.String.annotate({ description: 'interface to capture' }),
              ),
            }),
          ).annotate({ description: 'device details' }),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the packet capture file' }),
          ),
          notes: Schema.optionalKey(Schema.String.annotate({ description: 'Reason for capture' })),
          duration: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Duration of the capture in seconds',
            }),
          ),
          filterExpression: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter expression for the capture' }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable or disable the schedule' }),
          ),
          schedule: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the schedule' }),
              ),
              startTs: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Start date and time of the recurring schedule entry',
                }),
              ),
              endTs: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'End date and time of the recurring schedule entry',
                }),
              ),
              frequency: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Frequency of the recurring schedule entry (hour, week, month, day, minute)',
                }),
              ),
              weekdays: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Weekdays for the schedule: Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday',
                }),
              ),
              recurrence: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Cardinality of the schedule frequency, ex. 1 = every day, 2 = every other day (when frequency = day)',
                }),
              ),
            }).annotate({ description: 'Schedule details' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, scheduleId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scheduleId: Schema.String.annotate({
            description: 'Delete the capture schedules of the specified capture schedule id',
          }),
        }).annotate({ jsonSchemaExamples: [{ scheduleId: '1234' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/powerModules/statuses/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tagsFilterType: Schema.optionalKey(Schema.Literals(['withAllTags', 'withAnyTags'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/provisioning/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          status: Schema.optionalKey(Schema.Literals(['complete', 'incomplete', 'unprovisioned'])),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tagsFilterType: Schema.optionalKey(Schema.Literals(['withAllTags', 'withAnyTags'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          statuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['alerting', 'dormant', 'offline', 'online'])),
              ),
            ),
          ),
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          models: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tagsFilterType: Schema.optionalKey(Schema.Literals(['withAllTags', 'withAnyTags'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/statuses/overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/syslog/servers/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/syslog/servers/roles/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/system/memory/usage/history/byInterval',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/uplinks/addresses/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tagsFilterType: Schema.optionalKey(Schema.Literals(['withAllTags', 'withAnyTags'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/devices/uplinksLossAndLatency',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(300),
              ),
          ),
          uplink: Schema.optionalKey(Schema.Literals(['cellular', 'wan1', 'wan2', 'wan3'])),
          ip: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features/optIns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/earlyAccess/features/optIns',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shortName: Schema.String.annotate({
            description: 'Short name of the early access feature',
          }),
          limitScopeToNetworks: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of network IDs to apply the opt-in to',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ shortName: 'has_beta_api', limitScopeToNetworks: ['N_12345'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, optInId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, optInId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limitScopeToNetworks: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of network IDs to apply the opt-in to',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ limitScopeToNetworks: ['N_12345'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/earlyAccess/features/optIns/:optInId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, optInId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/firmware/upgrades',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/firmware/upgrades/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          macs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          firmwareUpgradeBatchIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          upgradeStatuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.Literals(['canceled', 'completed', 'scheduled', 'started'])),
              ),
            ),
          ),
          currentUpgradesOnly: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limitPerDevice: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/floorPlans/autoLocate/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          floorPlanIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/floorPlans/autoLocate/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          floorPlanIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/applications',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/insight/monitoredMediaServers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the VoIP provider' }),
          address: Schema.String.annotate({
            description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
          }),
          bestEffortMonitoringEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Indicates that if the media server doesn't respond to ICMP pings, the nearest hop will be used in its stead.",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, monitoredMediaServerId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/insight/monitoredMediaServers/:monitoredMediaServerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, monitoredMediaServerId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the VoIP provider' }),
          ),
          address: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The IP address (IPv4 only) or hostname of the media server to monitor',
            }),
          ),
          bestEffortMonitoringEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Indicates that if the media server doesn't respond to ICMP pings, the nearest hop will be used in its stead.",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, monitoredMediaServerId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/deployable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/deployed',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/integrations/xdr/networks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/integrations/xdr/networks/disable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networks: Schema.Array(
            Schema.Struct({
              networkId: Schema.String.annotate({ description: 'Network ID' }),
              productTypes: Schema.Array(Schema.Literal('appliance')).annotate({
                description: 'List of products for which to disable XDR',
              }),
            }),
          ).annotate({
            description: 'List containing the network ID and the product type to disable XDR on',
          }),
        }).annotate({
          jsonSchemaExamples: [
            { networks: [{ networkId: 'N_1234567', productTypes: ['appliance'] }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/integrations/xdr/networks/enable',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networks: Schema.Array(
            Schema.Struct({
              networkId: Schema.String.annotate({ description: 'Network ID' }),
              productTypes: Schema.Array(Schema.Literal('appliance')).annotate({
                description: 'List of products for which to enable XDR',
              }),
            }),
          ).annotate({
            description: 'List containing the network ID and the product type to enable XDR on',
          }),
        }).annotate({
          jsonSchemaExamples: [
            { networks: [{ networkId: 'N_1234567', productTypes: ['appliance'] }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/claim',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orders: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The numbers of the orders that should be claimed',
            }),
          ),
          serials: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The serials of the devices that should be claimed',
            }),
          ),
          licenses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.String.annotate({ description: 'The key of the license' }),
                mode: Schema.optionalKey(
                  Schema.Literals(['addDevices', 'renew']).annotate({
                    description:
                      "Co-term licensing only: either 'renew' or 'addDevices'. 'addDevices' will increase the license limit, while 'renew' will extend the amount of time until expiration. Defaults to 'addDevices'. All licenses must be claimed with the same mode, and at most one renewal can be claimed at a time. Does not apply to organizations using per-device licensing model.",
                  }),
                ),
              }),
            ).annotate({ description: 'The licenses that should be claimed' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          usedState: Schema.optionalKey(Schema.Literals(['unused', 'used'])),
          search: Schema.optionalKey(Schema.String),
          macs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          models: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          orderNumbers: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tagsFilterType: Schema.optionalKey(Schema.Literals(['withAllTags', 'withAnyTags'])),
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          eoxStatuses: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals(['endOfSale', 'endOfSupport', 'nearEndOfSupport', 'null']),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices/eox/overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/devices/swaps/bulk',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          swaps: Schema.Array(
            Schema.Struct({
              devices: Schema.Struct({
                old: Schema.String.annotate({
                  description: 'The serial of the device to be cloned.',
                }),
                new: Schema.String.annotate({
                  description:
                    "The serial of the device that the old device's settings will be cloned to.",
                }),
              }).annotate({ description: 'The devices involved in the swap.' }),
              afterAction: Schema.Literals([
                'release from organization inventory',
                'remove from network',
              ]).annotate({
                description:
                  "What action to perform on devices.old after the device cloning is complete. 'remove from network' will return the device to inventory, while 'release from organization inventory' will free up the license attached to the device.",
              }),
            }),
          ).annotate({ description: 'List of replacments to perform' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/inventory/devices/:serial',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, serial: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/orders/claim',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          claimId: Schema.String.annotate({ description: 'The unique order claim id' }),
          subscriptions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                subscriptionId: Schema.String.annotate({ description: 'Subscription ID' }),
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Subscription name' }),
                ),
                description: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Subscription description' }),
                ),
              }),
            ).annotate({ description: 'The individual subscriptions to claim' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          claimId: Schema.String.annotate({ description: 'The unique order claim id' }),
        }).annotate({ jsonSchemaExamples: [{ claimId: '12345' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/inventory/release',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Serials of the devices that should be released',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ serials: ['Q234-ABCD-5678'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          deviceSerial: Schema.optionalKey(Schema.String),
          networkId: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(
            Schema.Literals([
              'active',
              'expired',
              'expiring',
              'recentlyQueued',
              'unused',
              'unusedActive',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/assignSeats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          licenseId: Schema.String.annotate({
            description: 'The ID of the SM license to assign seats from',
          }),
          networkId: Schema.String.annotate({
            description: 'The ID of the SM network to assign the seats to',
          }),
          seatCount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The number of seats to assign to the SM network. Must be less than or equal to the total number of seats of the license',
          }),
        }).annotate({
          jsonSchemaExamples: [{ licenseId: '1234', networkId: 'N_24329156', seatCount: 20 }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/move',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destOrganizationId: Schema.String.annotate({
            description: 'The ID of the organization to move the licenses to',
          }),
          licenseIds: Schema.Array(Schema.String).annotate({
            description: 'A list of IDs of licenses to move to the new organization',
          }),
        }).annotate({
          jsonSchemaExamples: [{ destOrganizationId: '2930418', licenseIds: ['123', '456'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/moveSeats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destOrganizationId: Schema.String.annotate({
            description: 'The ID of the organization to move the SM seats to',
          }),
          licenseId: Schema.String.annotate({
            description: 'The ID of the SM license to move the seats from',
          }),
          seatCount: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The number of seats to move to the new organization. Must be less than or equal to the total number of seats of the license',
          }),
        }).annotate({
          jsonSchemaExamples: [{ destOrganizationId: '2930418', licenseId: '1234', seatCount: 20 }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licenses/renewSeats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          licenseIdToRenew: Schema.String.annotate({
            description:
              'The ID of the SM license to renew. This license must already be assigned to an SM network',
          }),
          unusedLicenseId: Schema.String.annotate({
            description:
              "The SM license to use to renew the seats on 'licenseIdToRenew'. This license must have at least as many seats available as there are seats on 'licenseIdToRenew'",
          }),
        }).annotate({ jsonSchemaExamples: [{ licenseIdToRenew: '123', unusedLicenseId: '1234' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licenses/:licenseId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, licenseId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/licenses/:licenseId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, licenseId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceSerial: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The serial number of the device to assign this license to. Set this to  null to unassign the license. If a different license is already active on the device, this parameter will control queueing/dequeuing this license.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ deviceSerial: 'Q234-ABCD-5678' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/licensing/coterm/licenses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          invalidated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          expired: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/licensing/coterm/licenses/move',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destination: Schema.Struct({
            organizationId: Schema.String.annotate({
              description: 'The organization to move the license to',
            }),
            mode: Schema.Literals(['addDevices', 'renew']).annotate({
              description: 'The claim mode of the moved license',
            }),
          }).annotate({ description: 'Destination data for the license move' }),
          licenses: Schema.Array(
            Schema.Struct({
              key: Schema.String.annotate({ description: 'The license key to move counts from' }),
              counts: Schema.Array(
                Schema.Struct({
                  model: Schema.String.annotate({
                    description: 'The license model type to move counts of',
                  }),
                  count: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'The number of counts to move',
                  }),
                }),
              ).annotate({ description: 'The counts to move from the license by model type' }),
            }),
          ).annotate({ description: 'The list of licenses to move' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/loginSecurity',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enforcePasswordExpiration: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating whether users are forced to change their password every X number of days.',
            }),
          ),
          passwordExpirationDays: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Number of days after which users will be forced to change their password.',
            }),
          ),
          enforceDifferentPasswords: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating whether users, when setting a new password, are forced to choose a new password that is different from any past passwords.',
            }),
          ),
          numDifferentPasswords: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of recent passwords that new password must be distinct from.',
            }),
          ),
          enforceStrongPasswords: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Deprecated. Values of 'false' are always ignored.",
            }),
          ),
          minimumPasswordLength: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(8),
              Schema.isLessThanOrEqualTo(16),
            ).annotate({
              description: "Minimum number of characters required in admins' passwords.",
            }),
          ),
          enforceAccountLockout: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Boolean indicating whether users' Dashboard accounts will be locked out after a specified number of consecutive failed login attempts.",
            }),
          ),
          accountLockoutAttempts: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Number of consecutive failed login attempts after which users' accounts will be locked.",
            }),
          ),
          enforceIdleTimeout: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating whether users will be logged out after being idle for the specified number of minutes.',
            }),
          ),
          idleTimeoutMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Number of minutes users can remain idle before being logged out of their accounts.',
            }),
          ),
          enforceTwoFactorAuth: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating whether users in this organization will be required to use an extra verification code when logging in to Dashboard. This code will be sent to their mobile phone via SMS, or can be generated by the authenticator application.',
            }),
          ),
          enforceLoginIpRanges: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating whether organization will restrict access to Dashboard (including the API) from certain IP addresses.',
            }),
          ),
          loginIpRanges: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'List of acceptable IP ranges. Entries can be single IP addresses, IP address ranges, and CIDR subnets.',
            }),
          ),
          enforceLockedIpSessions: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating whether Dashboard sessions are locked to the IP address from which they were established. Only applicable to organizations that support locked-IP sessions; otherwise the parameter is ignored.',
            }),
          ),
          apiAuthentication: Schema.optionalKey(
            Schema.Struct({
              ipRestrictionsForKeys: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description:
                        'Boolean indicating whether the organization will restrict API key (not Dashboard GUI) usage to a specific list of IP addresses or CIDR ranges.',
                    }),
                  ),
                  ranges: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description:
                        'List of acceptable IP ranges. Entries can be single IP addresses, IP address ranges, and CIDR subnets.',
                    }),
                  ),
                }).annotate({ description: 'Details for API-only IP restrictions.' }),
              ),
            }).annotate({
              description:
                'Details for indicating whether organization will restrict access to API (but not Dashboard) to certain IP addresses.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configTemplateId: Schema.optionalKey(Schema.String),
          isBoundToConfigTemplate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tagsFilterType: Schema.optionalKey(Schema.Literals(['withAllTags', 'withAnyTags'])),
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the new network' }),
          productTypes: Schema.Array(
            Schema.Literals([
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
          ).annotate({
            description:
              'The product type(s) of the new network. If more than one type is included, the network will be a combined network.',
          }),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of tags to be applied to the network',
            }),
          ),
          timeZone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The timezone of the network. For a list of allowed timezones, please see the 'TZ' column in the table in <a target='_blank' href='https://en.wikipedia.org/wiki/List_of_tz_database_time_zones'>this article.</a>",
            }),
          ),
          copyFromNetworkId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The ID of the network to copy configuration from. Other provided parameters will override the copied configuration, except type which must match this network's type exactly.",
            }),
          ),
          notes: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Add any notes or additional information about this network here.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the combined network' }),
          networkIds: Schema.Array(Schema.String).annotate({
            description:
              'A list of the network IDs that will be combined. If an ID of a combined network is included in this list, the other networks in the list will be grouped into that network',
          }),
          enrollmentString: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "A unique identifier which can be used for device enrollment or easy access through the Meraki SM Registration page or the Self Service Portal. Please note that changing this field may cause existing bookmarks to break. All networks that are part of this combined network will have their enrollment string appended by '-network_type'. If left empty, all exisitng enrollment strings will be deleted.",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the network group' }),
        }).annotate({ jsonSchemaExamples: [{ name: 'Main campus' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks/groups/overview/byGroup',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sortBy: Schema.optionalKey(Schema.Literal('status')),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/networks/groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, groupId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The new name of the network group' }),
        }).annotate({ jsonSchemaExamples: [{ name: 'Main campus' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/networks/groups/:groupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, groupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups/:groupId/bulkAssign',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, groupId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.Array(Schema.String).annotate({
            description: 'A list of network IDs to add to the network group',
          }),
        }).annotate({ jsonSchemaExamples: [{ networkIds: ['N_839506', 'N_17389'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/groups/:groupId/bulkUnassign',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, groupId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.Array(Schema.String).annotate({
            description: 'A list of network IDs to remove from the network group',
          }),
        }).annotate({ jsonSchemaExamples: [{ networkIds: ['N_839506', 'N_17389'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/networks/moves',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          moveIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/networks/moves',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: Schema.Struct({
            id: Schema.String.annotate({ description: 'ID of the network to move' }),
          }).annotate({ description: 'Network to be moved' }),
          organizations: Schema.Struct({
            target: Schema.Struct({
              id: Schema.String.annotate({
                description: 'ID of the organization to which the network is moving',
              }),
            }).annotate({ description: 'The organization to which the network is moving' }),
          }).annotate({ description: 'Organizations involved in the network move' }),
          simulate: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, simulates the network move and validates the operation without committing changes. The network will remain in the source organization.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .pipe(Schema.decodeTo(Schema.Literals([2, 3]))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/assignments/byClient',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          includeUndetectedClients: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          networkIds: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/applicationCategories',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/rulesets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rulesetIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/firewall/rulesets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of the firewall ruleset' }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the firewall ruleset' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { name: 'Block Social Media', description: 'Block all Social Media' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rulesetIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ruleIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/firewall/rulesets/rules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of the firewall rule' }),
          rulesetId: Schema.String.annotate({
            description: 'Firewall ruleset ID to associate the rule with',
          }),
          policy: Schema.Literals(['allow', 'deny']).annotate({
            description: 'Rule policy - allow or deny traffic',
          }),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the rule is enabled' }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Rule priority (lower numbers = higher priority)',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the firewall rule' }),
          ),
          logging: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether logging is enabled for traffic matching this rule',
                }),
              ),
            }).annotate({ description: 'Logging settings for the rule' }),
          ),
          sources: Schema.Struct({
            matchCriteria: Schema.Array(
              Schema.Literals([
                'addressRanges',
                'any',
                'applianceVlans',
                'policyObjectGroups',
                'policyObjects',
                'ports',
                'siteSpecificVlans',
              ]),
            ).annotate({ description: 'Source match criteria types' }),
            criteria: Schema.optionalKey(
              Schema.Struct({
                addressRanges: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Address ranges or addresses',
                  }),
                ),
                ports: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({ description: 'Port numbers or ranges' }),
                ),
                policyObjects: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'Policy object ID' }),
                    }),
                  ).annotate({ description: 'Policy objects' }),
                ),
                policyObjectGroups: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'Policy object group ID' }),
                    }),
                  ).annotate({ description: 'Policy object groups' }),
                ),
                applianceVlans: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      interfaceId: Schema.String.annotate({ description: 'Interface ID' }),
                    }),
                  ).annotate({ description: 'Appliance VLANs' }),
                ),
                siteSpecificVlans: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'VLAN ID (1-4094)',
                      }),
                      address: Schema.optionalKey(
                        Schema.Struct({
                          offsets: Schema.optionalKey(
                            Schema.Struct({
                              ipv4: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                }),
                              ),
                              ipv6: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                }),
                              ),
                            }).annotate({
                              description:
                                "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                            }),
                          ),
                        }).annotate({
                          description:
                            "Address offsets added to the VLAN's base network address to form the target host address",
                        }),
                      ),
                    }),
                  ).annotate({
                    description: 'Site-specific VLANs with address offset configuration.',
                  }),
                ),
              }).annotate({
                description: "Source criteria values (not present if 'any' is in matchCriteria)",
              }),
            ),
          }).annotate({
            description:
              'Source traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
          }),
          destinations: Schema.Struct({
            matchCriteria: Schema.Array(
              Schema.Literals([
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
            ).annotate({ description: 'Destination match criteria types' }),
            criteria: Schema.optionalKey(
              Schema.Struct({
                addressRanges: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Address ranges or addresses',
                  }),
                ),
                ports: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({ description: 'Port numbers or ranges' }),
                ),
                services: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      protocol: Schema.String.annotate({ description: 'Protocol (tcp, udp, etc)' }),
                      ports: Schema.Array(Schema.String).annotate({
                        description: 'Port numbers or ranges',
                      }),
                    }),
                  ).annotate({ description: 'Protocol and port services' }),
                ),
                applicationCategories: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'Category ID' }),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Category name' }),
                      ),
                      applications: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.String.annotate({ description: 'Application ID' }),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Application name' }),
                            ),
                          }),
                        ).annotate({ description: 'Applications in this category' }),
                      ),
                    }),
                  ).annotate({ description: 'Application categories' }),
                ),
                applications: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'Application ID' }),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Application name' }),
                      ),
                    }),
                  ).annotate({ description: 'Applications' }),
                ),
                policyObjects: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'Policy object ID' }),
                    }),
                  ).annotate({ description: 'Policy objects' }),
                ),
                policyObjectGroups: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'Policy object group ID' }),
                    }),
                  ).annotate({ description: 'Policy object groups' }),
                ),
                adaptivePolicyGroups: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String.annotate({ description: 'Adaptive policy group ID' }),
                    }),
                  ).annotate({ description: 'Adaptive policy groups' }),
                ),
                applianceVlans: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      interfaceId: Schema.String.annotate({ description: 'Interface ID' }),
                    }),
                  ).annotate({ description: 'Appliance VLANs' }),
                ),
                countries: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      code: Schema.Literals([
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
                      ]).annotate({ description: 'Country code (ISO 3166-1 alpha-2)' }),
                    }),
                  ).annotate({ description: 'Countries' }),
                ),
                fqdns: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Fully qualified domain names or wildcard patterns.',
                  }),
                ),
                siteSpecificVlans: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.Number.check(Schema.isInt()).annotate({
                        description: 'VLAN ID (1-4094)',
                      }),
                      address: Schema.optionalKey(
                        Schema.Struct({
                          offsets: Schema.optionalKey(
                            Schema.Struct({
                              ipv4: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description:
                                    'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                }),
                              ),
                              ipv6: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                }),
                              ),
                            }).annotate({
                              description:
                                "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                            }),
                          ),
                        }).annotate({
                          description:
                            "Address offsets added to the VLAN's base network address to form the target host address",
                        }),
                      ),
                    }),
                  ).annotate({
                    description: 'Site-specific VLANs with address offset configuration.',
                  }),
                ),
              }).annotate({
                description:
                  "Destination criteria values (not present if 'any' is in matchCriteria)",
              }),
            ),
          }).annotate({
            description:
              'Destination traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, ruleId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the firewall rule' }),
          ),
          rulesetId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Firewall ruleset ID to associate the rule with',
            }),
          ),
          policy: Schema.optionalKey(
            Schema.Literals(['allow', 'deny']).annotate({
              description: 'Rule policy - allow or deny traffic',
            }),
          ),
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the rule is enabled' }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Rule priority (lower numbers = higher priority)',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the firewall rule' }),
          ),
          logging: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether logging is enabled for traffic matching this rule',
                }),
              ),
            }).annotate({ description: 'Logging settings for the rule' }),
          ),
          sources: Schema.optionalKey(
            Schema.Struct({
              matchCriteria: Schema.Array(
                Schema.Literals([
                  'addressRanges',
                  'any',
                  'applianceVlans',
                  'policyObjectGroups',
                  'policyObjects',
                  'ports',
                  'siteSpecificVlans',
                ]),
              ).annotate({ description: 'Source match criteria types' }),
              criteria: Schema.optionalKey(
                Schema.Struct({
                  addressRanges: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'Address ranges or addresses',
                    }),
                  ),
                  ports: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({ description: 'Port numbers or ranges' }),
                  ),
                  policyObjects: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'Policy object ID' }),
                      }),
                    ).annotate({ description: 'Policy objects' }),
                  ),
                  policyObjectGroups: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'Policy object group ID' }),
                      }),
                    ).annotate({ description: 'Policy object groups' }),
                  ),
                  applianceVlans: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        interfaceId: Schema.String.annotate({ description: 'Interface ID' }),
                      }),
                    ).annotate({ description: 'Appliance VLANs' }),
                  ),
                  siteSpecificVlans: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'VLAN ID (1-4094)',
                        }),
                        address: Schema.optionalKey(
                          Schema.Struct({
                            offsets: Schema.optionalKey(
                              Schema.Struct({
                                ipv4: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                  }),
                                ),
                                ipv6: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                  }),
                                ),
                              }).annotate({
                                description:
                                  "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                              }),
                            ),
                          }).annotate({
                            description:
                              "Address offsets added to the VLAN's base network address to form the target host address",
                          }),
                        ),
                      }),
                    ).annotate({
                      description: 'Site-specific VLANs with address offset configuration.',
                    }),
                  ),
                }).annotate({
                  description: "Source criteria values (not present if 'any' is in matchCriteria)",
                }),
              ),
            }).annotate({
              description:
                'Source traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
            }),
          ),
          destinations: Schema.optionalKey(
            Schema.Struct({
              matchCriteria: Schema.Array(
                Schema.Literals([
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
              ).annotate({ description: 'Destination match criteria types' }),
              criteria: Schema.optionalKey(
                Schema.Struct({
                  addressRanges: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'Address ranges or addresses',
                    }),
                  ),
                  ports: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({ description: 'Port numbers or ranges' }),
                  ),
                  services: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        protocol: Schema.String.annotate({
                          description: 'Protocol (tcp, udp, etc)',
                        }),
                        ports: Schema.Array(Schema.String).annotate({
                          description: 'Port numbers or ranges',
                        }),
                      }),
                    ).annotate({ description: 'Protocol and port services' }),
                  ),
                  applicationCategories: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'Category ID' }),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Category name' }),
                        ),
                        applications: Schema.optionalKey(
                          Schema.Array(
                            Schema.Struct({
                              id: Schema.String.annotate({ description: 'Application ID' }),
                              name: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Application name' }),
                              ),
                            }),
                          ).annotate({ description: 'Applications in this category' }),
                        ),
                      }),
                    ).annotate({ description: 'Application categories' }),
                  ),
                  applications: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'Application ID' }),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Application name' }),
                        ),
                      }),
                    ).annotate({ description: 'Applications' }),
                  ),
                  policyObjects: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'Policy object ID' }),
                      }),
                    ).annotate({ description: 'Policy objects' }),
                  ),
                  policyObjectGroups: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'Policy object group ID' }),
                      }),
                    ).annotate({ description: 'Policy object groups' }),
                  ),
                  adaptivePolicyGroups: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.String.annotate({ description: 'Adaptive policy group ID' }),
                      }),
                    ).annotate({ description: 'Adaptive policy groups' }),
                  ),
                  applianceVlans: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        interfaceId: Schema.String.annotate({ description: 'Interface ID' }),
                      }),
                    ).annotate({ description: 'Appliance VLANs' }),
                  ),
                  countries: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        code: Schema.Literals([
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
                        ]).annotate({ description: 'Country code (ISO 3166-1 alpha-2)' }),
                      }),
                    ).annotate({ description: 'Countries' }),
                  ),
                  fqdns: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'Fully qualified domain names or wildcard patterns.',
                    }),
                  ),
                  siteSpecificVlans: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.Number.check(Schema.isInt()).annotate({
                          description: 'VLAN ID (1-4094)',
                        }),
                        address: Schema.optionalKey(
                          Schema.Struct({
                            offsets: Schema.optionalKey(
                              Schema.Struct({
                                ipv4: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      'IPv4 address offset. Added to the base network address to determine the host address within the subnet. Maximum value: 16777215 (2^24-1, covering up to /8 subnets).',
                                  }),
                                ),
                                ipv6: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      "IPv6 interface identifier offset in colon-separated hex format (e.g., '200:ff:fe01:f'). Appended to the /64 network prefix to form the complete IPv6 address.",
                                  }),
                                ),
                              }).annotate({
                                description:
                                  "IP address offsets. For IPv4, the offset is added to the base address (e.g., base 10.0.0.0/24 + offset 25 = 10.0.0.25). For IPv6, the offset forms the interface identifier suffix appended to the /64 prefix (e.g., prefix 2001:db8::/64 + offset 'ff:fe01' = 2001:db8::ff:fe01).",
                              }),
                            ),
                          }).annotate({
                            description:
                              "Address offsets added to the VLAN's base network address to form the target host address",
                          }),
                        ),
                      }),
                    ).annotate({
                      description: 'Site-specific VLANs with address offset configuration.',
                    }),
                  ),
                }).annotate({
                  description:
                    "Destination criteria values (not present if 'any' is in matchCriteria)",
                }),
              ),
            }).annotate({
              description:
                'Destination traffic criteria. Each source or destination bloc is capped separately per rule at 100 total segment values. The count is segments_values_count: the sum of all values across every segment type in that bloc. Ports use a separate cap of 100.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, ruleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/firewall/rulesets/:rulesetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, rulesetId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the firewall ruleset' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the firewall ruleset' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { name: 'Block Social Media', description: 'Block all Social Media' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/firewall/rulesets/:rulesetId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, rulesetId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          policyIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of the policy' }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the policy' }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ name: 'My policy', description: 'My policy description' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/assign',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy: Schema.Struct({
            id: Schema.String.annotate({ description: 'Policy ID' }),
          }).annotate({ description: 'Policy to assign adaptive policy groups to' }),
          adaptivePolicyGroups: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'Adaptive policy group ID' }),
            }),
          ).annotate({ description: 'Adaptive policy groups to assign' }),
        }).annotate({
          jsonSchemaExamples: [{ policy: { id: '123' }, adaptivePolicyGroups: [{ id: '1234' }] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/assignments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignmentIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          policyIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          adaptivePolicyGroupIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/adaptivePolicyGroups/remove',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy: Schema.Struct({
            id: Schema.String.annotate({ description: 'Policy ID' }),
          }).annotate({ description: 'Policy to remove adaptive policy groups from' }),
          adaptivePolicyGroups: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'Adaptive policy group ID' }),
            }),
          ).annotate({ description: 'Adaptive policy groups to remove' }),
        }).annotate({
          jsonSchemaExamples: [{ policy: { id: '123' }, adaptivePolicyGroups: [{ id: '1234' }] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assign',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy: Schema.Struct({
            id: Schema.String.annotate({ description: 'Policy ID' }),
          }).annotate({ description: 'Policy to assign VLANs to' }),
          vlans: Schema.Array(
            Schema.Struct({
              interfaceId: Schema.String.annotate({ description: 'Interface ID of the VLAN' }),
            }),
          ).annotate({ description: 'VLANs to assign' }),
        }).annotate({
          jsonSchemaExamples: [
            { policy: { id: '123' }, vlans: [{ interfaceId: 'L_123456789012345678_vlan_4' }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assignments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignmentIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          policyIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          interfaceIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/assignments/byVlan',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          vlanIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          interfaceIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/appliance/vlans/remove',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy: Schema.Struct({
            id: Schema.String.annotate({ description: 'Policy ID' }),
          }).annotate({ description: 'Policy to remove VLANs from' }),
          vlans: Schema.Array(
            Schema.Struct({
              interfaceId: Schema.String.annotate({ description: 'Interface ID of the VLAN' }),
            }),
          ).annotate({ description: 'VLANs to remove' }),
        }).annotate({
          jsonSchemaExamples: [
            { policy: { id: '123' }, vlans: [{ interfaceId: 'L_123456789012345678_vlan_4' }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rulesetIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          policyIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          assignmentIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rulesetId: Schema.String.annotate({ description: 'ID of the ruleset to assign' }),
          policyId: Schema.String.annotate({
            description: 'ID of the policy to assign the ruleset to',
          }),
          priority: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description: 'Priority of the ruleset assignment (lower numbers = higher priority)',
            }),
          staged: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Stage an assignment without applying it immediately to the policy',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ rulesetId: '456', policyId: '789', priority: 1, staged: false }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/commit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy: Schema.Struct({
            id: Schema.String.annotate({ description: 'Policy ID' }),
          }).annotate({ description: 'Policy in which all staged rulesets will be committed' }),
        }).annotate({ jsonSchemaExamples: [{ policy: { id: '123' } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/:assignmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, assignmentId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rulesetId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the ruleset to assign' }),
          ),
          policyId: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the policy to assign the ruleset to' }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Priority of the ruleset assignment (lower numbers = higher priority)',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ rulesetId: '456', policyId: '789', priority: 1 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/group/policies/firewall/rulesets/assignments/:assignmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, assignmentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/networks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policyIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          firewallTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('vpnInbound'))),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignmentIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          policyIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          firewallTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literal('vpnInbound'))),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policies/global/group/policies/networks/assignments/bulkAssign',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy: Schema.Struct({
            id: Schema.String.annotate({ description: 'Policy ID' }),
          }).annotate({ description: 'Policy to assign network enforcement targets to' }),
          targets: Schema.Array(
            Schema.Struct({
              network: Schema.Struct({
                id: Schema.String.annotate({ description: 'Network ID' }),
              }).annotate({ description: 'Network to assign to the policy' }),
              firewall: Schema.Struct({
                type: Schema.Literal('vpnInbound').annotate({
                  description:
                    "The type of network enforcement target that will determine where a policy's rules will be applied",
                }),
              }).annotate({
                description: 'Firewall configurations for the network enforcement target',
              }),
            }),
          ).annotate({
            description:
              'Network enforcement targets to assign to the specified policy. Maximum 1000 per request.',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy: Schema.Struct({
            id: Schema.String.annotate({ description: 'Policy ID' }),
          }).annotate({ description: 'Policy to remove network enforcement targets from' }),
          targets: Schema.Array(
            Schema.Struct({
              network: Schema.Struct({
                id: Schema.String.annotate({ description: 'Network ID' }),
              }).annotate({ description: 'Network to remove from the policy' }),
              firewall: Schema.Struct({
                type: Schema.Literal('vpnInbound').annotate({
                  description:
                    "The type of network enforcement target that determines where a policy's rules will be applied",
                }),
              }).annotate({ description: 'Firewall to remove from the policy' }),
            }),
          ).annotate({
            description:
              'Network enforcement targets to remove for the specified policy. Maximum 1000 per request.',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, policyId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the policy' })),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the policy' }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ name: 'My policy', description: 'My policy description' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policies/global/group/policies/:policyId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, policyId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policyObjects',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'Name of a policy object, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
          }),
          category: Schema.String.annotate({
            description: 'Category of a policy object (one of: adaptivePolicy, network)',
          }),
          type: Schema.Literals(['adaptivePolicyIpv4Cidr', 'cidr', 'fqdn']).annotate({
            description:
              'Type of a policy object (one of: adaptivePolicyIpv4Cidr, cidr, fqdn). DEPRECATED: `ipAndMask` is deprecated and will be removed in a future release. Use `cidr` instead.',
          }),
          cidr: Schema.optionalKey(
            Schema.String.annotate({
              description: 'CIDR Value of a policy object (e.g. 10.11.12.1/24")',
            }),
          ),
          fqdn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Fully qualified domain name of policy object (e.g. "example.com")',
            }),
          ),
          mask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Mask of a policy object (e.g. "255.255.0.0"). Used only with deprecated `type=ipAndMask`.',
            }),
          ),
          ip: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP Address of a policy object (e.g. "1.2.3.4"). Used only with deprecated `type=ipAndMask`.',
            }),
          ),
          groupIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The IDs of policy object groups the policy object belongs to',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/policyObjects/groups',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description:
              'A name for the group of network addresses, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
          }),
          category: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Category of a policy object group (one of: NetworkObjectGroup, GeoLocationGroup, PortObjectGroup, ApplicationGroup)',
            }),
          ),
          objectIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "A list of Policy Object ID's that this NetworkObjectGroup should be associated to (note: these ID's will replace the existing associated Policy Objects)",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, policyObjectGroupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, policyObjectGroupId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A name for the group of network addresses, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
            }),
          ),
          objectIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "A list of Policy Object ID's that this NetworkObjectGroup should be associated to (note: these ID's will replace the existing associated Policy Objects)",
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ name: 'Web Servers - Datacenter 10', objectIds: ['100'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/policyObjects/groups/:policyObjectGroupId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, policyObjectGroupId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/policyObjects/:policyObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, policyObjectId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/policyObjects/:policyObjectId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, policyObjectId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of a policy object, unique within the organization (alphanumeric, space, dash, or underscore characters only)',
            }),
          ),
          cidr: Schema.optionalKey(
            Schema.String.annotate({
              description: 'CIDR Value of a policy object (e.g. 10.11.12.1/24")',
            }),
          ),
          fqdn: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Fully qualified domain name of policy object (e.g. "example.com")',
            }),
          ),
          mask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Mask of a policy object (e.g. "255.255.0.0"). Used only with deprecated `type=ipAndMask`.',
            }),
          ),
          ip: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IP Address of a policy object (e.g. "1.2.3.4"). Used only with deprecated `type=ipAndMask`.',
            }),
          ),
          groupIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The IDs of policy object groups the policy object belongs to',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, policyObjectId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/saml',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/saml',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Boolean for updating SAML SSO enabled settings.',
            }),
          ),
          spInitiated: Schema.optionalKey(
            Schema.Struct({
              subdomain: Schema.optionalKey(
                Schema.String.annotate({ description: "Organization's unique SSO identifier" }),
              ),
              idpId: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SAML IdP ID for SP-Initiated SSO Authentication',
                }),
              ),
            }).annotate({ description: 'SP-Initiated SSO settings' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/saml/idps',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          x509certSha1Fingerprint: Schema.String.annotate({
            description:
              'Fingerprint (SHA1) of the SAML certificate provided by your Identity Provider (IdP). This will be used for encryption / validation.',
          }),
          ssoLoginUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Dashboard will redirect users to this URL to log in again when their sessions expire.',
            }),
          ),
          sloLogoutUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Dashboard will redirect users to this URL when they sign out.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, idpId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/saml/idps/:idpId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, idpId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          x509certSha1Fingerprint: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Fingerprint (SHA1) of the SAML certificate provided by your Identity Provider (IdP). This will be used for encryption / validation.',
            }),
          ),
          ssoLoginUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Dashboard will redirect users to this URL to log in again when their sessions expire.',
            }),
          ),
          sloLogoutUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Dashboard will redirect users to this URL when they sign out.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, idpId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/samlRoles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/samlRoles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.String.annotate({ description: 'The role of the SAML administrator' }),
          orgAccess: Schema.String.annotate({
            description:
              "The privilege of the SAML administrator on the organization. Can be one of 'none', 'read-only', 'full' or 'enterprise' or a custom role in the format custom-role:ID:NAME.",
          }),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                tag: Schema.String.annotate({ description: 'The name of the tag' }),
                access: Schema.String.annotate({
                  description:
                    "The privilege of the SAML administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only' or a custom role in the format custom-role:ID.",
                }),
              }),
            ).annotate({
              description: 'The list of tags that the SAML administrator has privileges on',
            }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String.annotate({ description: 'The network ID' }),
                access: Schema.String.annotate({
                  description:
                    "The privilege of the SAML administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'ssid-admin', 'port-tags', 'switchport' or 'switch-port-manager' or a custom role in the format custom-role:ID.",
                }),
              }),
            ).annotate({
              description: 'The list of networks that the SAML administrator has privileges on',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, samlRoleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/samlRoles/:samlRoleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, samlRoleId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role: Schema.optionalKey(
            Schema.String.annotate({ description: 'The role of the SAML administrator' }),
          ),
          orgAccess: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The privilege of the SAML administrator on the organization. Can be one of 'none', 'read-only', 'full' or 'enterprise' or a custom role in the format custom-role:ID:NAME.",
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                tag: Schema.String.annotate({ description: 'The name of the tag' }),
                access: Schema.String.annotate({
                  description:
                    "The privilege of the SAML administrator on the tag. Can be one of 'full', 'read-only', 'guest-ambassador' or 'monitor-only' or a custom role in the format custom-role:ID.",
                }),
              }),
            ).annotate({
              description: 'The list of tags that the SAML administrator has privileges on',
            }),
          ),
          networks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.String.annotate({ description: 'The network ID' }),
                access: Schema.String.annotate({
                  description:
                    "The privilege of the SAML administrator on the network. Can be one of 'full', 'read-only', 'guest-ambassador', 'monitor-only', 'ssid-admin', 'port-tags', 'switchport' or 'switch-port-manager' or a custom role in the format custom-role:ID.",
                }),
              }),
            ).annotate({
              description: 'The list of networks that the SAML administrator has privileges on',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, samlRoleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/connectors',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/connectors/batchDelete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                connectorId: Schema.String.annotate({ description: 'Connector ID to delete' }),
              }),
            ).annotate({ description: 'List of connectors to delete (maximum 20 items)' }),
          ),
        }).annotate({ jsonSchemaExamples: [{ items: [{ connectorId: '123' }] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/integrations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.Struct({
            key: Schema.String.annotate({
              description: 'The API key generated for the Secure Access org',
            }),
            secret: Schema.String.annotate({
              description: 'The API secret generated for the Secure Access org',
            }),
          }).annotate({ description: 'API credentials' }),
        }).annotate({ jsonSchemaExamples: [{ api: { key: 'myApiKey', secret: 'myApiSecret' } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/integrations/:integrationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/sase/integrations/:integrationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, integrationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/networks/eligible',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/regions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals([
              'bad NAT',
              'bad tunnel',
              'dormant',
              'good',
              'many bad tunnels',
              'no registry',
              'offline',
            ]),
          ),
          siteId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/sites/attach',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              network: Schema.Struct({
                id: Schema.String.annotate({ description: 'Network ID of the site to attach' }),
              }).annotate({ description: 'Meraki SD-WAN Network to be attached.' }),
              region: Schema.Struct({
                slug: Schema.String.annotate({
                  description: 'Unique identifying slug for the region to attach the site in.',
                }),
              }).annotate({ description: 'Region metadata for the site.' }),
            }),
          ).annotate({
            description: 'List of Meraki SD-WAN sites with the associated regions to be attached.',
          }),
        }).annotate({
          jsonSchemaExamples: [
            { items: [{ network: { id: 'N_1234567890' }, region: { slug: 'us-west-1' } }] },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites/connectivity/history/bySite',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          timespan: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sase/sites/connectivity/overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sase/sites/detach',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                siteId: Schema.String.annotate({ description: 'Site IDs of the sites to detach' }),
              }),
            ).annotate({ description: 'List of Secure Access sites to be detached.' }),
          ),
        }).annotate({ jsonSchemaExamples: [{ items: [{ siteId: '1234567890' }] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sase/sites/:siteId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, siteId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Site ID of the site to update' }),
          ),
          routing: Schema.optionalKey(
            Schema.Struct({
              defaultRoute: Schema.Struct({
                enabled: Schema.Boolean.annotate({
                  description: 'Whether the site has default route enabled',
                }),
              }).annotate({ description: 'Default route configuration for the site' }),
            }).annotate({ description: 'Routing configuration for the site' }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ siteId: '1234', routing: { defaultRoute: { enabled: true } } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/gateways/connections/latest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensorSerials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/readings/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(604800),
              ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          metrics: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sensor/readings/latest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          metrics: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/admins/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sm/admins/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the Limited Access Role' }),
          scope: Schema.optionalKey(
            Schema.Literals(['all_tags', 'some', 'without_all_tags', 'without_some']).annotate({
              description: 'The scope of the Limited Access Role',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The tags of the Limited Access Role',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ name: 'sample name', scope: 'all_tags', tags: ['tag'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the Limited Access Role' }),
          ),
          scope: Schema.optionalKey(
            Schema.Literals(['all_tags', 'some', 'without_all_tags', 'without_some']).annotate({
              description: 'The scope of the Limited Access Role',
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The tags of the Limited Access Role',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ name: 'sample name', scope: 'all_tags', tags: ['tag'] }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/sm/admins/roles/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/apnsCert',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/sm/sentry/policies/assignments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              networkId: Schema.String.annotate({ description: 'The Id of the Network' }),
              policies: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    policyId: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The Sentry Policy Id, if updating an existing Sentry Policy',
                      }),
                    ),
                    smNetworkId: Schema.String.annotate({
                      description: 'The Id of the Systems Manager Network',
                    }),
                    scope: Schema.Literals([
                      'all',
                      'none',
                      'withAll',
                      'withAny',
                      'withoutAll',
                      'withoutAny',
                    ]).annotate({ description: 'The scope of the Sentry Policy' }),
                    tags: Schema.Array(Schema.String).annotate({
                      description: 'The tags for the Sentry Policy',
                    }),
                    groupPolicyId: Schema.String.annotate({ description: 'The Group Policy Id' }),
                  }),
                ).annotate({ description: 'Array of Sentry Group Policies for the Network' }),
              ),
            }),
          ).annotate({
            description: 'Sentry Group Policies for the Organization keyed by Network Id',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/vppAccounts',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/sm/vppAccounts/:vppAccountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, vppAccountId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/snmp',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/snmp',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          v2cEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating whether SNMP version 2c is enabled for the organization.',
            }),
          ),
          v3Enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Boolean indicating whether SNMP version 3 is enabled for the organization.',
            }),
          ),
          v3AuthMode: Schema.optionalKey(
            Schema.Literals(['MD5', 'SHA', 'SHA256', 'SHA384', 'SHA512']).annotate({
              description:
                "The SNMP version 3 authentication mode. Can be one of 'SHA', 'MD5', 'SHA256', 'SHA384', or 'SHA512'. MD5 is not supported in the Cisco Meraki US Government Region.",
            }),
          ),
          v3AuthPass: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The SNMP version 3 authentication password. Must be at least 8 characters if specified.',
            }),
          ),
          v3PrivMode: Schema.optionalKey(
            Schema.Literals(['AES128', 'DES']).annotate({
              description: "The SNMP version 3 privacy mode. Can be either 'DES' or 'AES128'.",
            }),
          ),
          v3PrivPass: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The SNMP version 3 privacy password. Must be at least 8 characters if specified.',
            }),
          ),
          peerIps: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The list of IPv4 addresses that are allowed to access the SNMP server.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/spaces/integration/remove',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/splash/assets/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/splash/assets/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/splash/themes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/splash/themes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String.annotate({ description: 'theme name' })),
          baseTheme: Schema.optionalKey(Schema.String.annotate({ description: 'base theme id ' })),
        }).annotate({ jsonSchemaExamples: [{}] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/splash/themes/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/splash/themes/:themeIdentifier/assets',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, themeIdentifier: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'File name. Will overwrite files with same name.',
            }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({ description: 'a file containing the asset content' }),
          ),
        }).annotate({ jsonSchemaExamples: [{}] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/dailyConsumerMetrics/networks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2764800),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/deviceCategories',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/deviceCategories/aggregated',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2764800),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2764800),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/networks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2764800),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/sustainability/summaryConsumerMetrics/networks/aggregated',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2764800),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/switch/power/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(16070400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/appliances/byUtilization',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkTag: Schema.optionalKey(Schema.String),
          deviceTag: Schema.optionalKey(Schema.String),
          quantity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ssidName: Schema.optionalKey(Schema.String),
          usageUplink: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(1500),
                Schema.isLessThanOrEqualTo(16070400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/applications/byUsage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkTag: Schema.optionalKey(Schema.String),
          device: Schema.optionalKey(Schema.String),
          networkId: Schema.optionalKey(Schema.String),
          quantity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ssidName: Schema.optionalKey(Schema.String),
          usageUplink: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(1500),
                Schema.isLessThanOrEqualTo(16070400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/applications/categories/byUsage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkTag: Schema.optionalKey(Schema.String),
          deviceTag: Schema.optionalKey(Schema.String),
          networkId: Schema.optionalKey(Schema.String),
          quantity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ssidName: Schema.optionalKey(Schema.String),
          usageUplink: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(1500),
                Schema.isLessThanOrEqualTo(16070400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/clients/byUsage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkTag: Schema.optionalKey(Schema.String),
          deviceTag: Schema.optionalKey(Schema.String),
          quantity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ssidName: Schema.optionalKey(Schema.String),
          usageUplink: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(28800),
                Schema.isLessThanOrEqualTo(16070400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/clients/manufacturers/byUsage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkTag: Schema.optionalKey(Schema.String),
          deviceTag: Schema.optionalKey(Schema.String),
          quantity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ssidName: Schema.optionalKey(Schema.String),
          usageUplink: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(16070400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/devices/byUsage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkTag: Schema.optionalKey(Schema.String),
          deviceTag: Schema.optionalKey(Schema.String),
          quantity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ssidName: Schema.optionalKey(Schema.String),
          usageUplink: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(28800),
                Schema.isLessThanOrEqualTo(16070400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/devices/models/byUsage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkTag: Schema.optionalKey(Schema.String),
          deviceTag: Schema.optionalKey(Schema.String),
          quantity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ssidName: Schema.optionalKey(Schema.String),
          usageUplink: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(28800),
                Schema.isLessThanOrEqualTo(16070400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/networks/byStatus',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkTag: Schema.optionalKey(Schema.String),
          deviceTag: Schema.optionalKey(Schema.String),
          quantity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ssidName: Schema.optionalKey(Schema.String),
          usageUplink: Schema.optionalKey(Schema.String),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/ssids/byUsage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkTag: Schema.optionalKey(Schema.String),
          deviceTag: Schema.optionalKey(Schema.String),
          quantity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ssidName: Schema.optionalKey(Schema.String),
          usageUplink: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(28800),
                Schema.isLessThanOrEqualTo(16070400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/summary/top/switches/byEnergyUsage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkTag: Schema.optionalKey(Schema.String),
          deviceTag: Schema.optionalKey(Schema.String),
          quantity: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          ssidName: Schema.optionalKey(Schema.String),
          usageUplink: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(1500),
                Schema.isLessThanOrEqualTo(16070400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/switch/devices/clone',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceSerial: Schema.String.annotate({
            description:
              'Serial number of the source switch (must be on a network not bound to a template)',
          }),
          targetSerials: Schema.Array(Schema.String).annotate({
            description:
              'Array of serial numbers of one or more target switches (must be on a network not bound to a template)',
          }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          configurationUpdatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          mac: Schema.optionalKey(Schema.String),
          macs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          portProfileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serial: Schema.optionalKey(Schema.String),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/clients/overview/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          configurationUpdatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          mac: Schema.optionalKey(Schema.String),
          macs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          portProfileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serial: Schema.optionalKey(Schema.String),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/overview',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(43200),
                Schema.isLessThanOrEqualTo(16070400),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/statuses/bySwitch',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          configurationUpdatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          mac: Schema.optionalKey(Schema.String),
          macs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          portProfileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serial: Schema.optionalKey(Schema.String),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/topology/discovery/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          configurationUpdatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          mac: Schema.optionalKey(Schema.String),
          macs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          portProfileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serial: Schema.optionalKey(Schema.String),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/switch/ports/usage/history/byDevice/byInterval',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          configurationUpdatedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          mac: Schema.optionalKey(Schema.String),
          macs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          portProfileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serial: Schema.optionalKey(Schema.String),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/uplinks/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          iccids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/alertTypes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productType: Schema.optionalKey(
            Schema.Literals([
              'appliance',
              'camera',
              'cellularGateway',
              'platform',
              'sensor',
              'sm',
              'switch',
              'wireless',
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/callbacks/statuses/:callbackId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, callbackId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/webhooks/logs',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2592000),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/airMarshal/rules',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/airMarshal/settings/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/connections/impacted/byNetwork/bySsid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkGroupIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(300),
                Schema.isLessThanOrEqualTo(604800),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/overview/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          campusGatewayClusterIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(3600),
                Schema.isLessThanOrEqualTo(604800),
              ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkGroupIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          gatewayNetworkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          usageUnits: Schema.optionalKey(Schema.Literals(['GB', 'KB', 'MB', 'TB'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/byNetwork/bySsid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(3600),
                Schema.isLessThanOrEqualTo(604800),
              ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkGroupIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ssidIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ssidNames: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          gatewayNetworkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          usageUnits: Schema.optionalKey(Schema.Literals(['GB', 'KB', 'MB', 'TB'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/clients/usage/bySsid',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(3600),
                Schema.isLessThanOrEqualTo(604800),
              ),
          ),
          ssidNames: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkGroupIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          gatewayNetworkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          usageUnits: Schema.optionalKey(Schema.Literals(['GB', 'KB', 'MB', 'TB'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(7776000),
              ),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(7776000),
              ),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/history/byDevice/byInterval',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/channelUtilization/history/byNetwork/byInterval',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/ethernet/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byClient',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ssids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          bands: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          macs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(300),
                Schema.isLessThanOrEqualTo(7776000),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ssids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          bands: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(300),
                Schema.isLessThanOrEqualTo(7776000),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/packetLoss/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ssids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          bands: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isGreaterThanOrEqualTo(300),
                Schema.isLessThanOrEqualTo(7776000),
              ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/power/mode/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(86400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(
            Schema.Literals(['afterAction', 'createdAt', 'deploymentId', 'name', 'status']),
          ),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          deploymentType: Schema.optionalKey(Schema.Literals(['deploy', 'replace'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/devices/provisioning/deployments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              deploymentId: Schema.optionalKey(
                Schema.String.annotate({ description: 'zero touch deployment request identifier' }),
              ),
              devices: Schema.Struct({
                old: Schema.optionalKey(
                  Schema.Struct({
                    serial: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Serial number of the old device' }),
                    ),
                    afterAction: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Action to be taken on the old device',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the old device' }),
                    ),
                    model: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Model of the old device' }),
                    ),
                    mac: Schema.optionalKey(
                      Schema.String.annotate({ description: 'MAC address of the old device' }),
                    ),
                    tags: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Tag(s) of the old device',
                      }),
                    ),
                    rfProfile: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({ description: 'ID of the RF profile' }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Name of the RF profile' }),
                        ),
                      }).annotate({ description: 'RF profile of the old device' }),
                    ),
                  }).annotate({ description: 'Old device' }),
                ),
                new: Schema.Struct({
                  serial: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Serial number of the new device' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Name of the new device or serial number if not named',
                    }),
                  ),
                  model: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Model of the new device' }),
                  ),
                  mac: Schema.optionalKey(
                    Schema.String.annotate({ description: 'MAC address of the new device' }),
                  ),
                  tags: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'Tag(s) of the new device',
                    }),
                  ),
                  rfProfile: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'ID of RfProfile for new device' }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Name of RfProfile for new device' }),
                      ),
                    }).annotate({ description: 'RF profile of the new device' }),
                  ),
                }).annotate({ description: 'New device' }),
              }).annotate({ description: 'An array composed of old and new devices' }),
              status: Schema.String.annotate({
                description:
                  'Status of the zero touch deployment request. enum = [ready, in progress, completed, failed]',
              }),
              type: Schema.String.annotate({
                description: 'Type of the zero touch deployment request. enum = [deploy, replace]',
              }),
              network: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'ID of the network the device is being added to',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Name of the network the device is being added to',
                    }),
                  ),
                }).annotate({ description: 'Network information' }),
              ),
              createdAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'Timestamp of when the zero touch deployment request was created',
                }),
              ),
              requestedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'Timestamp of when the zero touch deployment request was created',
                }),
              ),
              lastUpdatedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Timestamp of when the zero touch deployment request was last updated',
                }),
              ),
              completedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'Timestamp of when the zero touch deployment request was completed',
                }),
              ),
              errors: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Array of error message(s) if any',
                }),
              ),
            }),
          ).annotate({ description: 'List of zero touch deployments to create' }),
          meta: Schema.optionalKey(
            Schema.Struct({
              counts: Schema.optionalKey(
                Schema.Struct({
                  items: Schema.optionalKey(
                    Schema.Struct({
                      total: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The total number of items in the dataset',
                        }),
                      ),
                      remaining: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The number of items in the dataset that are available on subsequent pages',
                        }),
                      ),
                    }).annotate({ description: 'Counts relating to the paginated items' }),
                  ),
                }).annotate({ description: 'Counts relating to the paginated dataset' }),
              ),
            }).annotate({ description: 'Metadata relevant to the paginated dataset' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          items: Schema.Array(
            Schema.Struct({
              deploymentId: Schema.optionalKey(
                Schema.String.annotate({ description: 'zero touch deployment request identifier' }),
              ),
              devices: Schema.Struct({
                old: Schema.optionalKey(
                  Schema.Struct({
                    serial: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Serial number of the old device' }),
                    ),
                    afterAction: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Action to be taken on the old device',
                      }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Name of the old device' }),
                    ),
                    model: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Model of the old device' }),
                    ),
                    mac: Schema.optionalKey(
                      Schema.String.annotate({ description: 'MAC address of the old device' }),
                    ),
                    tags: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: 'Tag(s) of the old device',
                      }),
                    ),
                    rfProfile: Schema.optionalKey(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({ description: 'ID of the RF profile' }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.annotate({ description: 'Name of the RF profile' }),
                        ),
                      }).annotate({ description: 'RF profile of the old device' }),
                    ),
                  }).annotate({ description: 'Old device' }),
                ),
                new: Schema.Struct({
                  serial: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Serial number of the new device' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Name of the new device or serial number if not named',
                    }),
                  ),
                  model: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Model of the new device' }),
                  ),
                  mac: Schema.optionalKey(
                    Schema.String.annotate({ description: 'MAC address of the new device' }),
                  ),
                  tags: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'Tag(s) of the new device',
                    }),
                  ),
                  rfProfile: Schema.optionalKey(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'ID of RfProfile for new device' }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Name of RfProfile for new device' }),
                      ),
                    }).annotate({ description: 'RF profile of the new device' }),
                  ),
                }).annotate({ description: 'New device' }),
              }).annotate({ description: 'An array composed of old and new devices' }),
              status: Schema.String.annotate({
                description:
                  'Status of the zero touch deployment request. enum = [ready, in progress, completed, failed]',
              }),
              type: Schema.String.annotate({
                description: 'Type of the zero touch deployment request. enum = [deploy, replace]',
              }),
              network: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'ID of the network the device is being added to',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Name of the network the device is being added to',
                    }),
                  ),
                }).annotate({ description: 'Network information' }),
              ),
              createdAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'Timestamp of when the zero touch deployment request was created',
                }),
              ),
              requestedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'Timestamp of when the zero touch deployment request was created',
                }),
              ),
              lastUpdatedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'Timestamp of when the zero touch deployment request was last updated',
                }),
              ),
              completedAt: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'Timestamp of when the zero touch deployment request was completed',
                }),
              ),
              errors: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Array of error message(s) if any',
                }),
              ),
            }),
          ).annotate({ description: 'List of zero touch deployments to create' }),
          meta: Schema.optionalKey(
            Schema.Struct({
              counts: Schema.optionalKey(
                Schema.Struct({
                  items: Schema.optionalKey(
                    Schema.Struct({
                      total: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'The total number of items in the dataset',
                        }),
                      ),
                      remaining: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The number of items in the dataset that are available on subsequent pages',
                        }),
                      ),
                    }).annotate({ description: 'Counts relating to the paginated items' }),
                  ),
                }).annotate({ description: 'Counts relating to the paginated dataset' }),
              ),
            }).annotate({ description: 'Metadata relevant to the paginated dataset' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, deploymentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateAuthorityIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The "status" to update the Certificate Authority to. Only valid option is "trusted".',
            }),
          ),
          certificateAuthorityId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the Certificate Authority to update.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ status: 'trusted', certificateAuthorityId: '1234' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities/crls',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateAuthorityIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/radsec/certificates/authorities/crls/deltas',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateAuthorityIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/system/cpu/load/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(86400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/devices/wirelessControllers/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          controllerSerials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/location/scanning/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/location/scanning/receivers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/location/scanning/receivers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: Schema.Struct({
            id: Schema.String.annotate({ description: 'Network ID' }),
          }).annotate({ description: 'Add scanning API receiver for network' }),
          url: Schema.String.annotate({ description: 'Receiver Url' }),
          version: Schema.String.annotate({ description: 'Scanning API Version' }),
          radio: Schema.Struct({
            type: Schema.String.annotate({ description: 'Radio Type whether WiFi or Bluetooth' }),
          }).annotate({ description: 'Add scanning API Radio' }),
          sharedSecret: Schema.String.annotate({ description: 'Secret Value for Receiver' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, receiverId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(Schema.String.annotate({ description: 'Receiver Url' })),
          version: Schema.optionalKey(
            Schema.String.annotate({ description: 'Scanning API Version' }),
          ),
          radio: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.String.annotate({ description: 'Radio Type whether WiFi or Bluetooth' }),
              ),
            }).annotate({ description: 'Add scanning API Radio' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { url: 'https://www.myreceiver.com', version: '3', radio: { type: 'Wi-Fi' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/location/scanning/receivers/:receiverId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, receiverId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/mqtt/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/mqtt/settings',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          network: Schema.Struct({
            id: Schema.String.annotate({ description: 'Network ID' }),
          }).annotate({ description: 'Add MQTT Settings for network' }),
          mqtt: Schema.Struct({
            enabled: Schema.Boolean.annotate({ description: 'MQTT Enabled' }),
            topic: Schema.optionalKey(Schema.String.annotate({ description: 'MQTT Topic' })),
            messageFields: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'Select fields to populate in MQTT messages. Valid types are: RSSI, AP MAC address, Client MAC address, Timestamp, Radio, Network ID, Beacon type, Raw payload, Client UUID, Client major value, Client minor value, Signal power, Band, Slot ID',
              }),
            ),
            publishing: Schema.optionalKey(
              Schema.Struct({
                frequency: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'MQTT Publishing Frequency in seconds. Will be between 1 and 2147483647. Default is 1 second',
                  }),
                ),
                qos: Schema.optionalKey(
                  Schema.Literals([0, 1, 2]).annotate({
                    description: 'MQTT Publishing QoS. Valid types are: 0, 1, 2',
                  }),
                ),
              }).annotate({ description: 'MQTT Publishing Settings' }),
            ),
            broker: Schema.optionalKey(
              Schema.Struct({
                name: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Broker Config Name' }),
                ),
              }).annotate({ description: 'MQTT Broker Settings for network' }),
            ),
          }).annotate({ description: 'MQTT Settings for network' }),
          ble: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'BLE Enabled' })),
              type: Schema.optionalKey(
                Schema.Literals(['all', 'eddystone', 'ibeacon', 'unknown']).annotate({
                  description:
                    'BLE type of clients to publish telemetry. Valid types are: all, ibeacon, eddystone, unknown',
                }),
              ),
              flush: Schema.optionalKey(
                Schema.Struct({
                  frequency: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'BLE Flush frequency in seconds. Will be between 1 and 2147483647. Default is 60 seconds',
                    }),
                  ),
                }).annotate({ description: 'BLE Flush frequency' }),
              ),
              allowLists: Schema.optionalKey(
                Schema.Struct({
                  uuids: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({ description: 'Allowed UUID List' }),
                  ),
                  macs: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({ description: 'Allowed MAC List' }),
                  ),
                }).annotate({ description: 'Allowed List for MAC and UUID' }),
              ),
              hysteresis: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'BLE Hysteresis Enabled' }),
                  ),
                  threshold: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'BLE Threshold. Will be between 1 and 2147483647. Default is 1 second',
                    }),
                  ),
                }).annotate({ description: 'BLE Hysteresis Settings for network' }),
              ),
            }).annotate({ description: 'MQTT BLE Settings for network' }),
          ),
          wifi: Schema.optionalKey(
            Schema.Struct({
              enabled: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Wi-Fi Enabled' }),
              ),
              type: Schema.optionalKey(
                Schema.Literals(['associated', 'visible']).annotate({
                  description: 'Wi-Fi client type. Valid types are: visible, associated',
                }),
              ),
              flush: Schema.optionalKey(
                Schema.Struct({
                  frequency: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Wi-Fi Flush frequency in seconds. Will be between 1 and 2147483647. Default is 60 seconds',
                    }),
                  ),
                }).annotate({ description: 'BLE Flush frequency' }),
              ),
              allowLists: Schema.optionalKey(
                Schema.Struct({
                  macs: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({ description: 'Allowed MAC List' }),
                  ),
                }).annotate({ description: 'Allowed List for MAC and UUID' }),
              ),
              hysteresis: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Wi-Fi Hysteresis Enabled ' }),
                  ),
                  threshold: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'Wi-Fi Threshold. Will be between 1 and 2147483647. Default is 1 second',
                    }),
                  ),
                }).annotate({ description: 'Wi-Fi Hysteresis Settings for network' }),
              ),
            }).annotate({ description: 'MQTT Wi-Fi Settings for network' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.Array(Schema.String).annotate({
            description: 'A list of network ids (limit: 15).',
          }),
        }).annotate({ jsonSchemaExamples: [{ networkIds: ['N_678910', 'L_12345'] }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/radio/overrides/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/radio/rrm/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sortOrder: Schema.optionalKey(Schema.Literals(['ascending', 'descending'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/rfProfiles/assignments/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          productTypes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          mac: Schema.optionalKey(Schema.String),
          serial: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          macs: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          models: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ssids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Literals([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
                      ),
                    ),
                ),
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of mac address' }),
          ),
          client: Schema.Struct({
            mac: Schema.String.annotate({ description: 'L2 Isolation mac address' }),
          }).annotate({ description: 'The client of allowlist' }),
          ssid: Schema.Struct({
            number: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of SSID',
            }),
          }).annotate({ description: 'The SSID that allowlist belongs to' }),
          network: Schema.Struct({
            id: Schema.String.annotate({ description: 'The ID of network' }),
          }).annotate({ description: 'The Network that allowlist belongs to' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, entryId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of mac address' }),
          ),
          client: Schema.optionalKey(
            Schema.Struct({
              mac: Schema.optionalKey(
                Schema.String.annotate({ description: 'L2 Isolation mac address' }),
              ),
            }).annotate({ description: 'The client of allowlist' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { description: 'Example mac address', client: { mac: 'A1:B2:C3:D4:E5:F6' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/firewall/isolation/allowlist/entries/:entryId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, entryId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/openRoaming/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          includeDisabledSsids: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/owe/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.Literal('name')),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          profileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/profiles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'Name of the SSID profile' }),
          precedence: Schema.optionalKey(
            Schema.Struct({
              radius: Schema.optionalKey(
                Schema.Literals(['network', 'profile']).annotate({
                  description:
                    "Source of RADIUS configuration - 'profile' means profile-level config takes precedence, 'network' means SSID-level config takes precedence",
                }),
              ),
            }).annotate({ description: 'Precedence configuration for the SSID profile' }),
          ),
          ssid: Schema.Struct({
            name: Schema.String.annotate({ description: 'SSID name' }),
            advertisement: Schema.optionalKey(
              Schema.Struct({
                enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({ description: 'Whether the SSID is advertised' }),
                ),
              }).annotate({ description: 'SSID advertisement settings' }),
            ),
            security: Schema.optionalKey(
              Schema.Struct({
                mode: Schema.optionalKey(
                  Schema.Literals([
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
                  ]).annotate({ description: 'Security mode of the SSID' }),
                ),
                protocol: Schema.optionalKey(
                  Schema.Literals([
                    'WPA1 and WPA2',
                    'WPA2 only',
                    'WPA3 192-bit Security',
                    'WPA3 Transition Mode',
                    'WPA3 only',
                  ]).annotate({ description: 'Security protocol used by the SSID' }),
                ),
                encryption: Schema.optionalKey(
                  Schema.Struct({
                    ciphers: Schema.optionalKey(
                      Schema.Array(Schema.Literals(['CCMP 128', 'GCMP 256'])).annotate({
                        description:
                          'Encryption ciphers used by the SSID (applicable for WPA3 only)',
                      }),
                    ),
                    akms: Schema.optionalKey(
                      Schema.Array(Schema.Literals(['SAE', 'SAE-EXT'])).annotate({
                        description:
                          'Authentication key management systems used by the SSID (applicable for WPA3 only)',
                      }),
                    ),
                    passphrase: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Passphrase for the SSID' }),
                    ),
                    dot11w: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Whether 802.11w is enabled' }),
                        ),
                        required: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Whether 802.11w is required' }),
                        ),
                      }).annotate({ description: '802.11w settings' }),
                    ),
                    dot11r: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Whether 802.11r is enabled' }),
                        ),
                        adaptive: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Whether 802.11r is adaptive' }),
                        ),
                      }).annotate({ description: '802.11r settings' }),
                    ),
                  }).annotate({ description: 'Encryption settings for the SSID' }),
                ),
                identityPassphrase: Schema.optionalKey(
                  Schema.Struct({
                    personalNetwork: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Whether personal network is enabled',
                          }),
                        ),
                      }).annotate({ description: 'Personal network settings' }),
                    ),
                  }).annotate({ description: 'Identity passphrase settings' }),
                ),
              }).annotate({ description: 'Security settings for the SSID' }),
            ),
            radius: Schema.optionalKey(
              Schema.Struct({
                servers: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({ description: 'RADIUS server ID' }),
                      ),
                    }),
                  ).annotate({ description: 'Organization RADIUS servers, ordered by priority' }),
                ),
                accounting: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether RADIUS accounting is enabled',
                      }),
                    ),
                    updateInterval: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Update interval for RADIUS accounting',
                      }),
                    ),
                  }).annotate({ description: 'RADIUS accounting settings' }),
                ),
                policies: Schema.optionalKey(
                  Schema.Struct({
                    failover: Schema.optionalKey(
                      Schema.Struct({
                        mode: Schema.optionalKey(
                          Schema.Literals(['allow', 'deny']).annotate({
                            description: 'Failover mode',
                          }),
                        ),
                      }).annotate({ description: 'Failover policy' }),
                    ),
                    loadBalancing: Schema.optionalKey(
                      Schema.Struct({
                        mode: Schema.optionalKey(
                          Schema.Literals(['priority', 'round_robin']).annotate({
                            description: 'Load balancing mode',
                          }),
                        ),
                      }).annotate({ description: 'Load balancing policy' }),
                    ),
                    fallback: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Whether fallback is enabled' }),
                        ),
                      }).annotate({ description: 'Fallback policy' }),
                    ),
                    attribute: Schema.optionalKey(
                      Schema.Literals([
                        'Airespace-ACL-Name',
                        'Aruba-User-Role',
                        'Filter-Id',
                        'Reply-Message',
                      ]).annotate({ description: 'RADIUS attribute for policies' }),
                    ),
                  }).annotate({ description: 'RADIUS policies' }),
                ),
                proxy: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Whether RADIUS proxy is enabled' }),
                    ),
                  }).annotate({ description: 'RADIUS proxy settings' }),
                ),
                testing: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Whether RADIUS testing is enabled' }),
                    ),
                  }).annotate({ description: 'RADIUS testing settings' }),
                ),
                identifiers: Schema.optionalKey(
                  Schema.Struct({
                    calledStation: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Called station identifier' }),
                    ),
                    nas: Schema.optionalKey(
                      Schema.String.annotate({ description: 'NAS identifier' }),
                    ),
                  }).annotate({ description: 'RADIUS identifiers' }),
                ),
                das: Schema.optionalKey(
                  Schema.Struct({
                    coa: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({ description: 'Whether CoA is enabled' }),
                        ),
                      }).annotate({ description: 'Change of Authorization settings' }),
                    ),
                  }).annotate({ description: 'Direct Access Server settings' }),
                ),
                eapTimers: Schema.optionalKey(
                  Schema.Struct({
                    timeout: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'General EAP timeout in seconds',
                      }),
                    ),
                    identity: Schema.optionalKey(
                      Schema.Struct({
                        maxRetries: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Maximum number of EAP retries',
                          }),
                        ),
                        timeout: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'EAP timeout in seconds',
                          }),
                        ),
                      }).annotate({ description: 'EAP settings for identity requests' }),
                    ),
                    maxRetries: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Maximum number of general EAP retries',
                      }),
                    ),
                    eapolKey: Schema.optionalKey(
                      Schema.Struct({
                        maxRetries: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Maximum number of EAPOL key retries.',
                          }),
                        ),
                        timeoutInMs: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'EAPOL Key timeout in milliseconds.',
                          }),
                        ),
                      }).annotate({ description: 'EAPOL Key settings' }),
                    ),
                  }).annotate({ description: 'Update the EAP timers settings' }),
                ),
              }).annotate({ description: 'RADIUS settings for the SSID' }),
            ),
            addressing: Schema.optionalKey(
              Schema.Struct({
                mode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Addressing mode' }),
                ),
                bonjourForwarding: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether Bonjour forwarding is enabled',
                      }),
                    ),
                    rules: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          description: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Description of the rule' }),
                          ),
                          vlan: Schema.Struct({
                            id: Schema.Number.check(Schema.isInt()).annotate({
                              description: 'VLAN ID',
                            }),
                          }).annotate({ description: 'VLAN settings for the rule' }),
                          services: Schema.optionalKey(
                            Schema.Array(
                              Schema.Literals([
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
                            ).annotate({ description: 'Services' }),
                          ),
                        }),
                      ).annotate({ description: 'Bonjour forwarding rules' }),
                    ),
                  }).annotate({ description: 'Bonjour forwarding settings' }),
                ),
                mdns: Schema.optionalKey(
                  Schema.Struct({
                    enabled: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'If true, mDNS is enabled for the SSID or cluster',
                      }),
                    ),
                    rules: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          services: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'Predefined or same-organization custom mDNS service keys',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'List of mDNS forwarding rules' }),
                    ),
                  }).annotate({
                    description: 'mDNS gateway settings and rules for an SSID and cluster',
                  }),
                ),
                radius: Schema.optionalKey(
                  Schema.Struct({
                    guest: Schema.optionalKey(
                      Schema.Struct({
                        vlan: Schema.optionalKey(
                          Schema.Struct({
                            enabled: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Whether guest VLAN is enabled',
                              }),
                            ),
                          }).annotate({ description: 'VLAN settings for guest networks' }),
                        ),
                      }).annotate({ description: 'Guest VLAN settings' }),
                    ),
                    overrideVlanTag: Schema.optionalKey(
                      Schema.Boolean.annotate({ description: 'Whether to override VLAN tag' }),
                    ),
                  }).annotate({ description: 'RADIUS addressing settings' }),
                ),
              }).annotate({ description: 'Addressing settings for the SSID' }),
            ),
            splash: Schema.optionalKey(
              Schema.Struct({
                mode: Schema.optionalKey(
                  Schema.Literals([
                    'cisco-ise',
                    'click-through',
                    'custom-radius',
                    'disabled',
                    'google-oauth',
                    'microsoft-entra-id',
                  ]).annotate({ description: 'Splash mode' }),
                ),
                captivePortal: Schema.optionalKey(
                  Schema.Struct({
                    provider: Schema.optionalKey(
                      Schema.Literals(['external', 'hosted']).annotate({
                        description: 'Captive portal provider selection',
                      }),
                    ),
                    external: Schema.optionalKey(
                      Schema.Struct({
                        url: Schema.optionalKey(
                          Schema.String.annotate({ description: 'External captive portal URL' }),
                        ),
                      }).annotate({ description: 'External captive portal configuration' }),
                    ),
                    hosted: Schema.optionalKey(
                      Schema.Struct({
                        theme: Schema.optionalKey(
                          Schema.Struct({
                            id: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Splash theme identifier' }),
                            ),
                          }).annotate({ description: 'Hosted theme' }),
                        ),
                        language: Schema.optionalKey(
                          Schema.Struct({
                            code: Schema.optionalKey(
                              Schema.Literals([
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
                              ]).annotate({ description: 'Language code' }),
                            ),
                          }).annotate({ description: 'Splash page language' }),
                        ),
                        consent: Schema.optionalKey(
                          Schema.Struct({
                            required: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Whether users must provide consent',
                              }),
                            ),
                            message: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Consent message displayed to users',
                              }),
                            ),
                          }).annotate({ description: 'User consent settings' }),
                        ),
                      }).annotate({ description: 'Hosted splash configuration' }),
                    ),
                  }).annotate({ description: 'Captive portal configuration' }),
                ),
                redirect: Schema.optionalKey(
                  Schema.Struct({
                    override: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Whether users will be redirected to a configured URL after completing the Splash or to the their originally requested URL ',
                          }),
                        ),
                        url: Schema.optionalKey(
                          Schema.String.annotate({
                            description:
                              'Custom URL where users will be redirected after completing the Splash',
                          }),
                        ),
                      }).annotate({ description: 'Override settings for post-Splash redirection' }),
                    ),
                  }).annotate({ description: 'Post-Splash redirect settings' }),
                ),
                timeout: Schema.optionalKey(
                  Schema.Literals([
                    30, 60, 120, 240, 480, 720, 1080, 1440, 2880, 5760, 7200, 10080, 20160, 43200,
                    86400, 129600,
                  ]).annotate({
                    description:
                      'Splash timeout in minutes. How often users must complete the Splash',
                  }),
                ),
                auth: Schema.optionalKey(
                  Schema.Struct({
                    simultaneousLogins: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow the same credentials to be used on multiple devices simultaneously',
                          }),
                        ),
                      }).annotate({ description: 'Simultaneous login settings' }),
                    ),
                    oauth: Schema.optionalKey(
                      Schema.Struct({
                        domains: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description: 'Email domains allowed by OAuth',
                          }),
                        ),
                      }).annotate({ description: 'OAuth settings' }),
                    ),
                  }).annotate({ description: 'Authentication-related splash settings' }),
                ),
                controllerUnreachable: Schema.optionalKey(
                  Schema.Struct({
                    mode: Schema.optionalKey(
                      Schema.Literals(['default', 'open', 'restricted']).annotate({
                        description:
                          'How authentication attempts are handled when the controller is unreachable',
                      }),
                    ),
                  }).annotate({
                    description: 'Behavior when the Meraki Cloud Splash controller is unreachable',
                  }),
                ),
                preAccess: Schema.optionalKey(
                  Schema.Struct({
                    mode: Schema.optionalKey(
                      Schema.Literals(['allow-non-http', 'block-all']).annotate({
                        description: 'Pre-access mode',
                      }),
                    ),
                    walledGarden: Schema.optionalKey(
                      Schema.Struct({
                        enabled: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description:
                              'Allow access to specific IP ranges and domains before Splash',
                          }),
                        ),
                        ranges: Schema.optionalKey(
                          Schema.Array(Schema.String).annotate({
                            description:
                              'List of IP address ranges and domains accessible before Splash',
                          }),
                        ),
                      }).annotate({ description: 'Walled garden settings' }),
                    ),
                  }).annotate({ description: 'Pre-access settings before splash completion' }),
                ),
              }).annotate({ description: 'Splash settings for the SSID' }),
            ),
          }).annotate({ description: 'SSID configuration for the profile' }),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          ssidIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          profileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profile: Schema.Struct({
            id: Schema.String.annotate({ description: 'SSID profile ID' }),
          }).annotate({ description: 'SSID profile to assign' }),
          ssid: Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'SSID ID' })),
            number: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'SSID number' }),
            ),
          }).annotate({ description: 'SSID to assign the SSID profile to' }),
          network: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String.annotate({ description: 'Network ID' })),
            }).annotate({
              description: 'Network containing the SSID (required if SSID number is used)',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            { profile: { id: '123' }, ssid: { id: '123', number: 1 }, network: { id: 'N_12345' } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ssid: Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ description: 'SSID ID' })),
            number: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'SSID number' }),
            ),
          }).annotate({ description: 'SSID to delete the SSID profile assignment of' }),
          network: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String.annotate({ description: 'Network ID' })),
            }).annotate({
              description: 'Network containing the SSID (required if SSID number is used)',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [{ ssid: { id: '123', number: 1 }, network: { id: 'N_12345' } }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/assignments/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          profileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          networkGroupIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          includeAllNetworks: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          excludeProfileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          sortBy: Schema.optionalKey(Schema.Literals(['group', 'network'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          search: Schema.optionalKey(Schema.String),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/profiles/overviews',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          sortBy: Schema.optionalKey(Schema.Literals(['attached', 'name'])),
          sortOrder: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          profileIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(1))),
            ),
          ),
          ssidNumbers: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ).check(Schema.isMaxLength(1)),
              ),
            ),
          ),
          attachable: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/ssids/profiles/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the SSID profile' }),
          ),
          ssid: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(Schema.String.annotate({ description: 'SSID name' })),
              advertisement: Schema.optionalKey(
                Schema.Struct({
                  enabled: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Whether the SSID is advertised' }),
                  ),
                }).annotate({ description: 'SSID advertisement settings' }),
              ),
              security: Schema.optionalKey(
                Schema.Struct({
                  mode: Schema.optionalKey(
                    Schema.Literals([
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
                    ]).annotate({ description: 'Security mode of the SSID' }),
                  ),
                  protocol: Schema.optionalKey(
                    Schema.Literals([
                      'WPA1 and WPA2',
                      'WPA2 only',
                      'WPA3 192-bit Security',
                      'WPA3 Transition Mode',
                      'WPA3 only',
                    ]).annotate({ description: 'Security protocol used by the SSID' }),
                  ),
                  encryption: Schema.optionalKey(
                    Schema.Struct({
                      ciphers: Schema.optionalKey(
                        Schema.Array(Schema.Literals(['CCMP 128', 'GCMP 256'])).annotate({
                          description:
                            'Encryption ciphers used by the SSID (applicable for WPA3 only)',
                        }),
                      ),
                      akms: Schema.optionalKey(
                        Schema.Array(Schema.Literals(['SAE', 'SAE-EXT'])).annotate({
                          description:
                            'Authentication key management systems used by the SSID (applicable for WPA3 only)',
                        }),
                      ),
                      passphrase: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Passphrase for the SSID' }),
                      ),
                      dot11w: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Whether 802.11w is enabled' }),
                          ),
                          required: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Whether 802.11w is required' }),
                          ),
                        }).annotate({ description: '802.11w settings' }),
                      ),
                      dot11r: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Whether 802.11r is enabled' }),
                          ),
                          adaptive: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Whether 802.11r is adaptive' }),
                          ),
                        }).annotate({ description: '802.11r settings' }),
                      ),
                    }).annotate({ description: 'Encryption settings for the SSID' }),
                  ),
                  identityPassphrase: Schema.optionalKey(
                    Schema.Struct({
                      personalNetwork: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Whether personal network is enabled',
                            }),
                          ),
                        }).annotate({ description: 'Personal network settings' }),
                      ),
                    }).annotate({ description: 'Identity passphrase settings' }),
                  ),
                }).annotate({ description: 'Security settings for the SSID' }),
              ),
              radius: Schema.optionalKey(
                Schema.Struct({
                  servers: Schema.optionalKey(
                    Schema.Array(
                      Schema.Struct({
                        id: Schema.optionalKey(
                          Schema.String.annotate({ description: 'RADIUS server ID' }),
                        ),
                      }),
                    ).annotate({ description: 'Organization RADIUS servers, ordered by priority' }),
                  ),
                  accounting: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether RADIUS accounting is enabled',
                        }),
                      ),
                      updateInterval: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Update interval for RADIUS accounting',
                        }),
                      ),
                    }).annotate({ description: 'RADIUS accounting settings' }),
                  ),
                  policies: Schema.optionalKey(
                    Schema.Struct({
                      failover: Schema.optionalKey(
                        Schema.Struct({
                          mode: Schema.optionalKey(
                            Schema.Literals(['allow', 'deny']).annotate({
                              description: 'Failover mode',
                            }),
                          ),
                        }).annotate({ description: 'Failover policy' }),
                      ),
                      loadBalancing: Schema.optionalKey(
                        Schema.Struct({
                          mode: Schema.optionalKey(
                            Schema.Literals(['priority', 'round_robin']).annotate({
                              description: 'Load balancing mode',
                            }),
                          ),
                        }).annotate({ description: 'Load balancing policy' }),
                      ),
                      fallback: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Whether fallback is enabled' }),
                          ),
                        }).annotate({ description: 'Fallback policy' }),
                      ),
                      attribute: Schema.optionalKey(
                        Schema.Literals([
                          'Airespace-ACL-Name',
                          'Aruba-User-Role',
                          'Filter-Id',
                          'Reply-Message',
                        ]).annotate({ description: 'RADIUS attribute for policies' }),
                      ),
                    }).annotate({ description: 'RADIUS policies' }),
                  ),
                  proxy: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({ description: 'Whether RADIUS proxy is enabled' }),
                      ),
                    }).annotate({ description: 'RADIUS proxy settings' }),
                  ),
                  testing: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether RADIUS testing is enabled',
                        }),
                      ),
                    }).annotate({ description: 'RADIUS testing settings' }),
                  ),
                  identifiers: Schema.optionalKey(
                    Schema.Struct({
                      calledStation: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Called station identifier' }),
                      ),
                      nas: Schema.optionalKey(
                        Schema.String.annotate({ description: 'NAS identifier' }),
                      ),
                    }).annotate({ description: 'RADIUS identifiers' }),
                  ),
                  das: Schema.optionalKey(
                    Schema.Struct({
                      coa: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({ description: 'Whether CoA is enabled' }),
                          ),
                        }).annotate({ description: 'Change of Authorization settings' }),
                      ),
                    }).annotate({ description: 'Direct Access Server settings' }),
                  ),
                  eapTimers: Schema.optionalKey(
                    Schema.Struct({
                      timeout: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'General EAP timeout in seconds',
                        }),
                      ),
                      identity: Schema.optionalKey(
                        Schema.Struct({
                          maxRetries: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Maximum number of EAP retries',
                            }),
                          ),
                          timeout: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'EAP timeout in seconds',
                            }),
                          ),
                        }).annotate({ description: 'EAP settings for identity requests' }),
                      ),
                      maxRetries: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Maximum number of general EAP retries',
                        }),
                      ),
                      eapolKey: Schema.optionalKey(
                        Schema.Struct({
                          maxRetries: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'Maximum number of EAPOL key retries.',
                            }),
                          ),
                          timeoutInMs: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt()).annotate({
                              description: 'EAPOL Key timeout in milliseconds.',
                            }),
                          ),
                        }).annotate({ description: 'EAPOL Key settings' }),
                      ),
                    }).annotate({ description: 'Update the EAP timers settings' }),
                  ),
                }).annotate({ description: 'RADIUS settings for the SSID' }),
              ),
              addressing: Schema.optionalKey(
                Schema.Struct({
                  bonjourForwarding: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Whether Bonjour forwarding is enabled',
                        }),
                      ),
                      rules: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            description: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Description of the rule' }),
                            ),
                            vlan: Schema.Struct({
                              id: Schema.Number.check(Schema.isInt()).annotate({
                                description: 'VLAN ID',
                              }),
                            }).annotate({ description: 'VLAN settings for the rule' }),
                            services: Schema.optionalKey(
                              Schema.Array(
                                Schema.Literals([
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
                              ).annotate({ description: 'Services' }),
                            ),
                          }),
                        ).annotate({ description: 'Bonjour forwarding rules' }),
                      ),
                    }).annotate({ description: 'Bonjour forwarding settings' }),
                  ),
                  mdns: Schema.optionalKey(
                    Schema.Struct({
                      enabled: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'If true, mDNS is enabled for the SSID or cluster',
                        }),
                      ),
                      rules: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            services: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description:
                                  'Predefined or same-organization custom mDNS service keys',
                              }),
                            ),
                          }),
                        ).annotate({ description: 'List of mDNS forwarding rules' }),
                      ),
                    }).annotate({
                      description: 'mDNS gateway settings and rules for an SSID and cluster',
                    }),
                  ),
                  radius: Schema.optionalKey(
                    Schema.Struct({
                      guest: Schema.optionalKey(
                        Schema.Struct({
                          vlan: Schema.optionalKey(
                            Schema.Struct({
                              enabled: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Whether guest VLAN is enabled',
                                }),
                              ),
                            }).annotate({ description: 'VLAN settings for guest networks' }),
                          ),
                        }).annotate({ description: 'Guest VLAN settings' }),
                      ),
                      overrideVlanTag: Schema.optionalKey(
                        Schema.Boolean.annotate({ description: 'Whether to override VLAN tag' }),
                      ),
                    }).annotate({ description: 'RADIUS addressing settings' }),
                  ),
                }).annotate({ description: 'Addressing settings for the SSID' }),
              ),
              splash: Schema.optionalKey(
                Schema.Struct({
                  mode: Schema.optionalKey(
                    Schema.Literals([
                      'cisco-ise',
                      'click-through',
                      'custom-radius',
                      'disabled',
                      'google-oauth',
                      'microsoft-entra-id',
                    ]).annotate({ description: 'Splash mode' }),
                  ),
                  captivePortal: Schema.optionalKey(
                    Schema.Struct({
                      provider: Schema.optionalKey(
                        Schema.Literals(['external', 'hosted']).annotate({
                          description: 'Captive portal provider selection',
                        }),
                      ),
                      external: Schema.optionalKey(
                        Schema.Struct({
                          url: Schema.optionalKey(
                            Schema.String.annotate({ description: 'External captive portal URL' }),
                          ),
                        }).annotate({ description: 'External captive portal configuration' }),
                      ),
                      hosted: Schema.optionalKey(
                        Schema.Struct({
                          theme: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.annotate({ description: 'Splash theme identifier' }),
                              ),
                            }).annotate({ description: 'Hosted theme' }),
                          ),
                          language: Schema.optionalKey(
                            Schema.Struct({
                              code: Schema.optionalKey(
                                Schema.Literals([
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
                                ]).annotate({ description: 'Language code' }),
                              ),
                            }).annotate({ description: 'Splash page language' }),
                          ),
                          consent: Schema.optionalKey(
                            Schema.Struct({
                              required: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description: 'Whether users must provide consent',
                                }),
                              ),
                              message: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Consent message displayed to users',
                                }),
                              ),
                            }).annotate({ description: 'User consent settings' }),
                          ),
                        }).annotate({ description: 'Hosted splash configuration' }),
                      ),
                    }).annotate({ description: 'Captive portal configuration' }),
                  ),
                  redirect: Schema.optionalKey(
                    Schema.Struct({
                      override: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Whether users will be redirected to a configured URL after completing the Splash or to the their originally requested URL ',
                            }),
                          ),
                          url: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Custom URL where users will be redirected after completing the Splash',
                            }),
                          ),
                        }).annotate({
                          description: 'Override settings for post-Splash redirection',
                        }),
                      ),
                    }).annotate({ description: 'Post-Splash redirect settings' }),
                  ),
                  timeout: Schema.optionalKey(
                    Schema.Literals([
                      30, 60, 120, 240, 480, 720, 1080, 1440, 2880, 5760, 7200, 10080, 20160, 43200,
                      86400, 129600,
                    ]).annotate({
                      description:
                        'Splash timeout in minutes. How often users must complete the Splash',
                    }),
                  ),
                  auth: Schema.optionalKey(
                    Schema.Struct({
                      simultaneousLogins: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow the same credentials to be used on multiple devices simultaneously',
                            }),
                          ),
                        }).annotate({ description: 'Simultaneous login settings' }),
                      ),
                      oauth: Schema.optionalKey(
                        Schema.Struct({
                          domains: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description: 'Email domains allowed by OAuth',
                            }),
                          ),
                        }).annotate({ description: 'OAuth settings' }),
                      ),
                    }).annotate({ description: 'Authentication-related splash settings' }),
                  ),
                  controllerUnreachable: Schema.optionalKey(
                    Schema.Struct({
                      mode: Schema.optionalKey(
                        Schema.Literals(['default', 'open', 'restricted']).annotate({
                          description:
                            'How authentication attempts are handled when the controller is unreachable',
                        }),
                      ),
                    }).annotate({
                      description:
                        'Behavior when the Meraki Cloud Splash controller is unreachable',
                    }),
                  ),
                  preAccess: Schema.optionalKey(
                    Schema.Struct({
                      mode: Schema.optionalKey(
                        Schema.Literals(['allow-non-http', 'block-all']).annotate({
                          description: 'Pre-access mode',
                        }),
                      ),
                      walledGarden: Schema.optionalKey(
                        Schema.Struct({
                          enabled: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Allow access to specific IP ranges and domains before Splash',
                            }),
                          ),
                          ranges: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description:
                                'List of IP address ranges and domains accessible before Splash',
                            }),
                          ),
                        }).annotate({ description: 'Walled garden settings' }),
                      ),
                    }).annotate({ description: 'Pre-access settings before splash completion' }),
                  ),
                }).annotate({ description: 'Splash settings for the SSID' }),
              ),
            }).annotate({ description: 'SSID configuration for the profile' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/ssids/statuses/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          bssids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          hideDisabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/byNetwork',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/devices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          isEnrolled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/zigbee/devices/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enrolled: Schema.Boolean.annotate({
            description: 'Parameter to enroll or unenroll the zigbee devices',
          }),
          channel: Schema.optionalKey(
            Schema.String.annotate({ description: 'The new channel for the zigbee device' }),
          ),
        }).annotate({ jsonSchemaExamples: [{ enrolled: true, channel: '11' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/wireless/zigbee/disenrollments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          doorLockIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'A list of Meraki door lock ids to disenroll from the device',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{}] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/disenrollments/:disenrollmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, disenrollmentId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wireless/zigbee/doorLocks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serial: Schema.optionalKey(Schema.String),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/wireless/zigbee/doorLocks/:doorLockId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, doorLockId: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Door lock name to update' }),
          ),
        }).annotate({ jsonSchemaExamples: [{ name: 'door #123' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/availabilities/changeHistory',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/clients/overview/history/byDevice/byInterval',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
          resolution: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/connections',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          controllerSerials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/statuses/changeHistory/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          includeInterfacesWithoutChanges: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l2/usage/history/byInterval',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/statuses/changeHistory/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          includeInterfacesWithoutChanges: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/l3/usage/history/byInterval',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/packets/overview/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          names: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(86400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/interfaces/usage/history/byInterval',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          names: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/redundancy/failover/history',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/redundancy/statuses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/devices/system/utilization/history/byInterval',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          t0: Schema.optionalKey(Schema.String),
          t1: Schema.optionalKey(Schema.String),
          timespan: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
                Schema.isLessThanOrEqualTo(2678400),
              ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/wirelessController/overview/byDevice',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          networkIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          serials: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          perPage: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          startingAfter: Schema.optionalKey(Schema.String),
          endingBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
