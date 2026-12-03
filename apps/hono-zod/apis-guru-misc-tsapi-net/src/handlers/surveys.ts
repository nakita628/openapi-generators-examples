import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const surveysHandler = new Hono()
  .get('/Surveys', (c) => { throw new Error('Not implemented') })
  .get(
    '/Surveys/:surveyId/Interviews',
    sValidator('param', z.object({ surveyId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxLength: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Surveys/:surveyId/Metadata',
    sValidator('param', z.object({ surveyId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
