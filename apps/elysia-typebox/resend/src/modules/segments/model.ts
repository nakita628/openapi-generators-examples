import { t, type UnwrapSchema } from 'elysia'

export const SegmentsModel = {
  segmentsListQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  segmentsGetParams: t.Object({ id: t.String() }),
  segmentsRemoveParams: t.Object({ id: t.String() }),
  segmentsUpdateParams: t.Object({ id: t.String() }),
  segmentsListContactsParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  segmentsListContactsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
} as const

export type SegmentsModel = {
  [k in keyof typeof SegmentsModel]: UnwrapSchema<(typeof SegmentsModel)[k]>
}
