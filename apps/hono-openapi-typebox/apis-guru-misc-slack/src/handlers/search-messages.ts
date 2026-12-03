import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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

export const searchMessagesHandler = new Hono().get(
  '/search.messages',
  describeRoute({
    description: 'Searches for messages matching a query.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/search.messages',
    },
    operationId: 'search_messages',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  messages: {
                    matches: [
                      {
                        channel: {
                          id: 'C12345678',
                          is_ext_shared: false,
                          is_mpim: false,
                          is_org_shared: false,
                          is_pending_ext_shared: false,
                          is_private: false,
                          is_shared: false,
                          name: 'general',
                          pending_shared: [],
                        },
                        iid: 'cb64bdaa-c1e8-4631-8a91-0f78080113e9',
                        permalink:
                          'https://hitchhikers.slack.com/archives/C12345678/p1508284197000015',
                        team: 'T12345678',
                        text: 'The meaning of life the universe and everything is 42.',
                        ts: '1508284197.000015',
                        type: 'message',
                        user: 'U2U85N1RV',
                        username: 'roach',
                      },
                      {
                        channel: {
                          id: 'C12345678',
                          is_ext_shared: false,
                          is_mpim: false,
                          is_org_shared: false,
                          is_pending_ext_shared: false,
                          is_private: false,
                          is_shared: false,
                          name: 'random',
                          pending_shared: [],
                        },
                        iid: '9a00d3c9-bd2d-45b0-988b-6cff99ae2a90',
                        permalink:
                          'https://hitchhikers.slack.com/archives/C12345678/p1508795665000236',
                        team: 'T12345678',
                        text: 'The meaning of life the universe and everything is 101010',
                        ts: '1508795665.000236',
                        type: 'message',
                        user: '',
                        username: 'robot overlord',
                      },
                    ],
                    pagination: {
                      first: 1,
                      last: 2,
                      page: 1,
                      page_count: 1,
                      per_page: 20,
                      total_count: 2,
                    },
                    paging: { count: 20, page: 1, pages: 1, total: 2 },
                    total: 2,
                  },
                  ok: true,
                  query: 'The meaning of life the universe and everything',
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkTrueSchema },
                  {
                    description:
                      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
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
            examples: { response: { value: { error: 'No query passed', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkFalseSchema },
                  {
                    description:
                      'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['search:read'] }],
    tags: ['search'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        token: Type.String(),
        count: Type.Optional(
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
        highlight: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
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
        query: Type.String(),
        sort: Type.Optional(Type.String()),
        sort_dir: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
