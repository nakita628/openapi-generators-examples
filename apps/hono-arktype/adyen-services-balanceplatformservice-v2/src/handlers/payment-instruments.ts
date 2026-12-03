import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  NetworkTokenActivationDataRequestSchema,
  PaymentInstrumentInfoSchema,
  PaymentInstrumentRevealRequestSchema,
  PaymentInstrumentUpdateRequestSchema,
  AuthorisedCardUsersSchema,
} from '../components'

export const paymentInstrumentsHandler = new Hono()
  .post('/paymentInstruments', sValidator('json', PaymentInstrumentInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/paymentInstruments/reveal',
    sValidator('json', PaymentInstrumentRevealRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/paymentInstruments/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/paymentInstruments/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', PaymentInstrumentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/networkTokenActivationData',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentInstruments/:id/networkTokenActivationData',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', NetworkTokenActivationDataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/networkTokens',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/paymentInstruments/:id/reveal', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/paymentInstruments/:id/transactionRules',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    sValidator('param', type({ paymentInstrumentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    sValidator('param', type({ paymentInstrumentId: 'string' })),
    sValidator('json', AuthorisedCardUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    sValidator('param', type({ paymentInstrumentId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    sValidator('param', type({ paymentInstrumentId: 'string' })),
    sValidator('json', AuthorisedCardUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
