import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, ObjsChannelSchema } from '../components'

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

export const adminConversationsSearchHandler = new Hono().get(
  '/admin.conversations.search',
  describeRoute({
    description: 'Search for public or private channels in an Enterprise organization.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.search',
    },
    operationId: 'admin_conversations_search',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channels: [
                    {
                      created: 1449252889,
                      creator: 'U012A3CDE',
                      id: 'C012AB3CD',
                      is_archived: false,
                      is_channel: true,
                      is_ext_shared: false,
                      is_general: true,
                      is_group: false,
                      is_im: false,
                      is_member: true,
                      is_mpim: false,
                      is_org_shared: false,
                      is_pending_ext_shared: false,
                      is_private: false,
                      is_shared: false,
                      name: 'general',
                      name_normalized: 'general',
                      num_members: 4,
                      pending_shared: [],
                      previous_names: [],
                      purpose: {
                        creator: '',
                        last_set: 0,
                        value:
                          'This channel is for team-wide communication and announcements. All team members are in this channel.',
                      },
                      topic: {
                        creator: '',
                        last_set: 0,
                        value: 'Company-wide announcements and work-based matters',
                      },
                      unlinked: 0,
                    },
                  ],
                  ok: true,
                  response_metadata: { next_cursor: 'dGVhbTpDMDYxRkE1UEI=' },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { channels: Type.Array(ObjsChannelSchema), next_cursor: Type.String() },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response of admin.conversations.search',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'not_an_enterprise', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    error: Type.Union([
                      Type.Literal('feature_not_enabled'),
                      Type.Literal('not_an_admin'),
                      Type.Literal('not_an_enterprise'),
                      Type.Literal('team_not_found'),
                      Type.Literal('not_allowed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('invalid_cursor'),
                      Type.Literal('invalid_search_channel_type'),
                      Type.Literal('invalid_sort'),
                      Type.Literal('invalid_sort_dir'),
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from admin.conversations.search',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.conversations:read'] }],
    tags: ['admin.conversations', 'admin'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        team_ids: Type.Optional(Type.String()),
        query: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        search_channel_types: Type.Optional(Type.String()),
        sort: Type.Optional(Type.String()),
        sort_dir: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
