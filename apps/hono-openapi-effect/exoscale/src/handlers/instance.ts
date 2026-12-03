import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create a Snapshot of a Compute instance',
      operationId: 'create-snapshot',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InstancePasswordSchema)),
            },
          },
        },
      },
      description:
        'Reveal the password used during instance creation or the latest password reset.\n            This is only available for VMs created against templates having the `password-enabled`\n            property set to `true`.\n\n            Passwords are transiently stored for at most 24 hours and intended to be retrieved shortly after\n            creation or resets.',
      summary: 'Reveal the password used during instance creation or the latest password reset.',
      operationId: 'reveal-instance-password',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description:
        "This operation resizes a Compute instance's disk volume. Note: the disk can only grow, cannot be shrunk.",
      summary: 'Resize a Compute instance disk',
      operationId: 'resize-instance-disk',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'disk-size': Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(10n),
              Schema.isLessThanOrEqualToBigInt(51200n),
            )
            .annotate({ description: 'Instance disk size in GiB' }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Reset a compute instance password',
      operationId: 'reset-instance-password',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description:
        'This operation starts a virtual machine, potentially using a rescue profile if specified',
      summary: 'Start a Compute instance',
      operationId: 'start-instance',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'rescue-profile': Schema.optionalKey(
            Schema.Literals(['netboot-efi', 'netboot']).annotate({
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Enable tpm for the instance.',
      operationId: 'enable-tpm',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description:
        "This operation changes the Compute instance's type. Note: the new Instance Type must be within the same family (e.g. a standard instance cannot be scaled to gpu2 or storage).",
      summary: 'Scale a Compute instance to a new Instance Type',
      operationId: 'scale-instance',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'instance-type': InstanceTypeRefSchema.annotate({ description: 'Instance Type' }),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Stop a Compute instance',
      operationId: 'stop-instance',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Set instance destruction protection',
      operationId: 'add-instance-protection',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Reset Instance field',
      operationId: 'reset-instance-field',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          field: Schema.Literal('labels'),
        }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Remove instance destruction protection',
      operationId: 'remove-instance-protection',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description:
        'This operation re-installs a Compute instance to a base template. If target template is provided it will be used to recreated instance from. Warning: the operation wipes all data stored on the disk.',
      summary: 'Reset a Compute instance to a base/target template',
      operationId: 'reset-instance',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template: Schema.optionalKey(
            TemplateRefSchema.annotate({ description: 'Template to recreate Instance from' }),
          ),
          'disk-size': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(10n),
                Schema.isLessThanOrEqualToBigInt(51200n),
              )
              .annotate({ description: 'Instance disk size in GiB' }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(InstanceSchema)) },
          },
        },
      },
      description: '',
      summary: 'Retrieve Compute instance details',
      operationId: 'get-instance',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Update a Compute instance',
      operationId: 'update-instance',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Instance name' }),
          ),
          'user-data': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32768, {
                expected: 'a string of at most 32768 characters',
              }),
            ).annotate({ description: 'Instance Cloud-init user-data (base64 encoded)' }),
          ),
          'public-ip-assignment': Schema.optionalKey(
            PublicIpAssignmentSchema.annotate({ description: 'Assign public IP to the Instance' }),
          ),
          labels: Schema.optionalKey(
            Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
          ),
          'application-consistent-snapshot-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Delete a Compute instance',
      operationId: 'delete-instance',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Reboot a Compute instance',
      operationId: 'reboot-instance',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    instances: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          'public-ip-assignment': Schema.optionalKey(
                            PublicIpAssignmentSchema.annotate({
                              description: 'Instance public IP assignment',
                            }),
                          ),
                          labels: Schema.optionalKey(
                            LabelsSchema.annotate({ description: 'Resource labels' }),
                          ),
                          'security-groups': Schema.optionalKey(
                            Schema.Array(SecurityGroupSchema).annotate({
                              description: 'Instance Security Groups',
                            }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 255, {
                                expected: 'a string of at most 255 characters',
                              }),
                            ).annotate({ description: 'Instance name' }),
                          ),
                          'instance-type': Schema.optionalKey(
                            InstanceTypeSchema.annotate({ description: 'Instance Type' }),
                          ),
                          'private-networks': Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                id: Schema.optionalKey(
                                  Schema.String.check(Schema.isUUID()).annotate({
                                    description: 'Private Network ID',
                                  }),
                                ),
                                'mac-address': Schema.optionalKey(
                                  Schema.String.annotate({
                                    description: 'Private Network MAC address',
                                  }),
                                ),
                              }).annotate({ description: 'Private Network' }),
                            ).annotate({ description: 'Instance Private Networks' }),
                          ),
                          template: Schema.optionalKey(
                            TemplateSchema.annotate({ description: 'Instance Template' }),
                          ),
                          state: Schema.optionalKey(
                            InstanceStateSchema.annotate({ description: 'Instance state' }),
                          ),
                          'ssh-key': Schema.optionalKey(
                            SshKeySchema.annotate({ description: 'Instance SSH Key' }),
                          ),
                          'mac-address': Schema.optionalKey(
                            Schema.String.annotate({ description: 'Instance MAC address' }),
                          ),
                          manager: Schema.optionalKey(
                            ManagerSchema.annotate({ description: 'Instance manager' }),
                          ),
                          'ipv6-address': Schema.optionalKey(
                            Schema.String.annotate({ description: 'Instance IPv6 address' }),
                          ),
                          id: Schema.optionalKey(
                            Schema.String.check(Schema.isUUID()).annotate({
                              description: 'Instance ID',
                            }),
                          ),
                          'ssh-keys': Schema.optionalKey(
                            Schema.Array(SshKeySchema).annotate({
                              description: 'Instance SSH Keys',
                            }),
                          ),
                          'created-at': Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({ description: 'Instance creation date' }),
                          ),
                          'public-ip': Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
                              ),
                            ).annotate({ description: 'Instance public IPv4 address' }),
                          ),
                        }).annotate({ description: 'Instance' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'manager-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'manager-type': Schema.optionalKey(Schema.Literal('instance-pool')),
          'ip-address': Schema.optionalKey(Schema.String),
          labels: Schema.optionalKey(Schema.String),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
          },
        },
      },
      description: '',
      summary: 'Create a Compute instance',
      operationId: 'create-instance',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-consistent-snapshot-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable application-consistent snapshot for the instance',
            }),
          ),
          'anti-affinity-groups': Schema.optionalKey(
            Schema.Array(AntiAffinityGroupRefSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Instance Anti-affinity Groups' }),
          ),
          'public-ip-assignment': Schema.optionalKey(
            PublicIpAssignmentSchema.annotate({ description: 'Assign public IP to the Instance' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
          'auto-start': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Start Instance on creation (default: true)' }),
          ),
          'security-groups': Schema.optionalKey(
            Schema.Array(SecurityGroupRefSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Instance Security Groups' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Instance name' }),
          ),
          'instance-type': InstanceTypeRefSchema.annotate({ description: 'Instance Type' }),
          template: TemplateRefSchema.annotate({ description: 'Instance Template' }),
          'secureboot-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable secure boot' }),
          ),
          'ssh-key': Schema.optionalKey(
            SshKeyRefSchema.annotate({
              description: 'Instance SSH Key',
              jsonSchemaDeprecated: true,
            }),
          ),
          'user-data': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32768, {
                expected: 'a string of at most 32768 characters',
              }),
            ).annotate({ description: 'Instance Cloud-init user-data (base64 encoded)' }),
          ),
          'tpm-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable Trusted Platform Module (TPM)' }),
          ),
          'deploy-target': Schema.optionalKey(
            DeployTargetRefSchema.annotate({ description: 'Instance Deploy Target' }),
          ),
          'ipv6-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
            }),
          ),
          'disk-size': Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(10n),
              Schema.isLessThanOrEqualToBigInt(51200n),
            )
            .annotate({ description: 'Instance disk size in GiB' }),
          'ssh-keys': Schema.optionalKey(
            Schema.Array(SshKeyRefSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Instance SSH Keys' }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'instance-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Snapshot ID' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
