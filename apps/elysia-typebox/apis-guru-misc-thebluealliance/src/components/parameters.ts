import { t } from 'elysia'

export const IfNoneMatchParamsSchema = t.String()

export const DistrictKeyParamsSchema = t.String()

export const EventKeyParamsSchema = t.String()

export const MatchKeyParamsSchema = t.String()

export const MediaTagParamsSchema = t.String()

export const PageNumParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const TeamKeyParamsSchema = t.String()

export const YearParamsSchema = t.Integer({ maximum: 9007199254740991 })
