import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InstanceStateSchema,
  AntiAffinityGroupRefSchema,
  InstancePasswordSchema,
  InstanceTypeSchema,
  TemplateRefSchema,
  PublicIpAssignmentSchema,
  SshKeySchema,
  LabelsSchema,
  SshKeyRefSchema,
  SecurityGroupRefSchema,
  OperationSchema,
  InstanceSchema,
  DeployTargetRefSchema,
  TemplateSchema,
  InstanceTypeRefSchema,
  SecurityGroupSchema,
  ManagerSchema,
} from '../components'

export const instanceHandler = new Hono()
  .post(
    '/instance/:id:create-snapshot',
    describeRoute({
      tags: ['instance', 'snapshot'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create a Snapshot of a Compute instance',
      operationId: 'create-snapshot',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:id:password',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(InstancePasswordSchema) } },
        },
      },
      description:
        'Reveal the password used during instance creation or the latest password reset.\n            This is only available for VMs created against templates having the `password-enabled`\n            property set to `true`.\n\n            Passwords are transiently stored for at most 24 hours and intended to be retrieved shortly after\n            creation or resets.',
      summary: 'Reveal the password used during instance creation or the latest password reset.',
      operationId: 'reveal-instance-password',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:resize-disk',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description:
        "This operation resizes a Compute instance's disk volume. Note: the disk can only grow, cannot be shrunk.",
      summary: 'Resize a Compute instance disk',
      operationId: 'resize-instance-disk',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        'disk-size': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(10n),
            v.maxValue(51200n),
          ),
          v.description('Instance disk size in GiB'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:reset-password',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Reset a compute instance password',
      operationId: 'reset-instance-password',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:start',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description:
        'This operation starts a virtual machine, potentially using a rescue profile if specified',
      summary: 'Start a Compute instance',
      operationId: 'start-instance',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          'rescue-profile': v.pipe(
            v.picklist(['netboot-efi', 'netboot']),
            v.description(
              'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:id:enable-tpm',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Enable tpm for the instance.',
      operationId: 'enable-tpm',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:scale',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description:
        "This operation changes the Compute instance's type. Note: the new Instance Type must be within the same family (e.g. a standard instance cannot be scaled to gpu2 or storage).",
      summary: 'Scale a Compute instance to a new Instance Type',
      operationId: 'scale-instance',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.object({ 'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Instance Type')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:stop',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Stop a Compute instance',
      operationId: 'stop-instance',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:add-protection',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Set instance destruction protection',
      operationId: 'add-instance-protection',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:id/:field',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Reset Instance field',
      operationId: 'reset-instance-field',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        field: v.literal('labels'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:remove-protection',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Remove instance destruction protection',
      operationId: 'remove-instance-protection',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:reset',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description:
        'This operation re-installs a Compute instance to a base template. If target template is provided it will be used to recreated instance from. Warning: the operation wipes all data stored on the disk.',
      summary: 'Reset a Compute instance to a base/target template',
      operationId: 'reset-instance',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          template: v.pipe(TemplateRefSchema, v.description('Template to recreate Instance from')),
          'disk-size': v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(10n),
              v.maxValue(51200n),
            ),
            v.description('Instance disk size in GiB'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:id',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(InstanceSchema) } },
        },
      },
      description: '',
      summary: 'Retrieve Compute instance details',
      operationId: 'get-instance',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Update a Compute instance',
      operationId: 'update-instance',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Instance name'),
          ),
          'user-data': v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
            v.description('Instance Cloud-init user-data (base64 encoded)'),
          ),
          'public-ip-assignment': v.pipe(
            PublicIpAssignmentSchema,
            v.description('Assign public IP to the Instance'),
          ),
          labels: v.pipe(v.nullable(LabelsSchema), v.description('Resource labels')),
          'application-consistent-snapshot-enabled': v.pipe(
            v.boolean(),
            v.description('Enable/Disable Application Consistent Snapshot for Instance'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:id',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Delete a Compute instance',
      operationId: 'delete-instance',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:reboot',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Reboot a Compute instance',
      operationId: 'reboot-instance',
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    instances: v.array(
                      v.pipe(
                        v.partial(
                          v.object({
                            'public-ip-assignment': v.pipe(
                              PublicIpAssignmentSchema,
                              v.description('Instance public IP assignment'),
                            ),
                            labels: v.pipe(LabelsSchema, v.description('Resource labels')),
                            'security-groups': v.pipe(
                              v.array(SecurityGroupSchema),
                              v.description('Instance Security Groups'),
                            ),
                            name: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                              v.description('Instance name'),
                            ),
                            'instance-type': v.pipe(
                              InstanceTypeSchema,
                              v.description('Instance Type'),
                            ),
                            'private-networks': v.pipe(
                              v.array(
                                v.pipe(
                                  v.partial(
                                    v.object({
                                      id: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                          ),
                                        ),
                                        v.description('Private Network ID'),
                                      ),
                                      'mac-address': v.pipe(
                                        v.string(),
                                        v.description('Private Network MAC address'),
                                      ),
                                    }),
                                  ),
                                  v.description('Private Network'),
                                ),
                              ),
                              v.description('Instance Private Networks'),
                            ),
                            template: v.pipe(TemplateSchema, v.description('Instance Template')),
                            state: v.pipe(InstanceStateSchema, v.description('Instance state')),
                            'ssh-key': v.pipe(SshKeySchema, v.description('Instance SSH Key')),
                            'mac-address': v.pipe(
                              v.string(),
                              v.description('Instance MAC address'),
                            ),
                            manager: v.pipe(ManagerSchema, v.description('Instance manager')),
                            'ipv6-address': v.pipe(
                              v.string(),
                              v.description('Instance IPv6 address'),
                            ),
                            id: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                              v.description('Instance ID'),
                            ),
                            'ssh-keys': v.pipe(
                              v.array(SshKeySchema),
                              v.description('Instance SSH Keys'),
                            ),
                            'created-at': v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('Instance creation date'),
                            ),
                            'public-ip': v.pipe(
                              v.pipe(v.string(), v.ipv4()),
                              v.description('Instance public IPv4 address'),
                            ),
                          }),
                        ),
                        v.description('Instance'),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
      description: '',
      summary: 'List Compute instances',
      operationId: 'list-instances',
    }),
    validator(
      'query',
      v.partial(
        v.object({
          'manager-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          'manager-type': v.literal('instance-pool'),
          'ip-address': v.string(),
          labels: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: '',
      summary: 'Create a Compute instance',
      operationId: 'create-instance',
    }),
    validator(
      'json',
      v.object({
        'application-consistent-snapshot-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable application-consistent snapshot for the instance'),
          ),
        ),
        'anti-affinity-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(AntiAffinityGroupRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Anti-affinity Groups'),
          ),
        ),
        'public-ip-assignment': v.optional(
          v.pipe(PublicIpAssignmentSchema, v.description('Assign public IP to the Instance')),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('Resource labels'))),
        'auto-start': v.optional(
          v.pipe(v.boolean(), v.description('Start Instance on creation (default: true)')),
        ),
        'security-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(SecurityGroupRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Security Groups'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Instance name'),
          ),
        ),
        'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Instance Type')),
        template: v.pipe(TemplateRefSchema, v.description('Instance Template')),
        'secureboot-enabled': v.optional(v.pipe(v.boolean(), v.description('Enable secure boot'))),
        'ssh-key': v.optional(
          v.pipe(
            SshKeyRefSchema,
            v.description('Instance SSH Key'),
            v.metadata({ deprecated: true }),
          ),
        ),
        'user-data': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
            v.description('Instance Cloud-init user-data (base64 encoded)'),
          ),
        ),
        'tpm-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable Trusted Platform Module (TPM)')),
        ),
        'deploy-target': v.optional(
          v.pipe(DeployTargetRefSchema, v.description('Instance Deploy Target')),
        ),
        'ipv6-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable IPv6. DEPRECATED: use `public-ip-assignments`.'),
          ),
        ),
        'disk-size': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(10n),
            v.maxValue(51200n),
          ),
          v.description('Instance disk size in GiB'),
        ),
        'ssh-keys': v.optional(
          v.pipe(
            v.pipe(
              v.array(SshKeyRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance SSH Keys'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:instance-id:revert-snapshot',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description:
        'This operation reverts the snapshot to the Compute instance volume, restoring stored data as it was at the time of the snapshot.\nThe Compute instance must be previously stopped.',
      summary: 'Revert a snapshot for an instance',
      operationId: 'revert-instance-to-snapshot',
    }),
    validator(
      'param',
      v.object({
        'instance-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Snapshot ID'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
