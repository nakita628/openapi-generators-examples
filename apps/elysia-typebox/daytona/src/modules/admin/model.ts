import { t, type UnwrapSchema } from 'elysia'
import { RunnerFullSchema } from '../../components/schemas'

export const AdminModel = {
  adminListRunnersQuery: t.Object({ regionId: t.Optional(t.String()) }),
  adminListRunnersResponse200: t.Array(RunnerFullSchema),
  adminGetRunnerByIdParams: t.Object({ id: t.String() }),
  adminDeleteRunnerParams: t.Object({ id: t.String() }),
  adminUpdateRunnerSchedulingParams: t.Object({ id: t.String() }),
  adminRecoverSandboxParams: t.Object({ sandboxId: t.String() }),
  adminRegenerateKeyPairParams: t.Object({ id: t.String() }),
  adminGetUserParams: t.Object({ id: t.String() }),
  adminSendWebhookParams: t.Object({ organizationId: t.String() }),
  adminGetMessageAttemptsParams: t.Object({ organizationId: t.String(), messageId: t.String() }),
  adminGetMessageAttemptsResponse200: t.Array(t.Object({})),
  adminInitializeWebhooksParams: t.Object({ organizationId: t.String() }),
  adminSetDefaultRegistryParams: t.Object({ id: t.String() }),
  adminCanCleanupImageQuery: t.Object({ imageName: t.String() }),
  adminCanCleanupImageResponse200: t.Boolean(),
  adminSetSnapshotGeneralStatusParams: t.Object({ id: t.String() }),
  adminGetAllAuditLogsQuery: t.Object({
    page: t.Optional(t.Number({ minimum: 1, default: 1 })),
    limit: t.Optional(t.Number({ minimum: 1, maximum: 200, default: 100 })),
    from: t.Optional(t.Date()),
    to: t.Optional(t.Date()),
    nextToken: t.Optional(t.String()),
  }),
  adminCreateOrganizationRegionQuotaParams: t.Object({
    organizationId: t.String(),
    regionId: t.String(),
  }),
  adminUpdateOrganizationRegionQuotaParams: t.Object({
    organizationId: t.String(),
    regionId: t.String(),
  }),
  adminGetOrganizationRegionQuotaParams: t.Object({
    organizationId: t.String(),
    regionId: t.String(),
    sandboxClass: t.UnionEnum(['linux-vm', 'container', 'android', 'windows'], {
      default: undefined,
    }),
  }),
  adminDeleteOrganizationRegionQuotaParams: t.Object({
    organizationId: t.String(),
    regionId: t.String(),
    sandboxClass: t.UnionEnum(['linux-vm', 'container', 'android', 'windows'], {
      default: undefined,
    }),
  }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
