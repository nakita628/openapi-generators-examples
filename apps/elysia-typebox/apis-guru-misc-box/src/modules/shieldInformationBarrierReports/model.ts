import { t, type UnwrapSchema } from 'elysia'
import { ShieldInformationBarrierReportSchema } from '../../components/schemas'

export const ShieldInformationBarrierReportsModel = {
  get_shield_information_barrier_reportsQuery: t.Object({
    shield_information_barrier_id: t.String(),
    marker: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
  }),
  get_shield_information_barrier_reportsResponse200: t.Object({
    entries: t.Optional(
      t.Array(ShieldInformationBarrierReportSchema, {
        description: 'A list of shield barrier reports.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1000,
        description:
          'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that\nvalue exceeded the maximum value\nallowed. The maximum value varies by API.',
      }),
    ),
    next_marker: t.Optional(
      t.String({
        example: 'JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii',
        description: 'The marker for the start of the next page of results.',
      }),
    ),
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
