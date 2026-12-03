import { Hono } from 'hono'
import {
  getOtherCostsHandler,
  postOtherCostsHandler,
  getOtherCostsIdHandler,
  patchOtherCostsIdHandler,
  postOtherCostsIdRestorationHandler,
  postOtherCostsIdCancellationHandler,
} from '../routes'

export const otherCostsHandler = new Hono()
  .get(
    '/other_costs',
    getOtherCostsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/other_costs',
    postOtherCostsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/other_costs/:id',
    getOtherCostsIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/other_costs/:id',
    patchOtherCostsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/other_costs/:id/restoration',
    postOtherCostsIdRestorationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/other_costs/:id/cancellation',
    postOtherCostsIdCancellationHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
