import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const searchClubsHandler = new Hono().post(
  '/search_clubs',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              successful: {
                value: {
                  clubs: [
                    {
                      club_id: '1234',
                      description: 'Example club',
                      is_follower: false,
                      is_member: false,
                      name: 'Example club',
                      num_followers: 1234,
                      num_members: 5678,
                      photo_url:
                        'https://clubhouseprod.s3.amazonaws.com:443/club_<club_id>_<uuid>_thumbnail_250x250',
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
        description: 'Returns a list of clubs.',
      },
    },
    summary: 'search clubs.',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
