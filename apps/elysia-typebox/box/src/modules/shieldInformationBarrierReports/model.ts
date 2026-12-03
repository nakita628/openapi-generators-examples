import { t, type UnwrapSchema } from 'elysia'

export const ShieldInformationBarrierReportsModel = {
  get_shield_information_barrier_reportsQuery: t.Object({
    shield_information_barrier_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_shield_information_barrier_reports_idParams: t.Object({
    shield_information_barrier_report_id: t.String(),
  }),
} as const

export type ShieldInformationBarrierReportsModel = {
  [k in keyof typeof ShieldInformationBarrierReportsModel]: UnwrapSchema<
    (typeof ShieldInformationBarrierReportsModel)[k]
  >
}
