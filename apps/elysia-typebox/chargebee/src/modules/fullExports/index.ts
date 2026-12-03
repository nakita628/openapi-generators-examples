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
  FullExportSchema,
} from '../../components/schemas'
import { FullExportsModel } from './model'

export const fullExports = new Elysia()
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
    FullExport: FullExportSchema,
  })
  .get('/full_exports/status', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: FullExportsModel.retrieve_full_export_statusQuery,
    headers: FullExportsModel.retrieve_full_export_statusHeaders,
    response: {
      200: FullExportsModel.retrieve_full_export_statusResponse200,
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
      tags: ['full_exports'],
      summary: 'Retrieve full export status',
      description: 'This endpoint retrieves the status of your data export request.\n',
      operationId: 'retrieve_full_export_status',
      security: [{ BasicAuth: [] }],
    },
  })
