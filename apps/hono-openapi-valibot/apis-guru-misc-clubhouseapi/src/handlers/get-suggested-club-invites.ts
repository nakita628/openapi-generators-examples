import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const getSuggestedClubInvitesHandler = new Hono().post(
  '/get_suggested_club_invites',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { empty: { value: { success: true, suggested_invites: [] } } },
          },
        },
        description: 'returns list of suggested invites.',
      },
    },
    summary: 'find users to invite to clubs based on phone number',
  }),
  validator('json', v.object({})),
  (c) => { throw new Error('Not implemented') },
)
