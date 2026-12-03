import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const _200OKSchema = z.looseObject({
  dkimKeys: z.array(z.any()).nullable().exactOptional(),
  status: z.enum(['emailNotFound', 'emailNotVerified', 'created']),
})

export type _200OK = z.infer<typeof _200OKSchema>

export const _401UnauthorizedSchema = z.looseObject({
  status: z.literal(401),
  title: z.literal('Unauthorized'),
  traceId: z.string().regex(/^00-[0-9a-f]{32}-[0-9a-f]{16}-00$/),
  type: z.literal('https://tools.ietf.org/html/rfc7235#section-3.1'),
})

export type _401Unauthorized = z.infer<typeof _401UnauthorizedSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiMailServicePvtProvidersEmailProviderDkimHandler = defineHandler({
  param: z.object({ EmailProvider: z.string().default('help@valdie.co') }),
  response: _200OKSchema,
})
