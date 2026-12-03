import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getSuggestedFollowsFriendsOnlyHandler = new Hono().post(
  '/get_suggested_follows_friends_only',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { examples: { noContacts: { value: { success: true, users: [] } } } },
        },
        description: 'returns list of users and clubs',
      },
    },
    summary: 'find people to follow by uploading contacts during signup',
  }),
  validator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
