import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AuthentiqIDSchema = z
  .object({
    devtoken: z.string().meta({ description: 'device token for push messages' }).exactOptional(),
    sub: z.string().meta({ description: 'UUID and public signing key' }),
  })
  .meta({ description: 'Authentiq ID in JWT format, self-signed.\n' })
  .meta({ ref: 'AuthentiqID' })

export type AuthentiqID = z.infer<typeof AuthentiqIDSchema>

export const ClaimsSchema = z
  .object({
    email: z.string().meta({ description: '' }).exactOptional(),
    phone: z.string().meta({ description: '' }).exactOptional(),
    scope: z.string().meta({ description: 'claim scope' }),
    sub: z.string().meta({ description: 'UUID' }),
    type: z.string().meta({ description: '' }).exactOptional(),
  })
  .meta({ description: 'Claim in JWT format, self- or issuer-signed. \n' })
  .meta({ ref: 'Claims' })

export type Claims = z.infer<typeof ClaimsSchema>

export const ErrorSchema = z
  .object({
    detail: z.string().exactOptional(),
    error: z.int(),
    title: z.string().exactOptional(),
    type: z.string().meta({ description: 'unique uri for this error' }).exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const PushTokenSchema = z
  .object({
    aud: z.string().meta({ description: 'audience (URI)' }),
    exp: z.int().exactOptional(),
    iat: z.int().exactOptional(),
    iss: z.string().meta({ description: 'issuer (URI)' }),
    nbf: z.int().exactOptional(),
    sub: z.string().meta({ description: 'UUID and public signing key' }),
  })
  .meta({ description: 'PushToken in JWT format, self-signed. \n' })
  .meta({ ref: 'PushToken' })

export type PushToken = z.infer<typeof PushTokenSchema>

export const JobIDParamsSchema = resolver(z.string())
export const PKParamsSchema = resolver(z.string())

export const AuthentiqIDRequestBody = {
  content: { 'application/jwt': { schema: resolver(AuthentiqIDSchema) } },
  description: 'Authentiq ID to register',
  required: true,
}

export const ErrorResponseResponse = {
  content: { '*/*': { schema: resolver(ErrorSchema) } },
  description: 'Error response',
}
