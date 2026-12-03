import { t } from 'elysia'

export const CursorSchema = t.String({ description: 'A scroll handle' })

export const ErrorSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  message: t.Optional(t.String()),
})

export const FieldSchema = t.String({ description: 'The name of a field' })

export const HitSchema = t.Object(
  {},
  { description: 'One item returned (object of fields and values)' },
)

export const OrganicResultSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({ minimum: 0, maximum: 10000, description: 'Number of results returned' }),
    ),
    items: t.Optional(t.Array(HitSchema)),
    total: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Approximate number of results meeting query',
      }),
    ),
  },
  { description: 'The result of a organic search request' },
)

export const ScrapeResultSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({ minimum: 0, maximum: 10000, description: 'Number of results returned' }),
    ),
    cursor: t.Optional(CursorSchema),
    items: t.Optional(t.Array(HitSchema)),
    previous: t.Optional(CursorSchema),
    total: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Total number of results from this cursor point',
      }),
    ),
  },
  { description: 'The result of a scrape request' },
)
