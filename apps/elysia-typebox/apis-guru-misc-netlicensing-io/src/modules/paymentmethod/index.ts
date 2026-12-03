import { Elysia, t } from 'elysia'
import { InfosSchema, ItemsSchema, NetlicensingSchema } from '../../components/schemas'
import { PaymentmethodModel } from './model'

export const paymentmethod = new Elysia()
  .model({ Infos: InfosSchema, Items: ItemsSchema, Netlicensing: NetlicensingSchema })
  .get('/paymentmethod', () => { throw new Error('Not implemented') }, {
    response: {
      200: PaymentmethodModel.listPaymentMethodsResponse200,
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Payment Method'],
      summary: 'List Payment Methods',
      description: 'Return a list of all Payment Methods for the current Vendor',
      operationId: 'listPaymentMethods',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/paymentmethod/:paymentMethodNumber', ({ params }) => { throw new Error('Not implemented') }, {
    params: PaymentmethodModel.getPaymentMethodParams,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Payment Method'],
      summary: 'Get Payment Method',
      description: "Return a Payment Method info by 'paymentMethodNumber'",
      operationId: 'getPaymentMethod',
      security: [{ basicAuth: [] }],
    },
  })
  .post('/paymentmethod/:paymentMethodNumber', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PaymentmethodModel.updatePaymentMethodParams,
    body: PaymentmethodModel.updatePaymentMethodBody,
    response: { 200: 'Netlicensing', 400: t.Void(), 403: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Payment Method'],
      summary: 'Update Payment Method',
      description:
        'Sets the provided properties to a Payment Method. Return an updated Payment Method',
      operationId: 'updatePaymentMethod',
      security: [{ basicAuth: [] }],
    },
  })
