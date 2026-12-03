import { t, type UnwrapSchema } from 'elysia'

export const IndexerModel = {
  clearIndexParams: t.Object({
    idx_name: t.UnionEnum(['JobIndex', 'ServiceLogIndex'], { default: undefined }),
  }),
  getIndexStorageSizesResponse200: t.Object({
    job_index: t.Optional(
      t.Object({
        disk_size_bytes: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
        s3_size_bytes: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
      }),
    ),
    service_log_index: t.Optional(
      t.Object({
        disk_size_bytes: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
        s3_size_bytes: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
      }),
    ),
  }),
  getIndexerStatusResponse200: t.Object({
    job_indexer: t.Optional(
      t.Object({
        is_alive: t.Optional(t.Boolean()),
        state: t.Optional(
          t.UnionEnum(['running', 'stale', 'never_started'], { default: undefined }),
        ),
        last_locked_at: t.Optional(t.Union([t.Date(), t.Null()])),
        owner: t.Optional(t.Union([t.String(), t.Null()])),
        storage: t.Optional(
          t.Object({
            disk_size_bytes: t.Optional(
              t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
            ),
            s3_size_bytes: t.Optional(
              t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
            ),
          }),
        ),
      }),
    ),
    log_indexer: t.Optional(
      t.Object({
        is_alive: t.Optional(t.Boolean()),
        state: t.Optional(
          t.UnionEnum(['running', 'stale', 'never_started'], { default: undefined }),
        ),
        last_locked_at: t.Optional(t.Union([t.Date(), t.Null()])),
        owner: t.Optional(t.Union([t.String(), t.Null()])),
        storage: t.Optional(
          t.Object({
            disk_size_bytes: t.Optional(
              t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
            ),
            s3_size_bytes: t.Optional(
              t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
            ),
          }),
        ),
      }),
    ),
  }),
} as const

export type IndexerModel = {
  [k in keyof typeof IndexerModel]: UnwrapSchema<(typeof IndexerModel)[k]>
}
