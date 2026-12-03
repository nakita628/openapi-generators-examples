import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const searchUsersHandler = new Hono().post(
  '/search_users',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              successful: {
                value: {
                  count: 1,
                  next: null,
                  previous: null,
                  success: true,
                  users: [
                    {
                      bio: 'Bio!',
                      name: 'John Smith',
                      photo_url:
                        'https://clubhouseprod.s3.amazonaws.com:443/<user_id>_<uuid>_thumbnail_250x250',
                      user_id: '1234',
                      username: 'johnsmith',
                    },
                  ],
                },
              },
            },
          },
        },
        description: 'Returns a list of users.',
      },
    },
    summary: 'search for users',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
