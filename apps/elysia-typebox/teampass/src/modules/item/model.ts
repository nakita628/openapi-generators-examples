import { t, type UnwrapSchema } from 'elysia'
import { ItemSchema, ItemSummarySchema } from '../../components/schemas'

export const ItemModel = {
  itemGetQuery: t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    label: t.Optional(t.String()),
    description: t.Optional(t.String()),
    like: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('0'), t.Literal('1')]),
            t.UnionEnum([0, 1], { default: undefined }),
          ]),
        )
        .Decode((v): 0 | 1 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 500 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  itemGetResponse200: t.Array(ItemSchema),
  itemInFoldersQuery: t.Object({
    folders: t.String(),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 500 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  itemInFoldersResponse200: t.Array(ItemSchema),
  itemFindByUrlQuery: t.Object({ url: t.String() }),
  itemFindByUrlResponse200: t.Array(ItemSummarySchema),
  itemGetOtpQuery: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  itemGetOtpResponse200: t.Object({
    otp_code: t.Optional(t.String()),
    expires_in: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    item_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    algorithm: t.Optional(t.UnionEnum(['sha1', 'sha256', 'sha512'], { default: undefined })),
    digits: t.Optional(t.UnionEnum([6, 8], { default: undefined })),
    period: t.Optional(t.Integer({ minimum: 1, maximum: 86400 })),
  }),
  itemChangesQuery: t.Object({
    since: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 1000, default: 200 })),
  }),
  itemChangesResponse200: t.Object({
    cursor: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Cursor to store and send as `since` on the next call.',
      }),
    ),
    has_more: t.Optional(
      t.Boolean({ description: 'More changes are waiting: call again with the returned cursor.' }),
    ),
    full_sync_required: t.Optional(
      t.Boolean({
        description:
          'The cursor cannot be served. Rebuild the cache and adopt the returned cursor.',
      }),
    ),
    changed: t.Optional(t.Array(ItemSchema)),
    removed: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          revision: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          revision_changed_at: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Unix UTC timestamp in seconds of the winning journal revision.',
            }),
          ),
          reason: t.Optional(
            t.UnionEnum(['deleted', 'purged', 'out_of_scope'], {
              description:
                'deleted: soft deleted. purged: permanently removed. out_of_scope: still exists but no longer readable by the caller.',
              default: undefined,
            }),
          ),
        }),
      ),
    ),
  }),
  itemAllTagsResponse200: t.Array(t.String()),
  itemCreateHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ pattern: '^[!-~]+$', minLength: 1, maxLength: 128 })),
  }),
  itemUpdateResponse200: t.Object({
    error: t.Optional(t.Boolean()),
    message: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    revision: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Revision of the item after the update',
      }),
    ),
    revision_changed_at: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Unix UTC timestamp in seconds paired with the returned revision; null when the date is unknown.',
        }),
        t.Null(),
      ]),
    ),
  }),
  itemDeleteQuery: t.Object({
    id: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
    revision: t.Optional(t.Integer({ minimum: 0, maximum: 4294967295 })),
  }),
  itemDeleteHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ pattern: '^[!-~]+$', minLength: 1, maxLength: 128 })),
  }),
  itemDeleteResponse200: t.Object({
    error: t.Optional(t.Boolean()),
    message: t.Optional(t.String()),
    item_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    revision: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Deletion revision exposed by item/changes',
      }),
    ),
    revision_changed_at: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Unix UTC timestamp paired with the deletion revision',
        }),
        t.Null(),
      ]),
    ),
  }),
} as const

export type ItemModel = { [k in keyof typeof ItemModel]: UnwrapSchema<(typeof ItemModel)[k]> }
