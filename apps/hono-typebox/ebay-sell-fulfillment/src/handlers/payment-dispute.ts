import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AcceptPaymentDisputeRequestSchema,
  AddEvidencePaymentDisputeRequestSchema,
  ContestPaymentDisputeRequestSchema,
  UpdateEvidencePaymentDisputeRequestSchema,
} from '../components'

export const paymentDisputeHandler = new Hono()
  .get(
    '/payment_dispute/:payment_dispute_id',
    tbValidator('param', Type.Object({ payment_dispute_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/accept',
    tbValidator('param', Type.Object({ payment_dispute_id: Type.String() })),
    tbValidator('json', AcceptPaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_dispute/:payment_dispute_id/activity',
    tbValidator('param', Type.Object({ payment_dispute_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/add_evidence',
    tbValidator('param', Type.Object({ payment_dispute_id: Type.String() })),
    tbValidator('json', AddEvidencePaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/contest',
    tbValidator('param', Type.Object({ payment_dispute_id: Type.String() })),
    tbValidator('json', ContestPaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_dispute/:payment_dispute_id/fetch_evidence_content',
    tbValidator('param', Type.Object({ payment_dispute_id: Type.String() })),
    tbValidator('query', Type.Object({ evidence_id: Type.String(), file_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/update_evidence',
    tbValidator('param', Type.Object({ payment_dispute_id: Type.String() })),
    tbValidator('json', UpdateEvidencePaymentDisputeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/upload_evidence_file',
    tbValidator('param', Type.Object({ payment_dispute_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
