import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const DefaultSecurityScheme = {
  flows: {
    implicit: { authorizationUrl: 'https://gateway.api.cloud.wso2.com/authorize', scopes: {} },
  },
  type: 'oauth2',
}

export const postJsontoxmlHandler = defineHandler({ json: v.optional(v.string(), '{"foo":"bar"}') })

export const postXmltojsonHandler = defineHandler({})
