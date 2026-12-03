import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  AcceptPaymentDisputeRequestSchema,
  AddEvidencePaymentDisputeRequestSchema,
  ContestPaymentDisputeRequestSchema,
  UpdateEvidencePaymentDisputeRequestSchema,
} from '../components'

export const paymentDisputeHandler = new Hono()
  .get(
    '/payment_dispute/:payment_dispute_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payment_dispute_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/accept',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payment_dispute_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AcceptPaymentDisputeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_dispute/:payment_dispute_id/activity',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payment_dispute_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/add_evidence',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payment_dispute_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AddEvidencePaymentDisputeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/contest',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payment_dispute_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ContestPaymentDisputeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment_dispute/:payment_dispute_id/fetch_evidence_content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payment_dispute_id: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ evidence_id: Schema.String, file_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/update_evidence',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payment_dispute_id: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateEvidencePaymentDisputeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment_dispute/:payment_dispute_id/upload_evidence_file',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payment_dispute_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
