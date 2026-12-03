import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  NetworkTokenActivationDataRequestSchema,
  PaymentInstrumentInfoSchema,
  PaymentInstrumentRevealRequestSchema,
  PaymentInstrumentUpdateRequestSchema,
  AuthorisedCardUsersSchema,
} from '../components'

export const paymentInstrumentsHandler = new Hono()
  .post('/paymentInstruments', tbValidator('json', PaymentInstrumentInfoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/paymentInstruments/reveal',
    tbValidator('json', PaymentInstrumentRevealRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentInstruments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PaymentInstrumentUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/networkTokenActivationData',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentInstruments/:id/networkTokenActivationData',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', NetworkTokenActivationDataRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/networkTokens',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/reveal',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/transactionRules',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    tbValidator('param', Type.Object({ paymentInstrumentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    tbValidator('param', Type.Object({ paymentInstrumentId: Type.String() })),
    tbValidator('json', AuthorisedCardUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    tbValidator('param', Type.Object({ paymentInstrumentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    tbValidator('param', Type.Object({ paymentInstrumentId: Type.String() })),
    tbValidator('json', AuthorisedCardUsersSchema),
    (c) => { throw new Error('Not implemented') },
  )
