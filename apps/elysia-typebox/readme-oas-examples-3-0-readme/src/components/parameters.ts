import { t } from 'elysia'

export const SlugParamsSchema = t.String()

export const PageParamsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991, default: 1 })

export const PerPageParamsSchema = t.Integer({ minimum: 1, maximum: 100, default: 10 })

export const XReadmeVersionParamsSchema = t.String()

export const VersionIdParamsSchema = t.String()
