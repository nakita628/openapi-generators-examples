import { t, type UnwrapSchema } from 'elysia'
import { AdvancedStatsOpensSchema } from '../../components/schemas'

export const DevicesModel = {
  GETDevicesStatsQuery: t.Object({
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    aggregated_by: t.Optional(t.UnionEnum(['day', 'week', 'month'], { default: undefined })),
    start_date: t.String(),
    end_date: t.Optional(t.String()),
  }),
  GETDevicesStatsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETDevicesStatsResponse200: t.Array(
    t.Object({
      date: t.Optional(t.String({ description: 'The date that the statistics were gathered.' })),
      stats: t.Optional(
        t.Array(
          t.Object({
            metrics: t.Optional(AdvancedStatsOpensSchema),
            name: t.Optional(t.String({ description: 'The name of the specific segmentation.' })),
            type: t.Optional(t.String({ description: 'The type of segmentation.' })),
          }),
          { description: 'The list of statistics.' },
        ),
      ),
    }),
  ),
} as const

export type DevicesModel = {
  [k in keyof typeof DevicesModel]: UnwrapSchema<(typeof DevicesModel)[k]>
}
