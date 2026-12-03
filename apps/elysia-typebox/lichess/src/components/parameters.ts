import { t } from 'elysia'

export const AcceptPgnOrJsonParamsSchema = t.UnionEnum(
  ['application/x-chess-pgn', 'application/json'],
  { default: 'application/x-chess-pgn' },
)

export const AcceptPgnOrNdjsonParamsSchema = t.UnionEnum(
  ['application/x-chess-pgn', 'application/x-ndjson'],
  { default: 'application/x-chess-pgn' },
)

export const PatchQueryParamsSchema = t.Boolean()
