import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                }),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkFalseSchema }).annotate({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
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
    Schema.toStandardSchemaV1(
      Schema.Struct({
        token: Schema.String,
        count: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        highlight: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        page: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        query: Schema.String,
        sort: Schema.optionalKey(Schema.String),
        sort_dir: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
