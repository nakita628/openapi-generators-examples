import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const DefaultSecurityScheme = {
  flows: {
    implicit: { authorizationUrl: 'https://gateway.api.cloud.wso2.com/authorize', scopes: {} },
  },
  type: 'oauth2',
}

export const postJsontoxmlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{"foo":"bar"}'))),
  ),
})

export const postXmltojsonHandler = defineHandler({})
