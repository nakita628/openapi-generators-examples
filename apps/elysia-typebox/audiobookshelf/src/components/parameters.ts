import { t } from 'elysia'

export const MinifiedParamsSchema = t.Integer({ minimum: 0, maximum: 9007199254740991, example: 1 })

export const LimitParamsSchema = t.Integer({ maximum: 9007199254740991, default: 0 })

export const PageParamsSchema = t.Integer({ maximum: 9007199254740991, default: 0 })

export const DescParamsSchema = t.Integer({ maximum: 9007199254740991, default: 0 })
