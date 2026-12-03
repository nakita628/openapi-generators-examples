import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { CallsAddModel } from './model'

export const callsAdd = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/calls.add', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CallsAddModel.calls_addHeaders,
    body: CallsAddModel.calls_addBody,
    response: {
      200: CallsAddModel.calls_addResponse200,
      default: CallsAddModel.calls_addResponsedefault,
    },
    detail: {
      tags: ['calls'],
      description: 'Registers a new Call.',
      operationId: 'calls_add',
      security: [{ slackAuth: ['calls:write'] }],
    },
  })
