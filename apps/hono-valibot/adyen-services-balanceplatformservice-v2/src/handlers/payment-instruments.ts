import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
  .get('/paymentInstruments/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/paymentInstruments/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', PaymentInstrumentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/networkTokenActivationData',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentInstruments/:id/networkTokenActivationData',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', NetworkTokenActivationDataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/networkTokens',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/reveal',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/transactionRules',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    sValidator('param', v.object({ paymentInstrumentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    sValidator('param', v.object({ paymentInstrumentId: v.string() })),
    sValidator('json', AuthorisedCardUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    sValidator('param', v.object({ paymentInstrumentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    sValidator('param', v.object({ paymentInstrumentId: v.string() })),
    sValidator('json', AuthorisedCardUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
