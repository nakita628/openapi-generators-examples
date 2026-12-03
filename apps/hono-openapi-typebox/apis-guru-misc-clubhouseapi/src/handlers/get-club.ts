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
  validator('json', toStandardSchemaV1(Type.Object({}))),
  (c) => { throw new Error('Not implemented') },
)
