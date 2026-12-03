import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DefaultSecurityScheme = {
  flows: {
    implicit: { authorizationUrl: 'https://gateway.api.cloud.wso2.com/authorize', scopes: {} },
  },
  type: 'oauth2',
}

export const postJsontoxmlHandler = defineHandler({ json: z.string().default('{"foo":"bar"}') })

export const postXmltojsonHandler = defineHandler({})
