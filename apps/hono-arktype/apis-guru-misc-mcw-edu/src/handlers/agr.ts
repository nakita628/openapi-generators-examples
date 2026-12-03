import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const agrHandler = new Hono()
  .get(
    '/agr/affectedGenomicModels/:taxonId',
    sValidator('param', type({ taxonId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/agr/alleles/:taxonId', sValidator('param', type({ taxonId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/agr/expression/:taxonId', sValidator('param', type({ taxonId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/agr/phenotypes/:taxonId', sValidator('param', type({ taxonId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/agr/variants/:taxonId', sValidator('param', type({ taxonId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/agr/:taxonId', sValidator('param', type({ taxonId: 'string' })), (c) => { throw new Error('Not implemented') })
