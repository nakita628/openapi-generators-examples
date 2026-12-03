import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const teamsHandler = new Hono().post(
  '/teams/activities',
  sValidator(
    'json',
    type({
      conversation_id: type('string').describe('The ID of the Teams conversation/activity'),
      'success?': type('boolean').describe('Used for styling the card conditionally'),
      text: type('string').describe('The message text to be sent in the Teams card'),
      'card_block?': type({}).describe('The card block to be sent in the Teams card'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
