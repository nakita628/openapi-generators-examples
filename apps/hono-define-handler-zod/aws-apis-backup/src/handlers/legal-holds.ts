import { Hono } from 'hono'
import {
  deleteLegalHoldsLegalHoldIdCancelDescriptionHandler,
  getLegalHoldsIndexHandler,
  postLegalHoldsIndexHandler,
  getLegalHoldsLegalHoldIdIndexHandler,
  getLegalHoldsLegalHoldIdRecoveryPointsHandler,
} from '../routes'

export const legalHoldsHandler = new Hono()
  .delete(
    '/legal-holds/:legalHoldId#cancelDescription',
    deleteLegalHoldsLegalHoldIdCancelDescriptionHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/legal-holds/',
    getLegalHoldsIndexHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/legal-holds/',
    postLegalHoldsIndexHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/legal-holds/:legalHoldId/',
    getLegalHoldsLegalHoldIdIndexHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/legal-holds/:legalHoldId/recovery-points',
    getLegalHoldsLegalHoldIdRecoveryPointsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
