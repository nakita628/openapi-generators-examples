import { t, type UnwrapSchema } from 'elysia'

export const TriggersModel = {
  updateTriggerParams: t.Object({ trigger: t.String() }),
  deleteTriggerParams: t.Object({ trigger: t.String() }),
} as const

export type TriggersModel = {
  [k in keyof typeof TriggersModel]: UnwrapSchema<(typeof TriggersModel)[k]>
}
