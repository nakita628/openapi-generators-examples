import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreatePaymentDraftRequestSchema,
  PaymentRequestSchema,
  UpdateDraftPaymentRequestSchema,
  UpdatePaymentDraftRequestSchema,
} from '../components'

export const paymentDraftsHandler = new Hono()
  .get(
    '/payment-drafts',
    sValidator('query', type({ 'source?': "'api' | 'integration' | 'email' | 'all'" })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment-drafts',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', CreatePaymentDraftRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/payment-drafts/:payment_draft_id',
    sValidator('param', type({ payment_draft_id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment-drafts/:payment_draft_id',
    sValidator('param', type({ payment_draft_id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/payment-drafts/:payment_draft_id',
    sValidator('param', type({ payment_draft_id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', UpdatePaymentDraftRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/payment-drafts/:payment_draft_id/payments',
    sValidator('param', type({ payment_draft_id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/payment-drafts/:payment_draft_id/payments/:payment_id',
    sValidator('param', type({ payment_draft_id: 'string.uuid', payment_id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/payment-drafts/:payment_draft_id/payments/:payment_id',
    sValidator('param', type({ payment_draft_id: 'string.uuid', payment_id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', UpdateDraftPaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
