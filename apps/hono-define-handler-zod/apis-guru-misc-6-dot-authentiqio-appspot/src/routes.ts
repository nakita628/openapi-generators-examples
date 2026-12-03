import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AuthentiqIDSchema = z
  .object({
    devtoken: z.string().meta({ description: 'device token for push messages' }).exactOptional(),
    sub: z.string().meta({ description: 'UUID and public signing key' }),
  })
  .meta({ description: 'Authentiq ID in JWT format, self-signed.\n' })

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

export type Claims = z.infer<typeof ClaimsSchema>

export const ErrorSchema = z.object({
  detail: z.string().exactOptional(),
  error: z.int(),
  title: z.string().exactOptional(),
  type: z.string().meta({ description: 'unique uri for this error' }).exactOptional(),
})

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

export type PushToken = z.infer<typeof PushTokenSchema>

export const JobIDParamsSchema = z.string()
export const PKParamsSchema = z.string()

export const AuthentiqIDRequestBody = {
  content: { 'application/jwt': { schema: AuthentiqIDSchema } },
  description: 'Authentiq ID to register',
  required: true,
}

export const ErrorResponseResponse = {
  content: { '*/*': { schema: ErrorSchema } },
  description: 'Error response',
}

export const postKeyHandler = defineHandler({
  response: z.object({
    secret: z.string().meta({ description: 'revoke key' }).exactOptional(),
    status: z.string().meta({ description: 'registered' }).exactOptional(),
  }),
})

export const deleteKeyHandler = defineHandler({
  query: z.object({ email: z.string(), phone: z.string(), code: z.string().exactOptional() }),
  response: z.object({
    status: z.string().meta({ description: 'pending or done' }).exactOptional(),
  }),
})

export const getKeyPKHandler = defineHandler({
  param: z.object({ PK: z.string() }),
  response: z.object({
    since: z.iso.datetime({ offset: true }).exactOptional(),
    status: z.string().exactOptional(),
    sub: z.string().meta({ description: 'base64safe encoded public signing key' }).exactOptional(),
  }),
})

export const putKeyPKHandler = defineHandler({
  param: z.object({ PK: z.string() }),
  response: z.object({ status: z.string().meta({ description: 'confirmed' }).exactOptional() }),
})

export const postKeyPKHandler = defineHandler({
  param: z.object({ PK: z.string() }),
  response: z.object({ status: z.string().meta({ description: 'confirmed' }).exactOptional() }),
})

export const deleteKeyPKHandler = defineHandler({
  param: z.object({ PK: z.string() }),
  query: z.object({ secret: z.string() }),
  response: z.object({ status: z.string().meta({ description: 'done' }).exactOptional() }),
})

export const headKeyPKHandler = defineHandler({ param: z.object({ PK: z.string() }) })

export const postLoginHandler = defineHandler({
  query: z.object({ callback: z.string() }),
  response: z.object({ status: z.string().meta({ description: 'sent' }).exactOptional() }),
})

export const postScopeHandler = defineHandler({
  query: z.object({
    test: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    job: z.string().meta({ description: '20-character ID' }).exactOptional(),
    status: z.string().meta({ description: 'waiting' }).exactOptional(),
  }),
})

export const getScopeJobHandler = defineHandler({
  param: z.object({ job: z.string() }),
  response: z.object({
    exp: z.int().exactOptional(),
    field: z.string().exactOptional(),
    sub: z.string().meta({ description: 'base64safe encoded public signing key' }).exactOptional(),
  }),
})

export const putScopeJobHandler = defineHandler({ param: z.object({ job: z.string() }) })

export const postScopeJobHandler = defineHandler({
  param: z.object({ job: z.string() }),
  response: z.object({ status: z.string().meta({ description: 'confirmed' }).exactOptional() }),
})

export const deleteScopeJobHandler = defineHandler({
  param: z.object({ job: z.string() }),
  response: z.object({ status: z.string().meta({ description: 'done' }).exactOptional() }),
})

export const headScopeJobHandler = defineHandler({ param: z.object({ job: z.string() }) })
