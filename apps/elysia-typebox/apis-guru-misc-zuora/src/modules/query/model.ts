import { t, type UnwrapSchema } from 'elysia'

export const QueryModel = {
  GET_DataQueryJobsQuery: t.Object({
    queryStatus: t.Optional(
      t.UnionEnum(['accepted', 'in_progress', 'completed', 'failed', 'cancelled'], {
        default: undefined,
      }),
    ),
    pageSize: t.Optional(t.Integer({ maximum: 100, default: 20 })),
  }),
  GET_DataQueryJobsHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  POST_DataQueryJobHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  GET_DataQueryJobParams: t.Object({
    'job-id': t.String({ format: 'uuid', minLength: 36, maxLength: 36 }),
  }),
  GET_DataQueryJobHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
  DELETE_DataQueryJobParams: t.Object({
    'job-id': t.String({ format: 'uuid', minLength: 64, maxLength: 64 }),
  }),
  DELETE_DataQueryJobHeaders: t.Object({
    authorization: t.String(),
    'zuora-entity-ids': t.Optional(t.String()),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
  }),
} as const

export type QueryModel = { [k in keyof typeof QueryModel]: UnwrapSchema<(typeof QueryModel)[k]> }
