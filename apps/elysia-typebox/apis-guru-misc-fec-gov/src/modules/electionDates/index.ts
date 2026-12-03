import { Elysia } from 'elysia'
import { ElectionDateSchema, OffsetInfoSchema } from '../../components/schemas'
import { ElectionDatesModel } from './model'

export const electionDates = new Elysia()
  .model({ ElectionDate: ElectionDateSchema, OffsetInfo: OffsetInfoSchema })
  .get('/election-dates', ({ query }) => { throw new Error('Not implemented') }, {
    query: ElectionDatesModel.getElectionDatesQuery,
    response: { default: ElectionDatesModel.getElectionDatesResponsedefault },
    detail: {
      tags: ['dates'],
      description: '\nFEC election dates since 1995.\n',
      operationId: 'getElectionDates',
    },
  })
