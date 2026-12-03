import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('Return the page of entries after this one.')),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            v.description(
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            ),
          ),
        }),
      ),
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
      v.object({
        oauth_connection_id: v.pipe(
          v.string(),
          v.description('The identifier of the OAuth Connection.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
