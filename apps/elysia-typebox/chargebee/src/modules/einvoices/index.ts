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
  EinvoiceSchema,
} from '../../components/schemas'
import { EinvoicesModel } from './model'

export const einvoices = new Elysia()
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
    Einvoice: EinvoiceSchema,
  })
  .get('/einvoices', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EinvoicesModel.listEInvoicesQuery,
    headers: EinvoicesModel.listEInvoicesHeaders,
    response: {
      200: EinvoicesModel.listEInvoicesResponse200,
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
      tags: ['einvoices'],
      summary: 'List e-invoices',
      description:
        'Returns a list of e-invoices. You can filter by id, reference id, updated at, invoice id, or credit note id.\n',
      operationId: 'list_e-invoices',
      security: [{ BasicAuth: [] }],
    },
  })
  .get('/einvoices/:einvoice-id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EinvoicesModel.retrieveAnEInvoiceParams,
    headers: EinvoicesModel.retrieveAnEInvoiceHeaders,
    response: {
      200: EinvoicesModel.retrieveAnEInvoiceResponse200,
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
      tags: ['einvoices'],
      summary: 'Retrieve an e-invoice',
      description: 'Retrieve the e-invoice for the specified e-invoice id (`einvoice_id`).\n',
      operationId: 'retrieve_an_e-invoice',
      security: [{ BasicAuth: [] }],
    },
  })
