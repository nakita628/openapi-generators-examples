import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'disk-size': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
          .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
          .describe('Instance disk size in GiB'),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'rescue-profile?': type("'netboot-efi' | 'netboot'").describe(
          'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
        ),
      }),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator('json', type({ 'instance-type': InstanceTypeRefSchema.describe('Instance Type') })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid', field: "'labels'" })),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'template?': TemplateRefSchema.describe('Template to recreate Instance from'),
        'disk-size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
          .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
          .describe('Instance disk size in GiB'),
      }),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
    validator(
      'json',
      type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Instance name'),
        'user-data?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'),
          )
          .describe('Instance Cloud-init user-data (base64 encoded)'),
        'public-ip-assignment?': PublicIpAssignmentSchema.describe(
          'Assign public IP to the Instance',
        ),
        'labels?': type(LabelsSchema).or('null').describe('Resource labels'),
        'application-consistent-snapshot-enabled?': type('boolean').describe(
          'Enable/Disable Application Consistent Snapshot for Instance',
        ),
      }),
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
    validator('param', type({ id: 'string.uuid' })),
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
    validator('param', type({ id: 'string.uuid' })),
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
                type({
                  'instances?': type(
                    type({
                      'public-ip-assignment?': PublicIpAssignmentSchema.describe(
                        'Instance public IP assignment',
                      ),
                      'labels?': LabelsSchema.describe('Resource labels'),
                      'security-groups?': type(SecurityGroupSchema)
                        .array()
                        .describe('Instance Security Groups'),
                      'name?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                        )
                        .describe('Instance name'),
                      'instance-type?': InstanceTypeSchema.describe('Instance Type'),
                      'private-networks?': type(
                        type({
                          'id?': type('string.uuid').describe('Private Network ID'),
                          'mac-address?': type('string').describe('Private Network MAC address'),
                        }).describe('Private Network'),
                      )
                        .array()
                        .describe('Instance Private Networks'),
                      'template?': TemplateSchema.describe('Instance Template'),
                      'state?': InstanceStateSchema.describe('Instance state'),
                      'ssh-key?': SshKeySchema.describe('Instance SSH Key'),
                      'mac-address?': type('string').describe('Instance MAC address'),
                      'manager?': ManagerSchema.describe('Instance manager'),
                      'ipv6-address?': type('string').describe('Instance IPv6 address'),
                      'id?': type('string.uuid').describe('Instance ID'),
                      'ssh-keys?': type(SshKeySchema).array().describe('Instance SSH Keys'),
                      'created-at?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Instance creation date'),
                      'public-ip?': type('string.ip.v4').describe('Instance public IPv4 address'),
                    }).describe('Instance'),
                  ).array(),
                }),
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
      type({
        'manager-id?': 'string.uuid',
        'manager-type?': "'instance-pool'",
        'ip-address?': 'string',
        'labels?': 'string',
      }),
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
      type({
        'application-consistent-snapshot-enabled?': type('boolean').describe(
          'Enable application-consistent snapshot for the instance',
        ),
        'anti-affinity-groups?': type(AntiAffinityGroupRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instance Anti-affinity Groups'),
        'public-ip-assignment?': PublicIpAssignmentSchema.describe(
          'Assign public IP to the Instance',
        ),
        'labels?': LabelsSchema.describe('Resource labels'),
        'auto-start?': type('boolean').describe('Start Instance on creation (default: true)'),
        'security-groups?': type(SecurityGroupRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instance Security Groups'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Instance name'),
        'instance-type': InstanceTypeRefSchema.describe('Instance Type'),
        template: TemplateRefSchema.describe('Instance Template'),
        'secureboot-enabled?': type('boolean').describe('Enable secure boot'),
        'ssh-key?': SshKeyRefSchema.describe('Instance SSH Key'),
        'user-data?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'),
          )
          .describe('Instance Cloud-init user-data (base64 encoded)'),
        'tpm-enabled?': type('boolean').describe('Enable Trusted Platform Module (TPM)'),
        'deploy-target?': DeployTargetRefSchema.describe('Instance Deploy Target'),
        'ipv6-enabled?': type('boolean').describe(
          'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
        ),
        'disk-size': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
          .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
          .describe('Instance disk size in GiB'),
        'ssh-keys?': type(SshKeyRefSchema)
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
          .describe('Instance SSH Keys'),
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
    validator('param', type({ 'instance-id': 'string.uuid' })),
    validator('json', type({ id: type('string.uuid').describe('Snapshot ID') })),
    (c) => { throw new Error('Not implemented') },
  )
