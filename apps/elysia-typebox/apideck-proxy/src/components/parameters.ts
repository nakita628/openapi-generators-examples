import { t } from 'elysia'

export const IdParamsSchema = t.String()

export const RawParamsSchema = t.Boolean({ default: false })

export const XApideckAppIdParamsSchema = t.String()

export const XApideckConsumerIdParamsSchema = t.String()

export const XApideckDownstreamAuthorizationParamsSchema = t.String()

export const XApideckDownstreamMethodParamsSchema = t.String()

export const XApideckDownstreamUrlParamsSchema = t.String()

export const XApideckServiceIdParamsSchema = t.String()
