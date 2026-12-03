import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletequeuedreservedinstancesModel = {
  GET_DeleteQueuedReservedInstancesQuery: t.Object({
    DryRun: t.Optional(t.Boolean()),
    ReservedInstancesId: t.Array(t.String(), { minItems: 1, maxItems: 100 }),
    Action: t.Literal('DeleteQueuedReservedInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DeleteQueuedReservedInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DeleteQueuedReservedInstancesQuery: t.Object({
    Action: t.Literal('DeleteQueuedReservedInstances'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DeleteQueuedReservedInstancesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDeletequeuedreservedinstancesModel = {
  [k in keyof typeof ActionDeletequeuedreservedinstancesModel]: UnwrapSchema<
    (typeof ActionDeletequeuedreservedinstancesModel)[k]
  >
}
