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
    summary: 'Create an invite',
    tags: ['Invites'],
    operationId: 'createInvite',
    responses: {
      '200': {
        description: 'success response',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    id: Type.Integer({ examples: [42] }),
                    invite_key: Type.String(),
                    link: Type.String({
                      examples: ['http://example.com/invites/9045fd767efe201ca60c6658bcf14158'],
                    }),
                    description: Type.Union([Type.String(), Type.Null()]),
                    email: Type.String({ examples: ['not-a-user-yet@example.com'] }),
                    domain: Type.Union([Type.String(), Type.Null()]),
                    emailed: Type.Boolean({ examples: [false] }),
                    can_delete_invite: Type.Boolean(),
                    custom_message: Type.Union([
                      Type.String({ examples: ['Hello world!'] }),
                      Type.Null(),
                    ]),
                    created_at: Type.String({ examples: ['2021-01-01T12:00:00.000Z'] }),
                    updated_at: Type.String({ examples: ['2021-01-01T12:00:00.000Z'] }),
                    expires_at: Type.String({ examples: ['2021-02-01T12:00:00.000Z'] }),
                    expired: Type.Boolean({ examples: [false] }),
                    grants_admin: Type.Boolean({ examples: [false] }),
                    grants_moderator: Type.Boolean({ examples: [false] }),
                    topics: Type.Array(Type.Object({}), { examples: [[]] }),
                    groups: Type.Array(Type.Object({}), { examples: [[]] }),
                  },
                  { additionalProperties: false },
                ),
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
      Type.Object(
        {
          email: Type.Optional(
            Type.String({
              description: 'required for email invites only',
              examples: ['not-a-user-yet@example.com'],
            }),
          ),
          skip_email: Type.Optional(Type.Boolean({ default: false })),
          custom_message: Type.Optional(
            Type.String({ description: 'optional, for email invites' }),
          ),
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
              description:
                'optional, if not supplied, the invite_expiry_days site\nsetting is used',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
