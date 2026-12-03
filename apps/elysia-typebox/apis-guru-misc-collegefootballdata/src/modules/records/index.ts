import { Elysia, t } from 'elysia'
import { TeamRecordSchema } from '../../components/schemas'
import { RecordsModel } from './model'

export const records = new Elysia()
  .model({ TeamRecord: TeamRecordSchema })
  .get('/records', ({ query }) => { throw new Error('Not implemented') }, {
    query: RecordsModel.getTeamRecordsQuery,
    response: { 200: RecordsModel.getTeamRecordsResponse200, 400: t.Void() },
    detail: {
      tags: ['games'],
      summary: 'Team records',
      description: 'Get team records by year',
      operationId: 'getTeamRecords',
    },
  })
