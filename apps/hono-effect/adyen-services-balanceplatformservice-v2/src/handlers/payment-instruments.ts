import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  NetworkTokenActivationDataRequestSchema,
  PaymentInstrumentInfoSchema,
  PaymentInstrumentRevealRequestSchema,
  PaymentInstrumentUpdateRequestSchema,
  AuthorisedCardUsersSchema,
} from '../components'

export const paymentInstrumentsHandler = new Hono()
  .post(
    '/paymentInstruments',
    sValidator('json', Schema.toStandardSchemaV1(PaymentInstrumentInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentInstruments/reveal',
    sValidator('json', Schema.toStandardSchemaV1(PaymentInstrumentRevealRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentInstruments/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(PaymentInstrumentUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/networkTokenActivationData',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentInstruments/:id/networkTokenActivationData',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(NetworkTokenActivationDataRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/networkTokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/reveal',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:id/transactionRules',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentInstrumentId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentInstrumentId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthorisedCardUsersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentInstrumentId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/paymentInstruments/:paymentInstrumentId/authorisedCardUsers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentInstrumentId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AuthorisedCardUsersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
