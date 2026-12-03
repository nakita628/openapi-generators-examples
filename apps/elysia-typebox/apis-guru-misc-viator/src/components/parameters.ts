import { t } from 'elysia'

export const AcceptLanguageParamsSchema = t.String({ example: 'en-US' })

export const CodeParamsSchema = t.String()

export const CurrencyCodeParamsSchema = t.String()

export const DestIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const ProductCodeParamsSchema = t.String()

export const ShowUnavailableParamsSchema = t.Boolean()

export const SortOrderREVIEWParamsSchema = t.UnionEnum(
  ['REVIEW_RATING_A', 'REVIEW_RATING_D', 'REVIEW_RATING_SUBMISSION_DATE_D'],
  { default: undefined },
)

export const TopXParamsSchema = t.String()
