import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const _200OKSchema = Schema.Struct({
  dkimKeys: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
  status: Schema.Literals(['emailNotFound', 'emailNotVerified', 'created']),
})

export type _200OK = Schema.Schema.Type<typeof _200OKSchema>

export const _401UnauthorizedSchema = Schema.Struct({
  status: Schema.Literal(401),
  title: Schema.Literal('Unauthorized'),
  traceId: Schema.String.check(Schema.isPattern(/^00-[0-9a-f]{32}-[0-9a-f]{16}-00$/)),
  type: Schema.Literal('https://tools.ietf.org/html/rfc7235#section-3.1'),
})

export type _401Unauthorized = Schema.Schema.Type<typeof _401UnauthorizedSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiMailServicePvtProvidersEmailProviderDkimHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      EmailProvider: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('help@valdie.co')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(_200OKSchema),
})
