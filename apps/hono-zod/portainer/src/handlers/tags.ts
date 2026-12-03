import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagsTagCreatePayloadSchema } from '../components'

export const tagsHandler = new Hono()
  .get('/tags', (c) => { throw new Error('Not implemented') })
  .post('/tags', sValidator('json', TagsTagCreatePayloadSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/tags/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
