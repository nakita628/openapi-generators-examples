import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, OauthConnectionSchema, OauthConnectionListSchema } from '../components'

export const oauthConnectionsHandler = new Hono()
  .get(
    '/oauth_connections',
    describeRoute({
      operationId: 'list_oauth_connections',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OauthConnectionListSchema) } },
          description: 'OAuth Connection List',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'List OAuth Connections',
    }),
    validator(
      'query',
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0')
          .describe(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/oauth_connections/:oauth_connection_id',
    describeRoute({
      operationId: 'retrieve_an_oauth_connection',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(OauthConnectionSchema) } },
          description: 'OAuth Connection',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an OAuth Connection',
    }),
    validator(
      'param',
      type({
        oauth_connection_id: type('string').describe('The identifier of the OAuth Connection.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
