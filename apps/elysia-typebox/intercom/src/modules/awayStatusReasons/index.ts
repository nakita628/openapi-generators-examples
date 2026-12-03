import { Elysia } from 'elysia'
import {
  AwayStatusReasonSchema,
  AwayStatusReasonListSchema,
  ErrorSchema,
} from '../../components/schemas'
import { AwayStatusReasonsModel } from './model'

export const awayStatusReasons = new Elysia()
  .model({
    AwayStatusReason: AwayStatusReasonSchema,
    AwayStatusReasonList: AwayStatusReasonListSchema,
    Error: ErrorSchema,
  })
  .get('/away_status_reasons', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AwayStatusReasonsModel.listAwayStatusReasonsHeaders,
    response: { 200: 'AwayStatusReasonList', 401: 'Error' },
    detail: {
      tags: ['Away Status Reasons'],
      summary: 'List all away status reasons',
      description:
        'Returns a list of all away status reasons configured for the workspace, including deleted ones.',
      operationId: 'listAwayStatusReasons',
    },
  })
