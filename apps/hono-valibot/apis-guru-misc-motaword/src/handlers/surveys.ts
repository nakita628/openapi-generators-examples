import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SurveyAnswersSchema } from '../components'

export const surveysHandler = new Hono()
  .get(
    '/surveys/:scope/:type',
    sValidator('param', v.object({ scope: v.string(), type: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          attach_answers_for_project: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/surveys/:scope/:type',
    sValidator('param', v.object({ scope: v.string(), type: v.string() })),
    sValidator('json', SurveyAnswersSchema),
    (c) => { throw new Error('Not implemented') },
  )
