import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getOnlineFriendsHandler = new Hono().post(
  '/get_online_friends',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { emptyOnlineFriends: { value: { clubs: [], users: [] } } },
          },
        },
        description: 'a list of online clubs and users.',
      },
    },
    summary: 'gets online friends on the app homepage.',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
