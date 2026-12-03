import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SurveyAnswersSchema } from '../components'

export const surveysHandler = new Hono()
  .get(
    '/surveys/:scope/:type',
    sValidator('param', type({ scope: 'string', type: 'string' })),
    sValidator(
      'query',
      type({
        'attach_answers_for_project?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/surveys/:scope/:type',
    sValidator('param', type({ scope: 'string', type: 'string' })),
    sValidator('json', SurveyAnswersSchema),
    (c) => { throw new Error('Not implemented') },
  )
