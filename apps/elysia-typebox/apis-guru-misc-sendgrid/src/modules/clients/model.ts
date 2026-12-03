import { t, type UnwrapSchema } from 'elysia'
import { AdvancedStatsOpensSchema } from '../../components/schemas'

export const ClientsModel = {
  GETClientsStatsQuery: t.Object({
    start_date: t.String(),
    end_date: t.Optional(t.String()),
    aggregated_by: t.Optional(t.UnionEnum(['day', 'week', 'month'], { default: undefined })),
  }),
  GETClientsStatsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETClientsStatsResponse200: t.Array(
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
  GETClientsClientTypeStatsParams: t.Object({
    client_type: t.UnionEnum(['phone', 'tablet', 'webmail', 'desktop'], { default: undefined }),
  }),
  GETClientsClientTypeStatsQuery: t.Object({
    start_date: t.String(),
    end_date: t.Optional(t.String()),
    aggregated_by: t.Optional(t.UnionEnum(['day', 'week', 'month'], { default: undefined })),
  }),
  GETClientsClientTypeStatsHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETClientsClientTypeStatsResponse200: t.Array(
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

export type ClientsModel = {
  [k in keyof typeof ClientsModel]: UnwrapSchema<(typeof ClientsModel)[k]>
}
