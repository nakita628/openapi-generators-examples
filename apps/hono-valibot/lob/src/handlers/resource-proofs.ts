import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  ResPrfIdSchema,
  ResourceProofUpdatableSchema,
  ResourceProofEditableSchema,
} from '../components'

export const resourceProofsHandler = new Hono()
  .get(
    '/resource_proofs/:res_prf_id',
    sValidator('param', v.object({ res_prf_id: ResPrfIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resource_proofs/:res_prf_id',
    sValidator('param', v.object({ res_prf_id: ResPrfIdSchema })),
    sValidator('json', ResourceProofUpdatableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/resource_proofs', sValidator('json', ResourceProofEditableSchema), (c) => { throw new Error('Not implemented') })
