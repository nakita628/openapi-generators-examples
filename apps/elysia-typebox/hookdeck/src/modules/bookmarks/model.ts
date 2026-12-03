import { t, type UnwrapSchema } from 'elysia'
import { OperatorsSchema } from '../../components/schemas'

export const BookmarksModel = {
  getBookmarksQuery: t.Object({
    id: t.Optional(
      t.Union(
        [
          t.String({ maxLength: 255, description: 'Bookmark ID' }),
          t.Array(t.String({ maxLength: 255, description: 'Bookmark ID' })),
        ],
        { description: 'Filter by bookmark IDs' },
      ),
    ),
    name: t.Optional(
      t.Union(
        [
          t.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155, description: 'Bookmark name' }),
          t.Array(
            t.String({ pattern: '^[A-z0-9-_]+$', maxLength: 155, description: 'Bookmark name' }),
          ),
        ],
        { description: 'Filter by bookmark name' },
      ),
    ),
    webhook_id: t.Optional(
      t.Union(
        [
          t.String({ maxLength: 255, description: 'Connection ID' }),
          t.Array(t.String({ maxLength: 255, description: 'Connection ID' })),
        ],
        { description: 'Filter by associated connection ID' },
      ),
    ),
    event_data_id: t.Optional(
      t.Union(
        [
          t.String({ maxLength: 255, description: 'Event Data ID' }),
          t.Array(t.String({ maxLength: 255, description: 'Event Data ID' })),
        ],
        { description: 'Filter by associated event data ID' },
      ),
    ),
    label: t.Optional(
      t.Union(
        [
          t.String({ maxLength: 255, description: 'Bookmark label' }),
          t.Array(t.String({ maxLength: 255, description: 'Bookmark label' })),
        ],
        { description: 'Filter by label' },
      ),
    ),
    last_used_at: t.Optional(
      t.Union([t.Union([t.Date({ description: 'Last used date' }), t.Null()]), OperatorsSchema], {
        description: 'Filter by last used date',
      }),
    ),
    order_by: t.Optional(
      t.Union(
        [t.Literal('created_at'), t.Array(t.Literal('created_at'), { minItems: 2, maxItems: 2 })],
        { description: 'Sort key(s)' },
      ),
    ),
    dir: t.Optional(
      t.Union(
        [
          t.UnionEnum(['asc', 'desc'], { default: undefined }),
          t.Array(t.UnionEnum(['asc', 'desc'], { default: undefined }), {
            minItems: 2,
            maxItems: 2,
          }),
        ],
        { description: 'Sort direction(s)' },
      ),
    ),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 255, description: 'Result set size' })),
    next: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the next set of results',
      }),
    ),
    prev: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The ID to provide in the query to get the previous set of results',
      }),
    ),
  }),
  createBookmarkBody: t.Object(
    {
      event_data_id: t.String({ maxLength: 255, description: 'ID of the event data to bookmark' }),
      webhook_id: t.String({ maxLength: 255, description: 'ID of the associated connection' }),
      label: t.String({ maxLength: 255, description: 'Descriptive name of the bookmark' }),
      name: t.Optional(
        t.String({
          pattern: '^[A-z0-9-_]+$',
          maxLength: 155,
          description: 'A unique, human-friendly name for the bookmark',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  getBookmarkParams: t.Object({ id: t.String({ description: 'Bookmark ID' }) }),
  updateBookmarkParams: t.Object({ id: t.String({ description: 'Bookmark ID' }) }),
  updateBookmarkBody: t.Object(
    {
      event_data_id: t.Optional(
        t.String({ maxLength: 255, description: 'ID of the event data to bookmark' }),
      ),
      webhook_id: t.Optional(
        t.String({ maxLength: 255, description: 'ID of the associated connection' }),
      ),
      label: t.Optional(
        t.String({ maxLength: 255, description: 'Descriptive name of the bookmark' }),
      ),
      name: t.Optional(
        t.String({
          pattern: '^[A-z0-9-_]+$',
          maxLength: 155,
          description: 'A unique, human-friendly name for the bookmark',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  deleteBookmarkParams: t.Object({ id: t.String({ description: 'Bookmark ID' }) }),
  getBookmarkRawBodyParams: t.Object({ id: t.String({ description: 'Bookmark ID' }) }),
  triggerBookmarkParams: t.Object({ id: t.String({ description: 'Bookmark ID' }) }),
  triggerBookmarkBody: t.Object(
    {
      target: t.Optional(
        t.UnionEnum(['http', 'cli'], { description: 'Bookmark target', default: undefined }),
      ),
    },
    { additionalProperties: false },
  ),
} as const

export type BookmarksModel = {
  [k in keyof typeof BookmarksModel]: UnwrapSchema<(typeof BookmarksModel)[k]>
}
