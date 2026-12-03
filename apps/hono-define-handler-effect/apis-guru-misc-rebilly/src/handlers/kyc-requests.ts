import { Hono } from 'hono'
import {
  getKycRequestsHandler,
  postKycRequestsHandler,
  getKycRequestsIdHandler,
  deleteKycRequestsIdHandler,
  patchKycRequestsIdHandler,
} from '../routes'

export const kycRequestsHandler = new Hono()
  .get(
    '/kyc-requests',
    getKycRequestsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kyc-requests',
    postKycRequestsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kyc-requests/:id',
    getKycRequestsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/kyc-requests/:id',
    deleteKycRequestsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/kyc-requests/:id',
    patchKycRequestsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
