import { Elysia } from 'elysia'
import {
  ActionSchema,
  BillingSchema,
  InvoiceSchema,
  SubscriptionSchema,
  AccountPlanIdSchema,
  AddressSchema,
  CitySchema,
  CountrySchema,
  CouponsSchema,
  CurrencyCodeSchema,
  EmailSchema,
  FirstNameSchema,
  IdSchema,
  LastNameSchema,
  RegistrationNumberSchema,
  TargetIdsSchema,
  VatSchema,
  ZipCodeSchema,
} from '../../components/schemas'
import { BillingModel } from './model'

export const billing = new Elysia()
  .model({
    Action: ActionSchema,
    Billing: BillingSchema,
    Invoice: InvoiceSchema,
    Subscription: SubscriptionSchema,
    AccountPlanId: AccountPlanIdSchema,
    Address: AddressSchema,
    City: CitySchema,
    Country: CountrySchema,
    Coupons: CouponsSchema,
    CurrencyCode: CurrencyCodeSchema,
    Email: EmailSchema,
    FirstName: FirstNameSchema,
    Id: IdSchema,
    LastName: LastNameSchema,
    RegistrationNumber: RegistrationNumberSchema,
    TargetIds: TargetIdsSchema,
    Vat: VatSchema,
    ZipCode: ZipCodeSchema,
  })
  .get('/billing', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Billing' },
    detail: {
      tags: ['Account'],
      summary: 'Retrieve billing information',
      operationId: 'getBilling',
    },
  })
  .put('/billing', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Billing',
    response: {
      200: 'Billing',
      401: BillingModel.putBillingResponse401,
      403: BillingModel.putBillingResponse403,
    },
    detail: { tags: ['Account'], summary: 'Update billing information', operationId: 'putBilling' },
  })
  .patch('/billing', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Billing',
    response: {
      200: 'Billing',
      401: BillingModel.patchBillingResponse401,
      403: BillingModel.patchBillingResponse403,
    },
    detail: {
      tags: ['Account'],
      summary: 'Partial update billing information',
      operationId: 'patchBilling',
    },
  })
  .post('/billing/actions', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TargetIds',
    response: { 200: 'Action' },
    detail: {
      tags: ['Account'],
      summary: 'Action that should be taken to enable the selected targets',
      operationId: 'postBillingActions',
    },
  })
  .post('/billing/estimate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Subscription',
    response: {
      200: 'Invoice',
      400: BillingModel.postBillingEstimateResponse400,
      401: BillingModel.postBillingEstimateResponse401,
      403: BillingModel.postBillingEstimateResponse403,
    },
    detail: {
      tags: ['Account'],
      summary: 'Estimate costs of updating a subscription',
      operationId: 'postBillingEstimate',
    },
  })
  .post('/billing/subscribe', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Subscription',
    response: {
      200: 'Invoice',
      400: BillingModel.postBillingSubscribeResponse400,
      401: BillingModel.postBillingSubscribeResponse401,
      403: BillingModel.postBillingSubscribeResponse403,
    },
    detail: {
      tags: ['Account'],
      summary: 'Update a subscription',
      operationId: 'postBillingSubscribe',
    },
  })
