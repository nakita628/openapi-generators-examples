import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const agrHandler = new Hono()
  .get(
    '/agr/affectedGenomicModels/:taxonId',
    tbValidator('param', Type.Object({ taxonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/alleles/:taxonId',
    tbValidator('param', Type.Object({ taxonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/expression/:taxonId',
    tbValidator('param', Type.Object({ taxonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/phenotypes/:taxonId',
    tbValidator('param', Type.Object({ taxonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agr/variants/:taxonId',
    tbValidator('param', Type.Object({ taxonId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/agr/:taxonId', tbValidator('param', Type.Object({ taxonId: Type.String() })), (c) => { throw new Error('Not implemented') })
