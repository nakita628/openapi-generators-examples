import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getProfileHandler = new Hono().post(
  '/get_profile',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              user_profile: {
                value: {
                  success: true,
                  user_profile: {
                    bio: '🌸 Creating INEVITABLE™ Services',
                    can_edit_displayname: true,
                    can_edit_name: true,
                    can_edit_username: true,
                    clubs: [
                      {
                        club_id: 12345,
                        description: 'Club description',
                        enable_private: true,
                        is_community: false,
                        is_follow_allowed: true,
                        is_membership_private: false,
                        name: 'Club name',
                        num_followers: 456,
                        num_members: 123,
                        num_online: 0,
                        photo_url:
                          'https://clubhouseprod.s3.amazonaws.com:443/club_<club_id>_<guid>_thumbnail_250x250',
                        rules: [{ desc: 'Description', title: 'Rule' }],
                      },
                    ],
                    displayname: null,
                    follows_me: false,
                    has_verified_email: true,
                    instagram: '_junhoyeo',
                    invited_by_user_profile: {
                      name: 'Example Norminator',
                      photo_url:
                        'https://clubhouseprod.s3.amazonaws.com:443/<user_id>_<guid>_thumbnail_250x250',
                      user_id: 1234,
                      username: 'myexamplenorminator',
                    },
                    is_blocked_by_network: false,
                    mutual_follows: [],
                    mutual_follows_count: 0,
                    name: 'Junho Yeo',
                    notification_type: null,
                    num_followers: 103,
                    num_following: 98,
                    photo_url: 'https://clubhouseprod.s3.amazonaws.com:443/<user_id>_<guid>',
                    time_created: '2021-01-28T12:30:25.625451+00:00',
                    topics: [{ abbreviated_title: 'Startups', id: 107, title: '🦄 Startups' }],
                    twitter: null,
                    user_id: 4075733,
                    username: 'junhoyeo',
                  },
                },
              },
            },
          },
        },
        description: 'returns user profile info',
      },
    },
    summary: 'looks up user profile by ID.',
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
  (c) => { throw new Error('Not implemented') },
)
