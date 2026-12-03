import { Elysia } from 'elysia'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  EstimateSchema,
  InvoiceSchema,
  UnbilledChargeSchema,
} from '../../components/schemas'
import { UnbilledChargesModel } from './model'

export const unbilledCharges = new Elysia()
  .model({
    _400: _400Schema,
    _401: _401Schema,
    _403: _403Schema,
    _404: _404Schema,
    _405: _405Schema,
    _409: _409Schema,
    _422: _422Schema,
    _429: _429Schema,
    _500: _500Schema,
    _503: _503Schema,
    Estimate: EstimateSchema,
    Invoice: InvoiceSchema,
    UnbilledCharge: UnbilledChargeSchema,
  })
  .post('/unbilled_charges/:unbilled-charge-id/delete', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: UnbilledChargesModel.delete_an_unbilled_chargeParams,
    headers: UnbilledChargesModel.delete_an_unbilled_chargeHeaders,
    response: {
      200: UnbilledChargesModel.delete_an_unbilled_chargeResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['unbilled_charges'],
      summary: 'Delete an unbilled charge',
      description:
        'Use this API to delete an unbilled charge by specifying the id of the charge.\n',
      operationId: 'delete_an_unbilled_charge',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/unbilled_charges/invoice_now_estimate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UnbilledChargesModel.create_an_estimate_for_unbilled_chargesHeaders,
    body: UnbilledChargesModel.create_an_estimate_for_unbilled_chargesBody,
    response: {
      200: UnbilledChargesModel.create_an_estimate_for_unbilled_chargesResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['unbilled_charges'],
      summary: 'Create an estimate for unbilled charges',
      description:
        'This is similar to the "Create an invoice for unbilled charges" API but no invoice will be created, only an estimate for this operation is created.\n\nIn the estimate response,\n\n* **estimate.invoice_estimates** is an array of **estimate.invoice_estimate**. This has the details of the invoices that will be generated now.\n\n**Note:**\n\n* This API when invoked does not perform the actual operation. It just generates an estimate.\n* Both *subscription_id* and *customer_id* parameters should not be given at the same time.\n',
      operationId: 'create_an_estimate_for_unbilled_charges',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/unbilled_charges/invoice_unbilled_charges', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UnbilledChargesModel.create_an_invoice_for_unbilled_chargesHeaders,
    body: UnbilledChargesModel.create_an_invoice_for_unbilled_chargesBody,
    response: {
      200: UnbilledChargesModel.create_an_invoice_for_unbilled_chargesResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['unbilled_charges'],
      summary: 'Create an invoice for unbilled charges',
      description:
        "Use this API to bill the [unbilled charges](https://www.chargebee.com/docs/unbilled-charges.html). Available Credits and Excess Payments will automatically be applied while creating the invoice.\n\nIf the *Auto Collection* is turned on for the particular customer, the invoice will be created in payment_due state and the payment collection will be scheduled immediately.\n\nDuring invoice creation, the PO number for the line items will be filled from the subscription's current PO number, if available.\n\nIf no recurring item is present in the created invoice, the invoice will be marked as recurring=false.\n\nIf consolidated invoicing is enabled and the parameter 'customer_id' is passed, multiple invoices can be created based on the following factors.\n\n* Currency\n* PO number if 'Group by PO number' is enabled\n* Shipping address\n* Auto Collection\n* Payment method\n",
      operationId: 'create_an_invoice_for_unbilled_charges',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/unbilled_charges', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: UnbilledChargesModel.list_unbilled_chargesQuery,
    headers: UnbilledChargesModel.list_unbilled_chargesHeaders,
    response: {
      200: UnbilledChargesModel.list_unbilled_chargesResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['unbilled_charges'],
      summary: 'List unbilled charges',
      description: 'This endpoint lists all the unbilled charges.\n',
      operationId: 'list_unbilled_charges',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/unbilled_charges', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UnbilledChargesModel.create_unbilled_charges_for_item_subscriptionHeaders,
    body: UnbilledChargesModel.create_unbilled_charges_for_item_subscriptionBody,
    response: {
      200: UnbilledChargesModel.create_unbilled_charges_for_item_subscriptionResponse200,
      400: '_400',
      401: '_401',
      403: '_403',
      404: '_404',
      405: '_405',
      409: '_409',
      422: '_422',
      429: '_429',
      500: '_500',
      503: '_503',
    },
    detail: {
      tags: ['unbilled_charges'],
      summary: 'Create unbilled charges for item subscription',
      description: 'This endpoint creates unbilled charges for a subscription.\n',
      operationId: 'create_unbilled_charges_for_item_subscription',
      security: [{ BasicAuth: [] }],
    },
  })
