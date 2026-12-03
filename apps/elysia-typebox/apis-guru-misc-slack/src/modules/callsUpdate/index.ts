import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { CallsUpdateModel } from './model'

export const callsUpdate = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/calls.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CallsUpdateModel.calls_updateHeaders,
    body: CallsUpdateModel.calls_updateBody,
    response: {
      200: CallsUpdateModel.calls_updateResponse200,
      default: CallsUpdateModel.calls_updateResponsedefault,
    },
    detail: {
      tags: ['calls'],
      description: 'Updates information about a Call.',
      operationId: 'calls_update',
      security: [{ slackAuth: ['calls:write'] }],
    },
  })
