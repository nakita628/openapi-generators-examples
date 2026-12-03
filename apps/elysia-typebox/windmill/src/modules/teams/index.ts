import { Elysia, t } from 'elysia'
import { TeamsModel } from './model'

export const teams = new Elysia().post('/teams/activities', ({ body }) => { throw new Error('Not implemented') }, {
  body: TeamsModel.sendMessageToConversationBody,
  response: { 200: t.Void() },
  detail: {
    tags: ['teams'],
    summary: 'send update to Microsoft Teams activity',
    description: 'Respond to a Microsoft Teams activity after a workspace command is run',
    operationId: 'sendMessageToConversation',
  },
})
