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
  CreditUnitSchema,
} from '../../components/schemas'
import { CreditUnitsModel } from './model'

export const creditUnits = new Elysia()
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
    CreditUnit: CreditUnitSchema,
  })
  .get('/credit_units', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CreditUnitsModel.list_credit_unitsQuery,
    headers: CreditUnitsModel.list_credit_unitsHeaders,
    response: {
      200: CreditUnitsModel.list_credit_unitsResponse200,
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
      tags: ['credit_units'],
      summary: 'List credit units',
      description:
        'Retrieves a paginated list of credit units meeting **all** the conditions specified in the filter parameters.\n',
      operationId: 'list_credit_units',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/credit_units', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreditUnitsModel.create_a_credit_unitHeaders,
    body: CreditUnitsModel.create_a_credit_unitBody,
    response: {
      200: CreditUnitsModel.create_a_credit_unitResponse200,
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
      tags: ['credit_units'],
      summary: 'Create a credit unit',
      description: 'Creates a new credit unit in the `active` status.\n',
      operationId: 'create_a_credit_unit',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/credit_units/:credit-unit-id/archive_command', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CreditUnitsModel.archive_a_credit_unitParams,
    headers: CreditUnitsModel.archive_a_credit_unitHeaders,
    response: {
      200: CreditUnitsModel.archive_a_credit_unitResponse200,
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
      tags: ['credit_units'],
      summary: 'Archive a credit unit',
      description:
        'Archives an `active` credit unit. Once archived, the credit unit can no longer be used to create grant configurations for items and grant configuration overrides for subscriptions. Any grants that were already configured for this credit unit will continue to be effective.\n',
      operationId: 'archive_a_credit_unit',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/credit_units/:credit-unit-id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CreditUnitsModel.update_a_credit_unitParams,
    headers: CreditUnitsModel.update_a_credit_unitHeaders,
    body: CreditUnitsModel.update_a_credit_unitBody,
    response: {
      200: CreditUnitsModel.update_a_credit_unitResponse200,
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
      tags: ['credit_units'],
      summary: 'Update a credit unit',
      description: 'Updates an existing credit unit.\n',
      operationId: 'update_a_credit_unit',
      security: [{ BasicAuth: [] }],
    },
  })
  .post('/credit_units/:credit-unit-id/reactivate_command', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CreditUnitsModel.reactivate_a_credit_unitParams,
    headers: CreditUnitsModel.reactivate_a_credit_unitHeaders,
    response: {
      200: CreditUnitsModel.reactivate_a_credit_unitResponse200,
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
      tags: ['credit_units'],
      summary: 'Reactivate a credit unit',
      description:
        'Reactivates an `archived` credit unit. Once reactivated, the credit unit can be used to configure grants for plans, add-ons, and charges, as well as grant configuration overrides for subscriptions.\n',
      operationId: 'reactivate_a_credit_unit',
      security: [{ BasicAuth: [] }],
    },
  })
