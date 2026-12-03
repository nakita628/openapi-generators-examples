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
  SitePcMetaRecordSchema,
} from '../../components/schemas'
import { SitePcMetaRecordsModel } from './model'

export const sitePcMetaRecords = new Elysia()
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
    SitePcMetaRecord: SitePcMetaRecordSchema,
  })
  .get('/site_pc_meta_records', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SitePcMetaRecordsModel.list_site_pc_meta_recordsQuery,
    headers: SitePcMetaRecordsModel.list_site_pc_meta_recordsHeaders,
    response: {
      200: SitePcMetaRecordsModel.list_site_pc_meta_recordsResponse200,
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
      tags: ['site_pc_meta_records'],
      summary: 'List site pc meta records',
      operationId: 'list_site_pc_meta_records',
      security: [{ BasicAuth: [] }],
    },
  })
