import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ClicksFilterModelSchema } from '../components'

export const clicksHandler = new Hono()
  .get(
    '/clicks',
    sValidator(
      'query',
      z.object({
        continueFrom: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(1000)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/clicks/pg', sValidator('json', ClicksFilterModelSchema), (c) => { throw new Error('Not implemented') })
