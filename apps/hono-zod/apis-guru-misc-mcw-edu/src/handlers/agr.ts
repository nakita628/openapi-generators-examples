import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const agrHandler = new Hono()
  .get(
    '/agr/affectedGenomicModels/:taxonId',
    sValidator('param', z.object({ taxonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/agr/alleles/:taxonId', sValidator('param', z.object({ taxonId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/agr/expression/:taxonId',
    sValidator('param', z.object({ taxonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/phenotypes/:taxonId',
    sValidator('param', z.object({ taxonId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/agr/variants/:taxonId', sValidator('param', z.object({ taxonId: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/agr/:taxonId', sValidator('param', z.object({ taxonId: z.string() })), (c) => { throw new Error('Not implemented') })
