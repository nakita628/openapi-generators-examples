import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AuthentiqIDSchema = v.pipe(
  v.object({
    devtoken: v.optional(v.pipe(v.string(), v.description('device token for push messages'))),
    sub: v.pipe(v.string(), v.description('UUID and public signing key')),
  }),
  v.description('Authentiq ID in JWT format, self-signed.\n'),
)

export type AuthentiqID = v.InferOutput<typeof AuthentiqIDSchema>

export const ClaimsSchema = v.pipe(
  v.object({
    email: v.optional(v.pipe(v.string(), v.description(''))),
    phone: v.optional(v.pipe(v.string(), v.description(''))),
    scope: v.pipe(v.string(), v.description('claim scope')),
    sub: v.pipe(v.string(), v.description('UUID')),
    type: v.optional(v.pipe(v.string(), v.description(''))),
  }),
  v.description('Claim in JWT format, self- or issuer-signed. \n'),
)

export type Claims = v.InferOutput<typeof ClaimsSchema>

export const ErrorSchema = v.object({
  detail: v.optional(v.string()),
  error: v.pipe(v.number(), v.integer()),
  title: v.optional(v.string()),
  type: v.optional(v.pipe(v.string(), v.description('unique uri for this error'))),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const PushTokenSchema = v.pipe(
  v.object({
    aud: v.pipe(v.string(), v.description('audience (URI)')),
    exp: v.optional(v.pipe(v.number(), v.integer())),
    iat: v.optional(v.pipe(v.number(), v.integer())),
    iss: v.pipe(v.string(), v.description('issuer (URI)')),
    nbf: v.optional(v.pipe(v.number(), v.integer())),
    sub: v.pipe(v.string(), v.description('UUID and public signing key')),
  }),
  v.description('PushToken in JWT format, self-signed. \n'),
)

export type PushToken = v.InferOutput<typeof PushTokenSchema>

export const JobIDParamsSchema = v.string()
export const PKParamsSchema = v.string()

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
  response: v.partial(
    v.object({
      secret: v.pipe(v.string(), v.description('revoke key')),
      status: v.pipe(v.string(), v.description('registered')),
    }),
  ),
})

export const deleteKeyHandler = defineHandler({
  query: v.object({ email: v.string(), phone: v.string(), code: v.optional(v.string()) }),
  response: v.partial(v.object({ status: v.pipe(v.string(), v.description('pending or done')) })),
})

export const getKeyPKHandler = defineHandler({
  param: v.object({ PK: v.string() }),
  response: v.partial(
    v.object({
      since: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      status: v.string(),
      sub: v.pipe(v.string(), v.description('base64safe encoded public signing key')),
    }),
  ),
})

export const putKeyPKHandler = defineHandler({
  param: v.object({ PK: v.string() }),
  response: v.partial(v.object({ status: v.pipe(v.string(), v.description('confirmed')) })),
})

export const postKeyPKHandler = defineHandler({
  param: v.object({ PK: v.string() }),
  response: v.partial(v.object({ status: v.pipe(v.string(), v.description('confirmed')) })),
})

export const deleteKeyPKHandler = defineHandler({
  param: v.object({ PK: v.string() }),
  query: v.object({ secret: v.string() }),
  response: v.partial(v.object({ status: v.pipe(v.string(), v.description('done')) })),
})

export const headKeyPKHandler = defineHandler({ param: v.object({ PK: v.string() }) })

export const postLoginHandler = defineHandler({
  query: v.object({ callback: v.string() }),
  response: v.partial(v.object({ status: v.pipe(v.string(), v.description('sent')) })),
})

export const postScopeHandler = defineHandler({
  query: v.partial(
    v.object({
      test: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      job: v.pipe(v.string(), v.description('20-character ID')),
      status: v.pipe(v.string(), v.description('waiting')),
    }),
  ),
})

export const getScopeJobHandler = defineHandler({
  param: v.object({ job: v.string() }),
  response: v.partial(
    v.object({
      exp: v.pipe(v.number(), v.integer()),
      field: v.string(),
      sub: v.pipe(v.string(), v.description('base64safe encoded public signing key')),
    }),
  ),
})

export const putScopeJobHandler = defineHandler({ param: v.object({ job: v.string() }) })

export const postScopeJobHandler = defineHandler({
  param: v.object({ job: v.string() }),
  response: v.partial(v.object({ status: v.pipe(v.string(), v.description('confirmed')) })),
})

export const deleteScopeJobHandler = defineHandler({
  param: v.object({ job: v.string() }),
  response: v.partial(v.object({ status: v.pipe(v.string(), v.description('done')) })),
})

export const headScopeJobHandler = defineHandler({ param: v.object({ job: v.string() }) })
