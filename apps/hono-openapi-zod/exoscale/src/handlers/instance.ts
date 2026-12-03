import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(10n).max(51200n))
          .meta({ description: 'Instance disk size in GiB' }),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        'rescue-profile': z
          .enum(['netboot-efi', 'netboot'])
          .meta({
            description:
              'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
          })
          .exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({ 'instance-type': InstanceTypeRefSchema.meta({ description: 'Instance Type' }) }),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid(), field: z.literal('labels') })),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        template: TemplateRefSchema.meta({
          description: 'Template to recreate Instance from',
        }).exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(10n).max(51200n))
          .meta({ description: 'Instance disk size in GiB' })
          .exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
    validator(
      'json',
      z.object({
        name: z.string().min(1).max(255).meta({ description: 'Instance name' }).exactOptional(),
        'user-data': z
          .string()
          .min(1)
          .max(32768)
          .meta({ description: 'Instance Cloud-init user-data (base64 encoded)' })
          .exactOptional(),
        'public-ip-assignment': PublicIpAssignmentSchema.meta({
          description: 'Assign public IP to the Instance',
        }).exactOptional(),
        labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
        'application-consistent-snapshot-enabled': z
          .boolean()
          .meta({ description: 'Enable/Disable Application Consistent Snapshot for Instance' })
          .exactOptional(),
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
    validator('param', z.object({ id: z.uuid() })),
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
    validator('param', z.object({ id: z.uuid() })),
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
                z.object({
                  instances: z
                    .array(
                      z
                        .object({
                          'public-ip-assignment': PublicIpAssignmentSchema.meta({
                            description: 'Instance public IP assignment',
                          }).exactOptional(),
                          labels: LabelsSchema.meta({
                            description: 'Resource labels',
                          }).exactOptional(),
                          'security-groups': z
                            .array(SecurityGroupSchema)
                            .meta({ description: 'Instance Security Groups' })
                            .exactOptional(),
                          name: z
                            .string()
                            .min(1)
                            .max(255)
                            .meta({ description: 'Instance name' })
                            .exactOptional(),
                          'instance-type': InstanceTypeSchema.meta({
                            description: 'Instance Type',
                          }).exactOptional(),
                          'private-networks': z
                            .array(
                              z
                                .object({
                                  id: z
                                    .uuid()
                                    .meta({ description: 'Private Network ID' })
                                    .exactOptional(),
                                  'mac-address': z
                                    .string()
                                    .meta({ description: 'Private Network MAC address' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Private Network' }),
                            )
                            .meta({ description: 'Instance Private Networks' })
                            .exactOptional(),
                          template: TemplateSchema.meta({
                            description: 'Instance Template',
                          }).exactOptional(),
                          state: InstanceStateSchema.meta({
                            description: 'Instance state',
                          }).exactOptional(),
                          'ssh-key': SshKeySchema.meta({
                            description: 'Instance SSH Key',
                          }).exactOptional(),
                          'mac-address': z
                            .string()
                            .meta({ description: 'Instance MAC address' })
                            .exactOptional(),
                          manager: ManagerSchema.meta({
                            description: 'Instance manager',
                          }).exactOptional(),
                          'ipv6-address': z
                            .string()
                            .meta({ description: 'Instance IPv6 address' })
                            .exactOptional(),
                          id: z.uuid().meta({ description: 'Instance ID' }).exactOptional(),
                          'ssh-keys': z
                            .array(SshKeySchema)
                            .meta({ description: 'Instance SSH Keys' })
                            .exactOptional(),
                          'created-at': z.iso
                            .datetime({ offset: true })
                            .meta({ description: 'Instance creation date' })
                            .exactOptional(),
                          'public-ip': z
                            .ipv4()
                            .meta({ description: 'Instance public IPv4 address' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Instance' }),
                    )
                    .exactOptional(),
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
      z.object({
        'manager-id': z.uuid().exactOptional(),
        'manager-type': z.literal('instance-pool').exactOptional(),
        'ip-address': z.string().exactOptional(),
        labels: z.string().exactOptional(),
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
      z.object({
        'application-consistent-snapshot-enabled': z
          .boolean()
          .meta({ description: 'Enable application-consistent snapshot for the instance' })
          .exactOptional(),
        'anti-affinity-groups': z
          .array(AntiAffinityGroupRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance Anti-affinity Groups' })
          .exactOptional(),
        'public-ip-assignment': PublicIpAssignmentSchema.meta({
          description: 'Assign public IP to the Instance',
        }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        'auto-start': z
          .boolean()
          .meta({ description: 'Start Instance on creation (default: true)' })
          .exactOptional(),
        'security-groups': z
          .array(SecurityGroupRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance Security Groups' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Instance name' }).exactOptional(),
        'instance-type': InstanceTypeRefSchema.meta({ description: 'Instance Type' }),
        template: TemplateRefSchema.meta({ description: 'Instance Template' }),
        'secureboot-enabled': z
          .boolean()
          .meta({ description: 'Enable secure boot' })
          .exactOptional(),
        'ssh-key': SshKeyRefSchema.meta({
          description: 'Instance SSH Key',
          deprecated: true,
        }).exactOptional(),
        'user-data': z
          .string()
          .min(1)
          .max(32768)
          .meta({ description: 'Instance Cloud-init user-data (base64 encoded)' })
          .exactOptional(),
        'tpm-enabled': z
          .boolean()
          .meta({ description: 'Enable Trusted Platform Module (TPM)' })
          .exactOptional(),
        'deploy-target': DeployTargetRefSchema.meta({
          description: 'Instance Deploy Target',
        }).exactOptional(),
        'ipv6-enabled': z
          .boolean()
          .meta({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' })
          .exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(10n).max(51200n))
          .meta({ description: 'Instance disk size in GiB' }),
        'ssh-keys': z
          .array(SshKeyRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance SSH Keys' })
          .exactOptional(),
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
    validator('param', z.object({ 'instance-id': z.uuid() })),
    validator('json', z.object({ id: z.uuid().meta({ description: 'Snapshot ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
