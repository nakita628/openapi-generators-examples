import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const instanceHandler = new Hono()
  .post(
    '/instance/:id:create-snapshot',
    describeRoute({
      tags: ['instance', 'snapshot'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create a Snapshot of a Compute instance',
      operationId: 'create-snapshot',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:id:password',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InstancePasswordSchema)) },
          },
        },
      },
      description:
        'Reveal the password used during instance creation or the latest password reset.\n            This is only available for VMs created against templates having the `password-enabled`\n            property set to `true`.\n\n            Passwords are transiently stored for at most 24 hours and intended to be retrieved shortly after\n            creation or resets.',
      summary: 'Reveal the password used during instance creation or the latest password reset.',
      operationId: 'reveal-instance-password',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:resize-disk',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description:
        "This operation resizes a Compute instance's disk volume. Note: the disk can only grow, cannot be shrunk.",
      summary: 'Resize a Compute instance disk',
      operationId: 'resize-instance-disk',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'disk-size': Type.Integer({
            minimum: 10,
            maximum: 51200,
            description: 'Instance disk size in GiB',
          }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Reset a compute instance password',
      operationId: 'reset-instance-password',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:start',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description:
        'This operation starts a virtual machine, potentially using a rescue profile if specified',
      summary: 'Start a Compute instance',
      operationId: 'start-instance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'rescue-profile': Type.Optional(
            Type.Union([Type.Literal('netboot-efi'), Type.Literal('netboot')], {
              description:
                'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
            }),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Enable tpm for the instance.',
      operationId: 'enable-tpm',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:scale',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description:
        "This operation changes the Compute instance's type. Note: the new Instance Type must be within the same family (e.g. a standard instance cannot be scaled to gpu2 or storage).",
      summary: 'Scale a Compute instance to a new Instance Type',
      operationId: 'scale-instance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('json', toStandardSchemaV1(Type.Object({ 'instance-type': InstanceTypeRefSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:stop',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Stop a Compute instance',
      operationId: 'stop-instance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:add-protection',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Set instance destruction protection',
      operationId: 'add-instance-protection',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:id/:field',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Reset Instance field',
      operationId: 'reset-instance-field',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ format: 'uuid' }), field: Type.Literal('labels') }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Remove instance destruction protection',
      operationId: 'remove-instance-protection',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:reset',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description:
        'This operation re-installs a Compute instance to a base template. If target template is provided it will be used to recreated instance from. Warning: the operation wipes all data stored on the disk.',
      summary: 'Reset a Compute instance to a base/target template',
      operationId: 'reset-instance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          template: Type.Optional(TemplateRefSchema),
          'disk-size': Type.Optional(
            Type.Integer({ minimum: 10, maximum: 51200, description: 'Instance disk size in GiB' }),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(InstanceSchema)) } },
        },
      },
      description: '',
      summary: 'Retrieve Compute instance details',
      operationId: 'get-instance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update a Compute instance',
      operationId: 'update-instance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(
            Type.String({ minLength: 1, maxLength: 255, description: 'Instance name' }),
          ),
          'user-data': Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 32768,
              description: 'Instance Cloud-init user-data (base64 encoded)',
            }),
          ),
          'public-ip-assignment': Type.Optional(PublicIpAssignmentSchema),
          labels: Type.Optional(Type.Union([LabelsSchema, Type.Null()])),
          'application-consistent-snapshot-enabled': Type.Optional(
            Type.Boolean({
              description: 'Enable/Disable Application Consistent Snapshot for Instance',
            }),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a Compute instance',
      operationId: 'delete-instance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:reboot',
    describeRoute({
      tags: ['instance'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Reboot a Compute instance',
      operationId: 'reboot-instance',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    instances: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            'public-ip-assignment': Type.Optional(PublicIpAssignmentSchema),
                            labels: Type.Optional(LabelsSchema),
                            'security-groups': Type.Optional(
                              Type.Array(SecurityGroupSchema, {
                                description: 'Instance Security Groups',
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({
                                minLength: 1,
                                maxLength: 255,
                                description: 'Instance name',
                              }),
                            ),
                            'instance-type': Type.Optional(InstanceTypeSchema),
                            'private-networks': Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    id: Type.Optional(
                                      Type.String({
                                        format: 'uuid',
                                        description: 'Private Network ID',
                                      }),
                                    ),
                                    'mac-address': Type.Optional(
                                      Type.String({ description: 'Private Network MAC address' }),
                                    ),
                                  },
                                  { description: 'Private Network' },
                                ),
                                { description: 'Instance Private Networks' },
                              ),
                            ),
                            template: Type.Optional(TemplateSchema),
                            state: Type.Optional(InstanceStateSchema),
                            'ssh-key': Type.Optional(SshKeySchema),
                            'mac-address': Type.Optional(
                              Type.String({ description: 'Instance MAC address' }),
                            ),
                            manager: Type.Optional(ManagerSchema),
                            'ipv6-address': Type.Optional(
                              Type.String({ description: 'Instance IPv6 address' }),
                            ),
                            id: Type.Optional(
                              Type.String({ format: 'uuid', description: 'Instance ID' }),
                            ),
                            'ssh-keys': Type.Optional(
                              Type.Array(SshKeySchema, { description: 'Instance SSH Keys' }),
                            ),
                            'created-at': Type.Optional(
                              Type.String({
                                format: 'date-time',
                                description: 'Instance creation date',
                              }),
                            ),
                            'public-ip': Type.Optional(
                              Type.String({
                                format: 'ipv4',
                                description: 'Instance public IPv4 address',
                              }),
                            ),
                          },
                          { description: 'Instance' },
                        ),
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
      toStandardSchemaV1(
        Type.Object({
          'manager-id': Type.Optional(Type.String({ format: 'uuid' })),
          'manager-type': Type.Optional(Type.Literal('instance-pool')),
          'ip-address': Type.Optional(Type.String()),
          labels: Type.Optional(Type.String()),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create a Compute instance',
      operationId: 'create-instance',
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          'application-consistent-snapshot-enabled': Type.Optional(
            Type.Boolean({
              description: 'Enable application-consistent snapshot for the instance',
            }),
          ),
          'anti-affinity-groups': Type.Optional(
            Type.Array(AntiAffinityGroupRefSchema, {
              uniqueItems: true,
              description: 'Instance Anti-affinity Groups',
            }),
          ),
          'public-ip-assignment': Type.Optional(PublicIpAssignmentSchema),
          labels: Type.Optional(LabelsSchema),
          'auto-start': Type.Optional(
            Type.Boolean({ description: 'Start Instance on creation (default: true)' }),
          ),
          'security-groups': Type.Optional(
            Type.Array(SecurityGroupRefSchema, {
              uniqueItems: true,
              description: 'Instance Security Groups',
            }),
          ),
          name: Type.Optional(
            Type.String({ minLength: 1, maxLength: 255, description: 'Instance name' }),
          ),
          'instance-type': InstanceTypeRefSchema,
          template: TemplateRefSchema,
          'secureboot-enabled': Type.Optional(Type.Boolean({ description: 'Enable secure boot' })),
          'ssh-key': Type.Optional(SshKeyRefSchema),
          'user-data': Type.Optional(
            Type.String({
              minLength: 1,
              maxLength: 32768,
              description: 'Instance Cloud-init user-data (base64 encoded)',
            }),
          ),
          'tpm-enabled': Type.Optional(
            Type.Boolean({ description: 'Enable Trusted Platform Module (TPM)' }),
          ),
          'deploy-target': Type.Optional(DeployTargetRefSchema),
          'ipv6-enabled': Type.Optional(
            Type.Boolean({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' }),
          ),
          'disk-size': Type.Integer({
            minimum: 10,
            maximum: 51200,
            description: 'Instance disk size in GiB',
          }),
          'ssh-keys': Type.Optional(
            Type.Array(SshKeyRefSchema, { uniqueItems: true, description: 'Instance SSH Keys' }),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description:
        'This operation reverts the snapshot to the Compute instance volume, restoring stored data as it was at the time of the snapshot.\nThe Compute instance must be previously stopped.',
      summary: 'Revert a snapshot for an instance',
      operationId: 'revert-instance-to-snapshot',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ 'instance-id': Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ id: Type.String({ format: 'uuid', description: 'Snapshot ID' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
