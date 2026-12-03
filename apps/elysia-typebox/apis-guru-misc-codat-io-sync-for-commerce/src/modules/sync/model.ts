import { t, type UnwrapSchema } from 'elysia'

export const SyncModel = {
  updateVisibleAccountsSyncFlowParams: t.Object({ commerceKey: t.String({ format: 'uuid' }) }),
} as const

export type SyncModel = { [k in keyof typeof SyncModel]: UnwrapSchema<(typeof SyncModel)[k]> }
