import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const teamsHandler = new Hono().post(
  '/teams/activities',
  tbValidator(
    'json',
    Type.Object({
      conversation_id: Type.String({ description: 'The ID of the Teams conversation/activity' }),
      success: Type.Optional(
        Type.Boolean({ description: 'Used for styling the card conditionally', default: true }),
      ),
      text: Type.String({ description: 'The message text to be sent in the Teams card' }),
      card_block: Type.Optional(
        Type.Object({}, { description: 'The card block to be sent in the Teams card' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
