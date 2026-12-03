import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AcceptPaymentDisputeRequestSchema,
  AddEvidencePaymentDisputeRequestSchema,
  ContestPaymentDisputeRequestSchema,
  UpdateEvidencePaymentDisputeRequestSchema,
} from '../components'

export const paymentDisputeHandler = new Hono()
  .get(
    '/payment_dispute/:payment_dispute_id',
    sValidator('param', v.object({ payment_dispute_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/accept',
    sValidator('param', v.object({ payment_dispute_id: v.string() })),
    sValidator('json', AcceptPaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_dispute/:payment_dispute_id/activity',
    sValidator('param', v.object({ payment_dispute_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/add_evidence',
    sValidator('param', v.object({ payment_dispute_id: v.string() })),
    sValidator('json', AddEvidencePaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/contest',
    sValidator('param', v.object({ payment_dispute_id: v.string() })),
    sValidator('json', ContestPaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_dispute/:payment_dispute_id/fetch_evidence_content',
    sValidator('param', v.object({ payment_dispute_id: v.string() })),
    sValidator('query', v.object({ evidence_id: v.string(), file_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/update_evidence',
    sValidator('param', v.object({ payment_dispute_id: v.string() })),
    sValidator('json', UpdateEvidencePaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/upload_evidence_file',
    sValidator('param', v.object({ payment_dispute_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
