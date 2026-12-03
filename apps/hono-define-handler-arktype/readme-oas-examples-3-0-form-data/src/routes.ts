import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TokenSchema = type({
  access_token: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  token_type: 'string',
  expires_in: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Token = typeof TokenSchema.infer

export const postAnythingHandler = defineHandler({
  form: {
    '~standard': type({
      client_id: 'string',
      client_secret: 'string',
      'scope?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})
