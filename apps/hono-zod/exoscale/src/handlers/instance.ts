import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
  .post('/instance/:id:create-snapshot', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/instance/:id:password', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/instance/:id:resize-disk',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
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
  .put('/instance/:id:reset-password', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/instance/:id:start',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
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
  .post('/instance/:id:enable-tpm', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/instance/:id:scale',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'json',
      z.object({ 'instance-type': InstanceTypeRefSchema.meta({ description: 'Instance Type' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/instance/:id:stop', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put('/instance/:id:add-protection', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/instance/:id/:field',
    sValidator('param', z.object({ id: z.uuid(), field: z.literal('labels') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:remove-protection',
    sValidator('param', z.object({ id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:reset',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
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
  .get('/instance/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/instance/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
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
  .delete('/instance/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .put('/instance/:id:reboot', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/instance',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ 'instance-id': z.uuid() })),
    sValidator('json', z.object({ id: z.uuid().meta({ description: 'Snapshot ID' }) })),
    (c) => { throw new Error('Not implemented') },
  )
