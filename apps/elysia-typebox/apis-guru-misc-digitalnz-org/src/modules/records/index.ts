import { Elysia } from 'elysia'
import { RecordSchema } from '../../components/schemas'
import { RecordsModel } from './model'

export const records = new Elysia()
  .model({ Record: RecordSchema })
  .get('/records/:record_id/more_like_this.:format', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: RecordsModel.getRecordsByRecordIdMoreLikeThisByFormatParams,
    query: RecordsModel.getRecordsByRecordIdMoreLikeThisByFormatQuery,
    headers: RecordsModel.getRecordsByRecordIdMoreLikeThisByFormatHeaders,
    response: {
      200: RecordsModel.getRecordsByRecordIdMoreLikeThisByFormatResponse200,
      403: RecordsModel.getRecordsByRecordIdMoreLikeThisByFormatResponse403,
      404: RecordsModel.getRecordsByRecordIdMoreLikeThisByFormatResponse404,
    },
    detail: {
      tags: ['API calls'],
      summary: 'The "More Like This" call returns similar records to the specified ID.\n',
      description:
        'This feature returns a set of search results that are similar (ie have similar metadata) to a specific record.\n',
      operationId: 'getRecordsByRecord_idMore_like_this.ByFormat',
    },
  })
