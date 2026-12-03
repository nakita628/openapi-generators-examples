import { Hono } from 'hono'
import {
  getKycDocumentsHandler,
  postKycDocumentsHandler,
  getKycDocumentsIdHandler,
  putKycDocumentsIdHandler,
  postKycDocumentsIdAcceptanceHandler,
  postKycDocumentsIdMatchesHandler,
  postKycDocumentsIdRejectionHandler,
  postKycDocumentsIdReviewHandler,
} from '../routes'

export const kycDocumentsHandler = new Hono()
  .get(
    '/kyc-documents',
    getKycDocumentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kyc-documents',
    postKycDocumentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/kyc-documents/:id',
    getKycDocumentsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/kyc-documents/:id',
    putKycDocumentsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kyc-documents/:id/acceptance',
    postKycDocumentsIdAcceptanceHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kyc-documents/:id/matches',
    postKycDocumentsIdMatchesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kyc-documents/:id/rejection',
    postKycDocumentsIdRejectionHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/kyc-documents/:id/review',
    postKycDocumentsIdReviewHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
