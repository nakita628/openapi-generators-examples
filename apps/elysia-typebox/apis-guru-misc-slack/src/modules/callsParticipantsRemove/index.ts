import { Elysia } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'
import { CallsParticipantsRemoveModel } from './model'

export const callsParticipantsRemove = new Elysia()
  .model({ DefsOkFalse: DefsOkFalseSchema, DefsOkTrue: DefsOkTrueSchema })
  .post('/calls.participants.remove', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CallsParticipantsRemoveModel.calls_participants_removeHeaders,
    body: CallsParticipantsRemoveModel.calls_participants_removeBody,
    response: {
      200: CallsParticipantsRemoveModel.calls_participants_removeResponse200,
      default: CallsParticipantsRemoveModel.calls_participants_removeResponsedefault,
    },
    detail: {
      tags: ['calls.participants', 'calls'],
      description: 'Registers participants removed from a Call.',
      operationId: 'calls_participants_remove',
      security: [{ slackAuth: ['calls:write'] }],
    },
  })
