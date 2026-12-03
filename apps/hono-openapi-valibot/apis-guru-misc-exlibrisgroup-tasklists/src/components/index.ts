import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const RemainingHeaderSchema = resolver(v.pipe(v.number(), v.integer()))

export const ApiKeyAuthSecurityScheme = {
  description:
    'API key used to authorize requests. Learn about how to create API keys at [Alma REST APIs](https://developers.exlibrisgroup.com/alma/apis/#defining)',
  in: 'query',
  name: 'apikey',
  type: 'apiKey',
}
