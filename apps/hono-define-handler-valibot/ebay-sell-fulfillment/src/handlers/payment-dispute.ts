import { Hono } from 'hono'
import {
  getPaymentDisputePaymentDisputeIdHandler,
  postPaymentDisputePaymentDisputeIdAcceptHandler,
  getPaymentDisputePaymentDisputeIdActivityHandler,
  postPaymentDisputePaymentDisputeIdAddEvidenceHandler,
  postPaymentDisputePaymentDisputeIdContestHandler,
  getPaymentDisputePaymentDisputeIdFetchEvidenceContentHandler,
  postPaymentDisputePaymentDisputeIdUpdateEvidenceHandler,
  postPaymentDisputePaymentDisputeIdUploadEvidenceFileHandler,
} from '../routes'

export const paymentDisputeHandler = new Hono()
  .get(
    '/payment_dispute/:payment_dispute_id',
    getPaymentDisputePaymentDisputeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_dispute/:payment_dispute_id/accept',
    postPaymentDisputePaymentDisputeIdAcceptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment_dispute/:payment_dispute_id/activity',
    getPaymentDisputePaymentDisputeIdActivityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_dispute/:payment_dispute_id/add_evidence',
    postPaymentDisputePaymentDisputeIdAddEvidenceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_dispute/:payment_dispute_id/contest',
    postPaymentDisputePaymentDisputeIdContestHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment_dispute/:payment_dispute_id/fetch_evidence_content',
    getPaymentDisputePaymentDisputeIdFetchEvidenceContentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_dispute/:payment_dispute_id/update_evidence',
    postPaymentDisputePaymentDisputeIdUpdateEvidenceHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment_dispute/:payment_dispute_id/upload_evidence_file',
    postPaymentDisputePaymentDisputeIdUploadEvidenceFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
