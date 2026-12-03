import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApiKeySecurityScheme = { in: 'query', name: 'token', type: 'apiKey' }

export const getSearchHandler = defineHandler({
  query: { '~standard': type({ q: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'company_name?': 'string',
      'environment_score?': 'number',
      'governance_score?': 'number',
      'last_processing_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'social_score?': 'number',
      'total?': 'number',
    })['~standard'],
  },
})
