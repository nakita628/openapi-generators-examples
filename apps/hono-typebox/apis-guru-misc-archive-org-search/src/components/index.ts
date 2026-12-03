import { Type, Codec, type Static } from 'typebox'

export const CursorSchema = Type.String({ description: 'A scroll handle' })

export type Cursor = Static<typeof CursorSchema>

export const ErrorSchema = Type.Object({
  code: Type.Optional(Type.Integer()),
  message: Type.Optional(Type.String()),
})

export type Error = Static<typeof ErrorSchema>

export const FieldSchema = Type.String({ description: 'The name of a field' })

export type Field = Static<typeof FieldSchema>

export const HitSchema = Type.Object(
  {},
  { description: 'One item returned (object of fields and values)' },
)

export type Hit = Static<typeof HitSchema>

export const OrganicResultSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 10000, description: 'Number of results returned' }),
    ),
    items: Type.Optional(Type.Array(HitSchema)),
    total: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Approximate number of results meeting query' }),
    ),
  },
  { description: 'The result of a organic search request' },
)

export type OrganicResult = Static<typeof OrganicResultSchema>

export const ScrapeResultSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ minimum: 0, maximum: 10000, description: 'Number of results returned' }),
    ),
    cursor: Type.Optional(CursorSchema),
    items: Type.Optional(Type.Array(HitSchema)),
    previous: Type.Optional(CursorSchema),
    total: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Total number of results from this cursor point' }),
    ),
  },
  { description: 'The result of a scrape request' },
)

export type ScrapeResult = Static<typeof ScrapeResultSchema>

export const CallbackParamsSchema = Type.String()
export const CursorParamsSchema = Type.String()
export const FieldParamsSchema = Type.Optional(
  Type.String({ minLength: 1, maxLength: 250, default: 'identifier' }),
)
export const QueryParamsSchema = Type.String()
export const SizeParamsSchema = Type.Optional(
  Codec(
    Type.Refine(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1000' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 10,
        () => 'must be >= 10',
      ),
      (value) => Number(value) <= 10000,
      () => 'must be <= 10000',
    ),
  )
    .Decode((value) => Number(value))
    .Encode((value) => String(value)),
)
export const SortParamsSchema = Type.String({ minLength: 5, maxLength: 250 })
export const TotalOnlyParamsSchema = Type.Optional(
  Codec(
    Type.String({
      pattern:
        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      default: 'false',
    }),
  )
    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
    .Encode((value) => (value ? 'true' : 'false')),
)
