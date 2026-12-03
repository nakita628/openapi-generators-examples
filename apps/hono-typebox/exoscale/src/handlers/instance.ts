import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AntiAffinityGroupRefSchema,
  TemplateRefSchema,
  PublicIpAssignmentSchema,
  LabelsSchema,
  SshKeyRefSchema,
  SecurityGroupRefSchema,
  DeployTargetRefSchema,
  InstanceTypeRefSchema,
} from '../components'

export const instanceHandler = new Hono()
  .post(
    '/instance/:id:create-snapshot',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:id:password',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:resize-disk',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        'disk-size': Type.Integer({
          minimum: 10,
          maximum: 51200,
          description: 'Instance disk size in GiB',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:reset-password',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:start',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        'rescue-profile': Type.Optional(
          Type.Union([Type.Literal('netboot-efi'), Type.Literal('netboot')], {
            description:
              'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:id:enable-tpm',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:scale',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', Type.Object({ 'instance-type': InstanceTypeRefSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:stop',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:add-protection',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:id/:field',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ format: 'uuid' }), field: Type.Literal('labels') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:remove-protection',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:reset',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        template: Type.Optional(TemplateRefSchema),
        'disk-size': Type.Optional(
          Type.Integer({ minimum: 10, maximum: 51200, description: 'Instance disk size in GiB' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/instance/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:reboot',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/instance',
    tbValidator(
      'query',
      Type.Object({
        'manager-id': Type.Optional(Type.String({ format: 'uuid' })),
        'manager-type': Type.Optional(Type.Literal('instance-pool')),
        'ip-address': Type.Optional(Type.String()),
        labels: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance',
    tbValidator(
      'json',
      Type.Object({
        'application-consistent-snapshot-enabled': Type.Optional(
          Type.Boolean({ description: 'Enable application-consistent snapshot for the instance' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/instance/:instance-id:revert-snapshot',
    tbValidator('param', Type.Object({ 'instance-id': Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({ id: Type.String({ format: 'uuid', description: 'Snapshot ID' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
