import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getClubsForTopicHandler = new Hono().post(
  '/get_clubs_for_topic',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              clubs: {
                value: {
                  clubs: [
                    {
                      club_id: 123,
                      description: 'Example',
                      is_follower: false,
                      is_member: false,
                      name: 'Example Club',
                      num_followers: 456,
                      num_members: 123,
                      photo_url:
                        'https://clubhouseprod.s3.amazonaws.com:443/club_<club_id>_<guid>_thumbnail_250x250',
                    },
                  ],
                  count: 1,
                  next: null,
                  previous: null,
                  success: true,
                },
              },
            },
          },
        },
        description: 'returns list of clubs with pagination',
      },
    },
    summary: 'looks up clubs by topic.',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
