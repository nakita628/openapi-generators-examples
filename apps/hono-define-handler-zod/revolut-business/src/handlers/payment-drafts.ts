import { Hono } from 'hono'
import {
  getPaymentDraftsHandler,
  postPaymentDraftsHandler,
  getPaymentDraftsPaymentDraftIdHandler,
  deletePaymentDraftsPaymentDraftIdHandler,
  patchPaymentDraftsPaymentDraftIdHandler,
  postPaymentDraftsPaymentDraftIdPaymentsHandler,
  deletePaymentDraftsPaymentDraftIdPaymentsPaymentIdHandler,
  patchPaymentDraftsPaymentDraftIdPaymentsPaymentIdHandler,
} from '../routes'

export const paymentDraftsHandler = new Hono()
  .get(
    '/payment-drafts',
    getPaymentDraftsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment-drafts',
    postPaymentDraftsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/payment-drafts/:payment_draft_id',
    getPaymentDraftsPaymentDraftIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/payment-drafts/:payment_draft_id',
    deletePaymentDraftsPaymentDraftIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/payment-drafts/:payment_draft_id',
    patchPaymentDraftsPaymentDraftIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/payment-drafts/:payment_draft_id/payments',
    postPaymentDraftsPaymentDraftIdPaymentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/payment-drafts/:payment_draft_id/payments/:payment_id',
    deletePaymentDraftsPaymentDraftIdPaymentsPaymentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/payment-drafts/:payment_draft_id/payments/:payment_id',
    patchPaymentDraftsPaymentDraftIdPaymentsPaymentIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
