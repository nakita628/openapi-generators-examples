import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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

export const invitesJsonHandler = new Hono().post(
  '/invites.json',
  describeRoute({
    operationId: 'createInvite',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  created_at: Type.Optional(
                    Type.String({ examples: ['2021-01-01T12:00:00.000Z'] }),
                  ),
                  custom_message: Type.Optional(
                    Type.Union([Type.String({ examples: ['Hello world!'] }), Type.Null()]),
                  ),
                  email: Type.Optional(Type.String({ examples: ['not-a-user-yet@example.com'] })),
                  emailed: Type.Optional(Type.Boolean({ examples: [false] })),
                  expired: Type.Optional(Type.Boolean({ examples: [false] })),
                  expires_at: Type.Optional(
                    Type.String({ examples: ['2021-02-01T12:00:00.000Z'] }),
                  ),
                  groups: Type.Optional(Type.Array(Type.Any(), { examples: [[]] })),
                  id: Type.Optional(Type.Integer({ examples: [42] })),
                  link: Type.Optional(
                    Type.String({
                      examples: ['http://example.com/invites/9045fd767efe201ca60c6658bcf14158'],
                    }),
                  ),
                  topics: Type.Optional(Type.Array(Type.Any(), { examples: [[]] })),
                  updated_at: Type.Optional(
                    Type.String({ examples: ['2021-01-01T12:00:00.000Z'] }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'success response',
      },
    },
    summary: 'Create an invite',
    tags: ['Invites'],
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        custom_message: Type.Optional(Type.String({ description: 'optional, for email invites' })),
        email: Type.Optional(
          Type.String({
            description: 'required for email invites only',
            examples: ['not-a-user-yet@example.com'],
          }),
        ),
        expires_at: Type.Optional(
          Type.String({
            description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
          }),
        ),
        group_id: Type.Optional(
          Type.Integer({ description: 'optional, either this or `group_names`' }),
        ),
        group_names: Type.Optional(
          Type.String({ description: 'optional, either this or `group_id`' }),
        ),
        max_redemptions_allowed: Type.Optional(
          Type.Integer({ description: 'optional, for link invites', examples: [5], default: 1 }),
        ),
        skip_email: Type.Optional(Type.Boolean({ default: false })),
        topic_id: Type.Optional(Type.Integer()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
