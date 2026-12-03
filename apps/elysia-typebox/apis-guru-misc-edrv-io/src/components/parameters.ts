import { t } from 'elysia'

export const IncludeChargestation1ParamsSchema = t.Boolean()

export const IncludeConnector1ParamsSchema = t.Boolean()

export const IncludeDriver1ParamsSchema = t.Boolean()

export const IncludeEvse1ParamsSchema = t.Boolean()

export const IncludeOrganization1ParamsSchema = t.Boolean()

export const IncludeRate1ParamsSchema = t.Boolean()

export const IncludeReservation1ParamsSchema = t.Boolean()

export const IncludeToken1ParamsSchema = t.Boolean()

export const PaginateEnabled1ParamsSchema = t.Boolean({ default: true })

export const PaginateLimit1ParamsSchema = t.Integer({ minimum: 1, maximum: 1000, default: 20 })

export const PaginatePage1ParamsSchema = t.String()

export const Parameter1ParamsSchema = t.Date()

export const Parameter2ParamsSchema = t.Date()

export const Parameter3ParamsSchema = t.Date()

export const Parameter4ParamsSchema = t.Date()

export const SortBy1ParamsSchema = t.String({ default: 'createdAt' })

export const SortOrder1ParamsSchema = t.UnionEnum(['desc', 'asc'], { default: 'desc' })
