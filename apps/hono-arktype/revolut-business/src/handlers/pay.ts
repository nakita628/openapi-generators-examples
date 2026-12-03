import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  IndicativeQuoteRequestSchema,
  PaymentRequirementsRequestSchema,
  TransactionPaymentRequestSchema,
} from '../components'

export const payHandler = new Hono()
  .post(
    '/pay',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', TransactionPaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pay/indicative-quote',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', IndicativeQuoteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pay/fields',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'revolut-api-timestamp?': 'string',
        'revolut-api-signature?': 'string',
      }),
    ),
    sValidator('json', PaymentRequirementsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
