import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const teamsHandler = new Hono().post(
  '/teams/activities',
  describeRoute({
    summary: 'send update to Microsoft Teams activity',
    description: 'Respond to a Microsoft Teams activity after a workspace command is run',
    operationId: 'sendMessageToConversation',
    tags: ['teams'],
    responses: { '200': { description: 'Activity processed successfully' } },
  }),
  validator(
    'json',
    v.object({
      conversation_id: v.pipe(
        v.string(),
        v.description('The ID of the Teams conversation/activity'),
      ),
      success: v.pipe(
        v.optional(v.boolean(), true),
        v.description('Used for styling the card conditionally'),
      ),
      text: v.pipe(v.string(), v.description('The message text to be sent in the Teams card')),
      card_block: v.optional(
        v.pipe(v.object({}), v.description('The card block to be sent in the Teams card')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
