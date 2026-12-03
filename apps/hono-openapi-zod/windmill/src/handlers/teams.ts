import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
    z.object({
      conversation_id: z
        .string()
        .meta({ description: 'The ID of the Teams conversation/activity' }),
      success: z
        .boolean()
        .default(true)
        .meta({ description: 'Used for styling the card conditionally' })
        .exactOptional(),
      text: z.string().meta({ description: 'The message text to be sent in the Teams card' }),
      card_block: z
        .object({})
        .meta({ description: 'The card block to be sent in the Teams card' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
