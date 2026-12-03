import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const agrHandler = new Hono()
  .get(
    '/agr/affectedGenomicModels/:taxonId',
    sValidator('param', v.object({ taxonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/agr/alleles/:taxonId', sValidator('param', v.object({ taxonId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/agr/expression/:taxonId',
    sValidator('param', v.object({ taxonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/phenotypes/:taxonId',
    sValidator('param', v.object({ taxonId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/agr/variants/:taxonId', sValidator('param', v.object({ taxonId: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/agr/:taxonId', sValidator('param', v.object({ taxonId: v.string() })), (c) => { throw new Error('Not implemented') })
