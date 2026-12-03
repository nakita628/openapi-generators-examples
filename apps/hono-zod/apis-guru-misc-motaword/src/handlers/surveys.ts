import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SurveyAnswersSchema } from '../components'

export const surveysHandler = new Hono()
  .get(
    '/surveys/:scope/:type',
    sValidator('param', z.object({ scope: z.string(), type: z.string() })),
    sValidator(
      'query',
      z.object({ attach_answers_for_project: z.coerce.bigint().pipe(z.int64()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/surveys/:scope/:type',
    sValidator('param', z.object({ scope: z.string(), type: z.string() })),
    sValidator('json', SurveyAnswersSchema),
    (c) => { throw new Error('Not implemented') },
  )
