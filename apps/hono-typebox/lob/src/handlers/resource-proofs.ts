import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  ResPrfIdSchema,
  ResourceProofUpdatableSchema,
  ResourceProofEditableSchema,
} from '../components'

export const resourceProofsHandler = new Hono()
  .get(
    '/resource_proofs/:res_prf_id',
    tbValidator('param', Type.Object({ res_prf_id: ResPrfIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/resource_proofs/:res_prf_id',
    tbValidator('param', Type.Object({ res_prf_id: ResPrfIdSchema })),
    tbValidator('json', ResourceProofUpdatableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/resource_proofs', tbValidator('json', ResourceProofEditableSchema), (c) => { throw new Error('Not implemented') })
