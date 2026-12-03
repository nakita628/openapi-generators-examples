import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { LabelSchema, IdSchema } from '../components'

export const labelsHandler = new Hono()
  .get(
    '/labels/',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/labels/', sValidator('json', LabelSchema), (c) => { throw new Error('Not implemented') })
  .get('/labels/:id/', sValidator('param', z.object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/labels/:id/',
    sValidator('param', z.object({ id: IdSchema })),
    sValidator('json', LabelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/labels/:id/', sValidator('param', z.object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/labels/:id/',
    sValidator('param', z.object({ id: IdSchema })),
    sValidator('json', LabelSchema),
    (c) => { throw new Error('Not implemented') },
  )
