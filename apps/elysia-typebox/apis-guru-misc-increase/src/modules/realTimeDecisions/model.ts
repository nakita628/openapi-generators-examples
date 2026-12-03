import { t, type UnwrapSchema } from 'elysia'

export const RealTimeDecisionsModel = {
  retrieve_a_real_time_decisionParams: t.Object({
    real_time_decision_id: t.String({ description: 'The identifier of the Real-Time Decision.' }),
  }),
  action_a_real_time_decisionParams: t.Object({
    real_time_decision_id: t.String({ description: 'The identifier of the Real-Time Decision.' }),
  }),
} as const

export type RealTimeDecisionsModel = {
  [k in keyof typeof RealTimeDecisionsModel]: UnwrapSchema<(typeof RealTimeDecisionsModel)[k]>
}
