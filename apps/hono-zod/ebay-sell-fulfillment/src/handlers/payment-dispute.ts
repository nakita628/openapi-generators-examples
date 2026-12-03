import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AcceptPaymentDisputeRequestSchema,
  AddEvidencePaymentDisputeRequestSchema,
  ContestPaymentDisputeRequestSchema,
  UpdateEvidencePaymentDisputeRequestSchema,
} from '../components'

export const paymentDisputeHandler = new Hono()
  .get(
    '/payment_dispute/:payment_dispute_id',
    sValidator('param', z.object({ payment_dispute_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/accept',
    sValidator('param', z.object({ payment_dispute_id: z.string() })),
    sValidator('json', AcceptPaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_dispute/:payment_dispute_id/activity',
    sValidator('param', z.object({ payment_dispute_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/add_evidence',
    sValidator('param', z.object({ payment_dispute_id: z.string() })),
    sValidator('json', AddEvidencePaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/contest',
    sValidator('param', z.object({ payment_dispute_id: z.string() })),
    sValidator('json', ContestPaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_dispute/:payment_dispute_id/fetch_evidence_content',
    sValidator('param', z.object({ payment_dispute_id: z.string() })),
    sValidator('query', z.object({ evidence_id: z.string(), file_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/update_evidence',
    sValidator('param', z.object({ payment_dispute_id: z.string() })),
    sValidator('json', UpdateEvidencePaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/upload_evidence_file',
    sValidator('param', z.object({ payment_dispute_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
