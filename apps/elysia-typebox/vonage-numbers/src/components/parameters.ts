import { t } from 'elysia'
import { CountrySchema } from './schemas'

export const ApplicationIdParamsSchema = t.String()

export const CountryParamsSchema = CountrySchema

export const HasApplicationParamsSchema = t.Boolean()

export const IndexParamsSchema = t.Integer({ maximum: 9007199254740991, default: 1 })

export const MsisdnParamsSchema = t.String()

export const PatternParamsSchema = t.String()

export const SearchPatternParamsSchema = t.UnionEnum([0, 1, 2], { default: 0 })

export const SizeParamsSchema = t.Integer({ maximum: 100, default: 10 })

export const TypeParamsSchema = t.UnionEnum(['landline', 'mobile-lvn', 'landline-toll-free'], {
  default: undefined,
})
