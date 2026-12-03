import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getSuggestedFollowsSimilarHandler = new Hono().post(
  '/get_suggested_follows_similar',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              successful: {
                value: {
                  success: true,
                  users: [
                    {
                      bio: '',
                      name: 'John Smith',
                      photo_url:
                        'https://clubhouseprod.s3.amazonaws.com:443/<user_id>_<uuid>_thumbnail_250x250',
                      twitter: null,
                      user_id: '1234',
                      username: 'johnsmith',
                    },
                  ],
                },
              },
            },
          },
        },
        description: 'Returns a list of users. Bios truncated to 80 chars.',
      },
    },
    summary: "find similar users. (The Sparkles button on Clubhouse's profile page)",
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
