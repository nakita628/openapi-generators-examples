import { Elysia } from 'elysia'
import { RecordSchema } from '../../components/schemas'
import { RecordsFormatModel } from './model'

export const recordsFormat = new Elysia()
  .model({ Record: RecordSchema })
  .get('/records.:format', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RecordsFormatModel.getRecordsByFormatParams,
    query: RecordsFormatModel.getRecordsByFormatQuery,
    headers: RecordsFormatModel.getRecordsByFormatHeaders,
    response: {
      200: RecordsFormatModel.getRecordsByFormatResponse200,
      400: RecordsFormatModel.getRecordsByFormatResponse400,
      403: RecordsFormatModel.getRecordsByFormatResponse403,
    },
    detail: {
      tags: ['API calls'],
      summary: 'Run queries against DigitalNZ metadata search service.',
      description:
        'This is the main search endpoint allowing queries against the records database.',
      operationId: 'getRecords.ByFormat',
    },
  })
