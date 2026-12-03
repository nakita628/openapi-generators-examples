import { t, type UnwrapSchema } from 'elysia'

export const SegmentsModel = {
  segmentAnalyticsQuery: t.Object({
    segment_id: t.Optional(t.String({ example: '{{segment_identifier}}' })),
    length: t.Optional(t.String({ example: '14' })),
    ending_at: t.Optional(t.String({ example: '2018-06-27T23:59:59-5:00' })),
  }),
  segmentDetailsQuery: t.Object({
    segment_id: t.Optional(t.String({ example: '{{segment_identifier}}' })),
  }),
  segmentListQuery: t.Object({
    page: t.Optional(t.String({ example: '1' })),
    sort_direction: t.Optional(t.String({ example: 'desc' })),
  }),
} as const

export type SegmentsModel = {
  [k in keyof typeof SegmentsModel]: UnwrapSchema<(typeof SegmentsModel)[k]>
}
