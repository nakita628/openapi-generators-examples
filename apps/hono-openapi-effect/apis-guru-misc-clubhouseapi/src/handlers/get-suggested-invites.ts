import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getSuggestedInvitesHandler = new Hono().post(
  '/get_suggested_invites',
  describeRoute({
    description:
      "(also see https://zerforschung.org/posts/clubhouse-telefonnummern-en/ for @zerforschung's analysis of the privacy implications of this API)",
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              validUsers: {
                value: {
                  num_invites: 0,
                  success: true,
                  suggested_invites: [
                    {
                      in_app: false,
                      is_invited: false,
                      num_friends: 0,
                      phone_number: '+11234567890',
                    },
                  ],
                },
              },
            },
          },
        },
        description: 'returns list of users that can be invited.',
      },
    },
    summary: 'find users to invite based on phone number.',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
