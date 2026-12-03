import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdminCreateRunnerSchema,
  AdminGetWebhookStatus200ResponseSchema,
  CreateRunnerResponseSchema,
  CreateUserSchema,
  DockerRegistrySchema,
  GpuTypeSchema,
  PaginatedAuditLogsSchema,
  RegionQuotaSchema,
  RunnerFullSchema,
  SandboxClassSchema,
  SandboxSchema,
  SnapshotDtoSchema,
  UserSchema,
  WebhookEventSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  getAdminRunners: t.procedure
    .input(type({ 'regionId?': 'string' }))
    .output(type(RunnerFullSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminRunners: t.procedure
    .input(AdminCreateRunnerSchema)
    .output(CreateRunnerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminRunnersId: t.procedure
    .input(type({ id: 'string' }))
    .output(RunnerFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRunnersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAdminRunnersIdScheduling: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminSandboxSandboxIdRecover: t.procedure
    .input(type({ sandboxId: 'string' }))
    .output(SandboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminUsers: t.procedure.input(CreateUserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminUsersIdRegenerateKeyPair: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminUsersId: t.procedure
    .input(type({ id: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminWebhooksOrganizationsOrganizationIdSend: t.procedure
    .input(
      type({
        organizationId: 'string',
        eventType: WebhookEventSchema.describe('The type of event being sent'),
        payload: type({}).describe('The payload data to send'),
        'eventId?': type('string').describe('Optional event ID for idempotency'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminWebhooksOrganizationsOrganizationIdMessagesMessageIdAttempts: t.procedure
    .input(type({ organizationId: 'string', messageId: 'string' }))
    .output(type(type({})).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminWebhooksStatus: t.procedure.output(AdminGetWebhookStatus200ResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminWebhooksOrganizationsOrganizationIdInitialize: t.procedure
    .input(type({ organizationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminDockerRegistryIdSetDefault: t.procedure
    .input(type({ id: 'string' }))
    .output(DockerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSnapshotsCanCleanupImage: t.procedure
    .input(type({ imageName: 'string' }))
    .output(type('boolean'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminSnapshotsIdGeneral: t.procedure
    .input(
      type({ id: 'string', general: type('boolean').describe('Whether the snapshot is general') }),
    )
    .output(SnapshotDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminAudit: t.procedure
    .input(
      type({
        'page?': 'number >= 1',
        'limit?': 'number >= 1 & number <= 200',
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'nextToken?': 'string',
      }),
    )
    .output(PaginatedAuditLogsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminOrganizationsOrganizationIdQuotaRegionId: t.procedure
    .input(
      type({
        organizationId: 'string',
        regionId: 'string',
        sandboxClass: SandboxClassSchema,
        totalCpuQuota: 'number',
        totalMemoryQuota: 'number',
        totalDiskQuota: 'number',
        totalGpuQuota: 'number',
        'allowedGpuTypes?': type(type(GpuTypeSchema).array()).or('null'),
        'maxCpuPerSandbox?': 'number | null',
        'maxMemoryPerSandbox?': 'number | null',
        'maxDiskPerSandbox?': 'number | null',
        'maxDiskPerNonEphemeralSandbox?': 'number | null',
        'maxCpuPerGpuSandbox?': 'number | null',
        'maxMemoryPerGpuSandbox?': 'number | null',
        'maxDiskPerGpuSandbox?': 'number | null',
      }),
    )
    .output(RegionQuotaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminOrganizationsOrganizationIdQuotaRegionId: t.procedure
    .input(
      type({
        organizationId: 'string',
        regionId: 'string',
        'sandboxClass?': SandboxClassSchema,
        totalCpuQuota: 'number | null',
        totalMemoryQuota: 'number | null',
        totalDiskQuota: 'number | null',
        totalGpuQuota: 'number | null',
        'allowedGpuTypes?': type(type(GpuTypeSchema).array()).or('null'),
        'maxCpuPerSandbox?': 'number | null',
        'maxMemoryPerSandbox?': 'number | null',
        'maxDiskPerSandbox?': 'number | null',
        'maxDiskPerNonEphemeralSandbox?': 'number | null',
        'maxCpuPerGpuSandbox?': 'number | null',
        'maxMemoryPerGpuSandbox?': 'number | null',
        'maxDiskPerGpuSandbox?': 'number | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass: t.procedure
    .input(type({ organizationId: 'string', regionId: 'string', sandboxClass: SandboxClassSchema }))
    .output(RegionQuotaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOrganizationsOrganizationIdQuotaRegionIdSandboxClass: t.procedure
    .input(type({ organizationId: 'string', regionId: 'string', sandboxClass: SandboxClassSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
