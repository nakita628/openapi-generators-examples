import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { CallsEndModel } from './model'

export const callsEnd = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/calls.end', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CallsEndModel.calls_endHeaders,
    body: CallsEndModel.calls_endBody,
    response: {
      200: CallsEndModel.calls_endResponse200,
      default: CallsEndModel.calls_endResponsedefault,
    },
    detail: {
      tags: ['calls'],
      description: 'Ends a Call.',
      operationId: 'calls_end',
      security: [{ slackAuth: ['calls:write'] }],
    },
  })
