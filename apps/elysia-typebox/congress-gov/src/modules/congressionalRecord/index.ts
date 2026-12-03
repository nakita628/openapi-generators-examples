import { Elysia, t } from 'elysia'
import { CongressionalRecordSchema, IssuesSchema } from '../../components/schemas'
import { CongressionalRecordModel } from './model'

export const congressionalRecord = new Elysia()
  .model({ CongressionalRecord: CongressionalRecordSchema, Issues: IssuesSchema })
  .get('/congressional-record', ({ query }) => { throw new Error('Not implemented') }, {
    query: CongressionalRecordModel.getCongressionalRecordsQuery,
    response: { 200: 'CongressionalRecord', 400: t.Void() },
    detail: {
      tags: ['congressional-record'],
      summary: 'Returns a list of congressional record issues sorted by most recent.',
      description: 'Returns a list of congressional record issues sorted by most recent.',
      operationId: 'getCongressionalRecords',
    },
  })
