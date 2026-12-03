import { t } from 'elysia'

export const GifIdParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
})

export const GifIdsParamsSchema = t.String()

export const LangParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 25,
})

export const OffsetParamsSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  default: 0,
})

export const QueryParamsSchema = t.String()

export const RatingParamsSchema = t.String()

export const TagParamsSchema = t.String()

export const TermParamsSchema = t.String()
