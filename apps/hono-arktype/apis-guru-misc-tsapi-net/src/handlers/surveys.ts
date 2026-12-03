import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const surveysHandler = new Hono()
  .get('/Surveys', (c) => { throw new Error('Not implemented') })
  .get(
    '/Surveys/:surveyId/Interviews',
    sValidator('param', type({ surveyId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'maxLength?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Surveys/:surveyId/Metadata',
    sValidator('param', type({ surveyId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
