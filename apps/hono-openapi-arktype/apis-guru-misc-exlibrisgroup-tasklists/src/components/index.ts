import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const RemainingHeaderSchema = resolver(type('number.integer'))

export const ApiKeyAuthSecurityScheme = {
  description:
    'API key used to authorize requests. Learn about how to create API keys at [Alma REST APIs](https://developers.exlibrisgroup.com/alma/apis/#defining)',
  in: 'query',
  name: 'apikey',
  type: 'apiKey',
}
