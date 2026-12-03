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

export const invitesHandler = new Hono().post(
  '/invites/create-multiple.json',
  describeRoute({
    summary: 'Create multiple invites',
    tags: ['Invites'],
    operationId: 'createMultipleInvites',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  num_successfully_created_invitations: Type.Optional(
                    Type.Integer({ examples: [42] }),
                  ),
                  num_failed_invitations: Type.Optional(Type.Integer({ examples: [42] })),
                  failed_invitations: Type.Optional(Type.Array(Type.Any(), { examples: [[]] })),
                  successful_invitations: Type.Optional(
                    Type.Array(Type.Any(), {
                      examples: [
                        [
                          {
                            id: 42,
                            link: 'http://example.com/invites/9045fd767efe201ca60c6658bcf14158',
                            email: 'not-a-user-yet-1@example.com',
                            emailed: true,
                            custom_message: 'Hello world!',
                            topics: [],
                            groups: [],
                            created_at: '2021-01-01T12:00:00.000Z',
                            updated_at: '2021-01-01T12:00:00.000Z',
                            expires_at: '2021-02-01T12:00:00.000Z',
                            expired: false,
                          },
                          {
                            id: 42,
                            link: 'http://example.com/invites/c6658bcf141589045fd767efe201ca60',
                            email: 'not-a-user-yet-2@example.com',
                            emailed: true,
                            custom_message: 'Hello world!',
                            topics: [],
                            groups: [],
                            created_at: '2021-01-01T12:00:00.000Z',
                            updated_at: '2021-01-01T12:00:00.000Z',
                            expires_at: '2021-02-01T12:00:00.000Z',
                            expired: false,
                          },
                        ],
                      ],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
  ),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        email: Type.Optional(
          Type.String({
            description:
              'pass 1 email per invite to be generated. other properties\nwill be shared by each invite.',
            examples: [['not-a-user-yet-1@example.com', 'not-a-user-yet-2@example.com']],
          }),
        ),
        skip_email: Type.Optional(Type.Boolean({ default: false })),
        custom_message: Type.Optional(Type.String({ description: 'optional, for email invites' })),
        max_redemptions_allowed: Type.Optional(
          Type.Integer({ description: 'optional, for link invites', examples: [5], default: 1 }),
        ),
        topic_id: Type.Optional(Type.Integer()),
        group_ids: Type.Optional(
          Type.String({
            description:
              'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
            examples: ['42,43'],
          }),
        ),
        group_names: Type.Optional(
          Type.String({
            description:
              'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
            examples: ['foo,bar'],
          }),
        ),
        expires_at: Type.Optional(
          Type.String({
            description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
