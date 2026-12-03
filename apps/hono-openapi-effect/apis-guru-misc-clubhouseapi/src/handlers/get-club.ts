import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getClubHandler = new Hono().post(
  '/get_club',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              club: {
                value: {
                  added_by_user_profile: null,
                  club: {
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
                  invite_link: null,
                  is_admin: false,
                  is_follower: false,
                  is_member: false,
                  is_pending_accept: false,
                  is_pending_approval: false,
                  member_user_ids: [],
                  num_invites: 0,
                  success: true,
                  topics: [{ abbreviated_title: 'Topic Example', id: 140, title: 'Topic Example' }],
                },
              },
            },
          },
        },
        description: 'returns club object',
      },
    },
    summary: 'gets club by id',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
