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

export const getSuggestedInvitesHandler = new Hono().post(
  '/get_suggested_invites',
  describeRoute({
    description:
      "(also see https://zerforschung.org/posts/clubhouse-telefonnummern-en/ for @zerforschung's analysis of the privacy implications of this API)",
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              validUsers: {
                value: {
                  num_invites: 0,
                  success: true,
                  suggested_invites: [
                    {
                      in_app: false,
                      is_invited: false,
                      num_friends: 0,
                      phone_number: '+11234567890',
                    },
                  ],
                },
              },
            },
          },
        },
        description: 'returns list of users that can be invited.',
      },
    },
    summary: 'find users to invite based on phone number.',
  }),
  validator('json', toStandardSchemaV1(Type.Object({}))),
  (c) => { throw new Error('Not implemented') },
)
