import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const DefaultSecurityScheme = {
  flows: {
    implicit: { authorizationUrl: 'https://gateway.api.cloud.wso2.com/authorize', scopes: {} },
  },
  type: 'oauth2',
}

export const postJsontoxmlHandler = defineHandler({
  json: { '~standard': type('string')['~standard'] },
})

export const postXmltojsonHandler = defineHandler({})
