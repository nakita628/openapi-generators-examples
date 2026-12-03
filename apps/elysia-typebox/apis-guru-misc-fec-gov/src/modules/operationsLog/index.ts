import { Elysia } from 'elysia'
import {
  OffsetInfoSchema,
  OperationsLogSchema,
  OperationsLogPageSchema,
} from '../../components/schemas'
import { OperationsLogModel } from './model'

export const operationsLog = new Elysia()
  .model({
    OffsetInfo: OffsetInfoSchema,
    OperationsLog: OperationsLogSchema,
    OperationsLogPage: OperationsLogPageSchema,
  })
  .get('/operations-log', ({ query }) => { throw new Error('Not implemented') }, {
    query: OperationsLogModel.getOperationsLogQuery,
    response: { default: 'OperationsLogPage' },
    detail: {
      tags: ['filings'],
      description:
        '\nThe Operations log contains details of each report loaded into the database. It is primarily\nused as status check to determine when all of the data processes, from initial entry through\nreview are complete.\n',
      operationId: 'getOperationsLog',
    },
  })
