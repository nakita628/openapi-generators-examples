import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const getChannelsHandler = new Hono().get(
  '/get_channels',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              channels: {
                value: {
                  channels: [
                    {
                      channel: 'abcdefgh',
                      channel_id: 123456,
                      club: {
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
                      club_id: 12345,
                      club_name: 'Club name',
                      creator_user_profile_id: 1234,
                      has_blocked_speakers: false,
                      is_explore_channel: false,
                      is_private: false,
                      is_social_mode: false,
                      num_all: 1234,
                      num_other: 0,
                      num_speakers: 123,
                      topic: 'Example Topic',
                      url: 'https://www.joinclubhouse.com/room/abcdefgh',
                      users: [
                        {
                          is_followed_by_speaker: true,
                          is_invited_as_speaker: false,
                          is_moderator: true,
                          is_speaker: true,
                          name: 'John Example',
                          photo_url:
                            'https://clubhouseprod.s3.amazonaws.com:443/<user_id>_<guid>_thumbnail_250x250',
                          time_joined_as_speaker: '2021-01-20T00:00:00.000000+00:00',
                          user_id: 1234,
                        },
                      ],
                      welcome_for_user_profile: null,
                    },
                  ],
                  events: [],
                  success: true,
                },
              },
            },
          },
        },
        description: 'list of channels',
      },
    },
    summary: 'get all channels',
  }),
  (c) => { throw new Error('Not implemented') },
)
