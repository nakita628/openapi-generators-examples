import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateALimitParametersSchema, UpdateALimitParametersSchema } from '../components'

export const limitsHandler = new Hono()
  .get(
    '/limits',
    sValidator(
      'query',
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        'model_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The model to retrieve limits for.'),
        'status?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The status to retrieve limits for.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/limits', sValidator('json', CreateALimitParametersSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/limits/:limit_id',
    sValidator(
      'param',
      type({ limit_id: type('string').describe('The identifier of the Limit to retrieve.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/limits/:limit_id',
    sValidator('param', type({ limit_id: type('string').describe('The limit to update.') })),
    sValidator('json', UpdateALimitParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
