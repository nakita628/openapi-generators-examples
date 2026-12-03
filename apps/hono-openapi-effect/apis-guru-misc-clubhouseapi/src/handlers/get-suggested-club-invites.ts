import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
