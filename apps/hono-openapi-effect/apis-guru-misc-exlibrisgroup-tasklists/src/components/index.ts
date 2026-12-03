import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const RemainingHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
)

export const ApiKeyAuthSecurityScheme = {
  description:
    'API key used to authorize requests. Learn about how to create API keys at [Alma REST APIs](https://developers.exlibrisgroup.com/alma/apis/#defining)',
  in: 'query',
  name: 'apikey',
  type: 'apiKey',
}
