import { t, type UnwrapSchema } from 'elysia'

export const ActionApplypendingmaintenanceactionModel = {
  GET_ApplyPendingMaintenanceActionQuery: t.Object({
    ResourceIdentifier: t.String(),
    ApplyAction: t.String(),
    OptInType: t.String(),
    Action: t.Literal('ApplyPendingMaintenanceAction'),
    Version: t.Literal('2014-10-31'),
  }),
  GET_ApplyPendingMaintenanceActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ApplyPendingMaintenanceActionQuery: t.Object({
    Action: t.Literal('ApplyPendingMaintenanceAction'),
    Version: t.Literal('2014-10-31'),
  }),
  POST_ApplyPendingMaintenanceActionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionApplypendingmaintenanceactionModel = {
  [k in keyof typeof ActionApplypendingmaintenanceactionModel]: UnwrapSchema<
    (typeof ActionApplypendingmaintenanceactionModel)[k]
  >
}
