import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const joinChannelHandler = new Hono().post(
  '/join_channel',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              channel: {
                value: {
                  agora_native_mute: true,
                  channel: 'abcdefgh',
                  channel_id: 123456,
                  club: {
                    club_id: 1234,
                    description: 'Club description',
                    enable_private: true,
                    is_community: false,
                    is_follow_allowed: true,
                    is_membership_private: false,
                    name: 'Club name',
                    num_followers: 567,
                    num_members: 123,
                    num_online: 0,
                    photo_url:
                      'https://clubhouseprod.s3.amazonaws.com:443/club_<club_id>_<guid>_thumbnail_250x250',
                    rules: [],
                  },
                  club_id: 45,
                  club_name: 'Startup Club',
                  creator_user_profile_id: 1234,
                  handraise_permission: 1,
                  is_club_admin: false,
                  is_club_member: false,
                  is_empty: false,
                  is_handraise_enabled: true,
                  is_private: false,
                  is_social_mode: false,
                  pubnub_enable: true,
                  pubnub_heartbeat_interval: 29,
                  pubnub_heartbeat_value: 60,
                  pubnub_origin: null,
                  pubnub_token: '<pubnub_token>',
                  rtm_token: '<rtm_token>',
                  success: true,
                  token: '<token>',
                  topic: 'Channel topic',
                  url: 'https://www.joinclubhouse.com/room/abcdefgh',
                  users: [
                    {
                      first_name: 'John',
                      is_followed_by_speaker: true,
                      is_invited_as_speaker: true,
                      is_moderator: true,
                      is_new: true,
                      is_speaker: true,
                      name: 'John Example',
                      photo_url:
                        'https://clubhouseprod.s3.amazonaws.com:443/<user_id>_<guid>_thumbnail_250x250',
                      skintone: 3,
                      time_joined_as_speaker: '2021-01-31T00:00:00.000000+00:00',
                      user_id: 123456,
                      username: 'john_example',
                    },
                    {
                      first_name: 'Current',
                      is_followed_by_speaker: false,
                      is_invited_as_speaker: false,
                      is_moderator: false,
                      is_new: false,
                      is_speaker: false,
                      name: 'The currently joining user',
                      photo_url:
                        'https://clubhouseprod.s3.amazonaws.com:443/<user_id>_<guid>_thumbnail_250x250',
                      skintone: 3,
                      time_joined_as_speaker: null,
                      user_id: 1234,
                      username: 'currentuser',
                    },
                  ],
                  welcome_for_user_profile: null,
                },
              },
            },
          },
        },
        description: 'stuff needed to actually join a channel',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              appTooOld: {
                value: { error_message: 'Please upgrade the app to join rooms!', success: false },
              },
              roomNotAvailable: {
                value: {
                  error_message:
                    'That room is no longer available 👋🏼\nTry starting a new one instead?',
                  success: false,
                },
              },
            },
          },
        },
        description: 'cannot join',
      },
    },
    summary: 'join a channel.',
  }),
  validator('json', toStandardSchemaV1(Type.Object({}))),
  (c) => { throw new Error('Not implemented') },
)
