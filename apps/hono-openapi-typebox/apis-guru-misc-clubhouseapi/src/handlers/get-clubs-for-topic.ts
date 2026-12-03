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
  validator('json', toStandardSchemaV1(Type.Object({}))),
  (c) => { throw new Error('Not implemented') },
)
