import { Hono } from 'hono'
import {
  getResourceProofsResPrfIdHandler,
  patchResourceProofsResPrfIdHandler,
  postResourceProofsHandler,
} from '../routes'

export const resourceProofsHandler = new Hono()
  .get(
    '/resource_proofs/:res_prf_id',
    getResourceProofsResPrfIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/resource_proofs/:res_prf_id',
    patchResourceProofsResPrfIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/resource_proofs',
    postResourceProofsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
