import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { CallsParticipantsAddModel } from './model'

export const callsParticipantsAdd = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/calls.participants.add', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CallsParticipantsAddModel.calls_participants_addHeaders,
    body: CallsParticipantsAddModel.calls_participants_addBody,
    response: {
      200: CallsParticipantsAddModel.calls_participants_addResponse200,
      default: CallsParticipantsAddModel.calls_participants_addResponsedefault,
    },
    detail: {
      tags: ['calls.participants', 'calls'],
      description: 'Registers new participants added to a Call.',
      operationId: 'calls_participants_add',
      security: [{ slackAuth: ['calls:write'] }],
    },
  })
