import { t } from 'elysia'

export const WWWAuthenticateHeaderSchema = t.String()

export const ETagHeaderSchema = t.String()

export const CacheControlNoStoreHeaderSchema = t.Literal('no-store')
