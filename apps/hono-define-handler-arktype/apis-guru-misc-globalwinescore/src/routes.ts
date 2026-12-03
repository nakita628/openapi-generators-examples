import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const TokenAuthenticationSecurityScheme = {
  description: 'See Authentication section above',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}

export const getGlobalwinescoresIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'wine_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'vintage?': 'string',
      'color?': "'red' | 'white' | 'pink'",
      'is_primeurs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lwin?': 'string',
      'lwin_11?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'ordering?': "'date' | '-date' | 'score' | '-score'",
    })['~standard'],
  },
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
})

export const getGlobalwinescoresLatestIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'wine_id?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'vintage?': 'string',
      'color?': "'red' | 'white' | 'pink'",
      'is_primeurs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lwin?': 'string',
      'lwin_11?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'ordering?': "'date' | '-date' | 'score' | '-score'",
    })['~standard'],
  },
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
})
