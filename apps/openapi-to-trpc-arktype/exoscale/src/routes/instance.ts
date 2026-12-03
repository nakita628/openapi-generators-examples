import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AntiAffinityGroupRefSchema,
  DeployTargetRefSchema,
  InstancePasswordSchema,
  InstanceSchema,
  InstanceStateSchema,
  InstanceTypeRefSchema,
  InstanceTypeSchema,
  LabelsSchema,
  ManagerSchema,
  OperationSchema,
  PublicIpAssignmentSchema,
  SecurityGroupRefSchema,
  SecurityGroupSchema,
  SshKeyRefSchema,
  SshKeySchema,
  TemplateRefSchema,
  TemplateSchema,
} from '../components'

const t = initTRPC.create()

export const instanceRouter = t.router({
  postInstanceIdCreateSnapshot: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceIdPassword: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(InstancePasswordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdResizeDisk: t.procedure
    .input(
      type({
        id: 'string.uuid',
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
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdResetPassword: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdStart: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'rescue-profile?': type("'netboot-efi' | 'netboot'").describe(
          'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceIdEnableTpm: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdScale: t.procedure
    .input(
      type({ id: 'string.uuid', 'instance-type': InstanceTypeRefSchema.describe('Instance Type') }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdStop: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdAddProtection: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceIdField: t.procedure
    .input(type({ id: 'string.uuid', field: "'labels'" }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdRemoveProtection: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdReset: t.procedure
    .input(
      type({
        id: 'string.uuid',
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
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(InstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceId: t.procedure
    .input(
      type({
        id: 'string.uuid',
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
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdReboot: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstance: t.procedure
    .input(
      type({
        'manager-id?': 'string.uuid',
        'manager-type?': "'instance-pool'",
        'ip-address?': 'string',
        'labels?': 'string',
      }),
    )
    .output(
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
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstance: t.procedure
    .input(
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
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceInstanceIdRevertSnapshot: t.procedure
    .input(type({ 'instance-id': 'string.uuid', id: type('string.uuid').describe('Snapshot ID') }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
