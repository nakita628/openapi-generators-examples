import { t } from 'elysia'

export const ContinuingParamsSchema = t.Boolean()

export const KidsParamsSchema = t.Boolean()

export const LimitParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const PageParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const PreliminaryParamsSchema = t.Boolean()

export const SfwParamsSchema = t.Boolean()

export const SpoilersParamsSchema = t.Boolean()

export const UnapprovedParamsSchema = t.Boolean()
