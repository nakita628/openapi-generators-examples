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
  MeterSchema,
} from '../../components/schemas'
import { MetersModel } from './model'

export const meters = new Elysia()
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
    Meter: MeterSchema,
  })
  .get('/meters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: MetersModel.list_all_available_metersQuery,
    headers: MetersModel.list_all_available_metersHeaders,
    response: {
      200: MetersModel.list_all_available_metersResponse200,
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
      tags: ['meters'],
      summary: 'List all available meters',
      description:
        'Retrieves the list of meters configured for the site.\n\nThe sample responses show meters with and without group-by attributes.\n',
      operationId: 'list_all_available_meters',
      security: [{ BasicAuth: [] }],
    },
  })
