import { t, type UnwrapSchema } from 'elysia'

export const MaintenanceModel = {
  listMaintenanceQuery: t.Object({
    resourceId: t.Optional(
      t.Array(
        t.String({
          description:
            'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
        }),
      ),
    ),
    ownerId: t.Optional(t.Array(t.String())),
    state: t.Optional(
      t.Array(
        t.UnionEnum(
          ['scheduled', 'in_progress', 'user_fix_required', 'cancelled', 'succeeded', 'failed'],
          { default: undefined },
        ),
      ),
    ),
  }),
  listMaintenanceResponse200: t.Array(t.Unknown()),
  retrieveMaintenanceParams: t.Object({
    maintenanceRunID: t.String({
      pattern: '^mrn-[0-9a-z]{20}$',
      example: 'mrn-cph1rs3idesc73a2b2mg',
    }),
  }),
  retrieveMaintenanceResponse200: t.Object({
    id: t.Unknown(),
    type: t.String(),
    scheduledAt: t.Date(),
    pendingMaintenanceBy: t.Optional(
      t.Date({
        description:
          'If present, the maintenance run cannot be scheduled for later than this date-time.',
      }),
    ),
    state: t.Unknown(),
    resourceId: t.Unknown(),
  }),
  updateMaintenanceBody: t.Object({
    scheduledAt: t.Optional(
      t.Date({
        description:
          'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
      }),
    ),
  }),
} as const

export type MaintenanceModel = {
  [k in keyof typeof MaintenanceModel]: UnwrapSchema<(typeof MaintenanceModel)[k]>
}
