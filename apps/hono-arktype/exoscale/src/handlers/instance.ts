import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/instance/:id:password', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/instance/:id:resize-disk',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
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
  .put('/instance/:id:reset-password', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/instance/:id:start',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'rescue-profile?': type("'netboot-efi' | 'netboot'").describe(
          'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/instance/:id:enable-tpm', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/instance/:id:scale',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', type({ 'instance-type': InstanceTypeRefSchema.describe('Instance Type') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/instance/:id:stop', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put('/instance/:id:add-protection', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/instance/:id/:field',
    sValidator('param', type({ id: 'string.uuid', field: "'labels'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:remove-protection',
    sValidator('param', type({ id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/instance/:id:reset',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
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
  .get('/instance/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/instance/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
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
  .delete('/instance/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .put('/instance/:id:reboot', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/instance',
    sValidator(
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
    sValidator(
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
    sValidator('param', type({ 'instance-id': 'string.uuid' })),
    sValidator('json', type({ id: type('string.uuid').describe('Snapshot ID') })),
    (c) => { throw new Error('Not implemented') },
  )
