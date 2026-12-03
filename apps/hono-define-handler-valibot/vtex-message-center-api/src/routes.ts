import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const _200OKSchema = v.looseObject({
  dkimKeys: v.optional(v.nullable(v.array(v.any()))),
  status: v.picklist(['emailNotFound', 'emailNotVerified', 'created']),
})

export type _200OK = v.InferOutput<typeof _200OKSchema>

export const _401UnauthorizedSchema = v.looseObject({
  status: v.literal(401),
  title: v.literal('Unauthorized'),
  traceId: v.pipe(v.string(), v.regex(/^00-[0-9a-f]{32}-[0-9a-f]{16}-00$/)),
  type: v.literal('https://tools.ietf.org/html/rfc7235#section-3.1'),
})

export type _401Unauthorized = v.InferOutput<typeof _401UnauthorizedSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiMailServicePvtProvidersEmailProviderDkimHandler = defineHandler({
  param: v.object({ EmailProvider: v.optional(v.string(), 'help@valdie.co') }),
  response: _200OKSchema,
})
