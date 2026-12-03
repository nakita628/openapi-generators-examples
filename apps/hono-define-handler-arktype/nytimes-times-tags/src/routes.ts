import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ApikeySecurityScheme = { in: 'query', name: 'api-key', type: 'apiKey' }

export const getTimestagsHandler = defineHandler({
  query: {
    '~standard': type({
      query: 'string',
      'filter?': "'Des' | 'Geo' | 'Org' | 'Per'",
      'max?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type('string[][]')['~standard'] },
})
