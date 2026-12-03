import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AuthentiqIDSchema = Schema.Struct({
  devtoken: Schema.optionalKey(
    Schema.String.annotate({ description: 'device token for push messages' }),
  ),
  sub: Schema.String.annotate({ description: 'UUID and public signing key' }),
}).annotate({ description: 'Authentiq ID in JWT format, self-signed.\n' })

export type AuthentiqID = Schema.Schema.Type<typeof AuthentiqIDSchema>

export const ClaimsSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  phone: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  scope: Schema.String.annotate({ description: 'claim scope' }),
  sub: Schema.String.annotate({ description: 'UUID' }),
  type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
}).annotate({ description: 'Claim in JWT format, self- or issuer-signed. \n' })

export type Claims = Schema.Schema.Type<typeof ClaimsSchema>

export const ErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.String),
  error: Schema.Number.check(Schema.isInt()),
  title: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'unique uri for this error' })),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PushTokenSchema = Schema.Struct({
  aud: Schema.String.annotate({ description: 'audience (URI)' }),
  exp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  iat: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  iss: Schema.String.annotate({ description: 'issuer (URI)' }),
  nbf: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sub: Schema.String.annotate({ description: 'UUID and public signing key' }),
}).annotate({ description: 'PushToken in JWT format, self-signed. \n' })

export type PushToken = Schema.Schema.Type<typeof PushTokenSchema>

export const JobIDParamsSchema = Schema.String
export const PKParamsSchema = Schema.String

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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      secret: Schema.optionalKey(Schema.String.annotate({ description: 'revoke key' })),
      status: Schema.optionalKey(Schema.String.annotate({ description: 'registered' })),
    }),
  ),
})

export const deleteKeyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String,
      phone: Schema.String,
      code: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ description: 'pending or done' })),
    }),
  ),
})

export const getKeyPKHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      since: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      status: Schema.optionalKey(Schema.String),
      sub: Schema.optionalKey(
        Schema.String.annotate({ description: 'base64safe encoded public signing key' }),
      ),
    }),
  ),
})

export const putKeyPKHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ description: 'confirmed' })),
    }),
  ),
})

export const postKeyPKHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ description: 'confirmed' })),
    }),
  ),
})

export const deleteKeyPKHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ secret: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(Schema.String.annotate({ description: 'done' })) }),
  ),
})

export const headKeyPKHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ PK: Schema.String })),
})

export const postLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(Schema.String.annotate({ description: 'sent' })) }),
  ),
})

export const postScopeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      test: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      job: Schema.optionalKey(Schema.String.annotate({ description: '20-character ID' })),
      status: Schema.optionalKey(Schema.String.annotate({ description: 'waiting' })),
    }),
  ),
})

export const getScopeJobHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      exp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      field: Schema.optionalKey(Schema.String),
      sub: Schema.optionalKey(
        Schema.String.annotate({ description: 'base64safe encoded public signing key' }),
      ),
    }),
  ),
})

export const putScopeJobHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String })),
})

export const postScopeJobHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String.annotate({ description: 'confirmed' })),
    }),
  ),
})

export const deleteScopeJobHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(Schema.String.annotate({ description: 'done' })) }),
  ),
})

export const headScopeJobHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ job: Schema.String })),
})
