import { Elysia, t } from 'elysia'
import { ParticipantsModel } from './model'

export const participants = new Elysia()
  .post('/:Version/:group_id/participants', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ParticipantsModel.addGroupParticipantsParams,
    headers: ParticipantsModel.addGroupParticipantsHeaders,
    body: ParticipantsModel.addGroupParticipantsBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Add Group Participants',
      description: 'Add participants to group',
      operationId: 'addGroupParticipants',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/:Version/:group_id/participants', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ParticipantsModel.removeGroupParticipantsParams,
    headers: ParticipantsModel.removeGroupParticipantsHeaders,
    body: ParticipantsModel.removeGroupParticipantsBody,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      summary: 'Remove Group Participants',
      description: 'Remove participants from group',
      operationId: 'removeGroupParticipants',
      security: [{ bearerAuth: [] }],
    },
  })
