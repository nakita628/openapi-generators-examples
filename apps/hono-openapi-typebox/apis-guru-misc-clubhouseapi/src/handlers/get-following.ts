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

export const getFollowingHandler = new Hono().post(
  '/get_following',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              success: {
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
                  count: 2,
                  next: null,
                  previous: null,
                  success: true,
                  users: [
                    {
                      bio: 'Bio',
                      name: 'John Smith',
                      photo_url:
                        'https://clubhouseprod.s3.amazonaws.com:443/<user_id>_<uuid>_thumbnail_250x250',
                      twitter: null,
                      user_id: 12345,
                      username: 'johnsmith',
                    },
                  ],
                },
              },
            },
          },
        },
        description: 'returns list of users and clubs',
      },
    },
    summary:
      'get a list of the users and clubs that this user is following. Returned users have bios truncated to ~80 characters.',
  }),
  validator('json', toStandardSchemaV1(Type.Object({}))),
  (c) => { throw new Error('Not implemented') },
)
