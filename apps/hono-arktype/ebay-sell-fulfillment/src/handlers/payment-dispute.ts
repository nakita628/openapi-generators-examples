import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AcceptPaymentDisputeRequestSchema,
  AddEvidencePaymentDisputeRequestSchema,
  ContestPaymentDisputeRequestSchema,
  UpdateEvidencePaymentDisputeRequestSchema,
} from '../components'

export const paymentDisputeHandler = new Hono()
  .get(
    '/payment_dispute/:payment_dispute_id',
    sValidator('param', type({ payment_dispute_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/accept',
    sValidator('param', type({ payment_dispute_id: 'string' })),
    sValidator('json', AcceptPaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_dispute/:payment_dispute_id/activity',
    sValidator('param', type({ payment_dispute_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/add_evidence',
    sValidator('param', type({ payment_dispute_id: 'string' })),
    sValidator('json', AddEvidencePaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/contest',
    sValidator('param', type({ payment_dispute_id: 'string' })),
    sValidator('json', ContestPaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_dispute/:payment_dispute_id/fetch_evidence_content',
    sValidator('param', type({ payment_dispute_id: 'string' })),
    sValidator('query', type({ evidence_id: 'string', file_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/update_evidence',
    sValidator('param', type({ payment_dispute_id: 'string' })),
    sValidator('json', UpdateEvidencePaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/upload_evidence_file',
    sValidator('param', type({ payment_dispute_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
