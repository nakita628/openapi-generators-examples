import { Hono } from 'hono'
import {
  getGrantsHandler,
  postGrantsHandler,
  getGrantsGrantIdHandler,
  getGrantsGrantIdDisbursementsHandler,
  getGrantsGrantIdDisbursementsDisbursementIdHandler,
  patchGrantsGrantIdDisbursementsDisbursementIdHandler,
} from '../routes'

export const grantsHandler = new Hono()
  .get(
    '/grants',
    getGrantsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/grants',
    postGrantsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/grants/:grantId',
    getGrantsGrantIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/grants/:grantId/disbursements',
    getGrantsGrantIdDisbursementsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/grants/:grantId/disbursements/:disbursementId',
    getGrantsGrantIdDisbursementsDisbursementIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/grants/:grantId/disbursements/:disbursementId',
    patchGrantsGrantIdDisbursementsDisbursementIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
