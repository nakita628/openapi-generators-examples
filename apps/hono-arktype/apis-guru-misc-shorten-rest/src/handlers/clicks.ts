import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ClicksFilterModelSchema } from '../components'

export const clicksHandler = new Hono()
  .get(
    '/clicks',
    sValidator(
      'query',
      type({
        'continueFrom?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/clicks/pg', sValidator('json', ClicksFilterModelSchema), (c) => { throw new Error('Not implemented') })
