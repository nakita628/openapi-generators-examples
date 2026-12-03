import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { CallsInfoModel } from './model'

export const callsInfo = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .get('/calls.info', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CallsInfoModel.calls_infoQuery,
    headers: CallsInfoModel.calls_infoHeaders,
    response: {
      200: CallsInfoModel.calls_infoResponse200,
      default: CallsInfoModel.calls_infoResponsedefault,
    },
    detail: {
      tags: ['calls'],
      description: 'Returns information about a Call.',
      operationId: 'calls_info',
      security: [{ slackAuth: ['calls:read'] }],
    },
  })
