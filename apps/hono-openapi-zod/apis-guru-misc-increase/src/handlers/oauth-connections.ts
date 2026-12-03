import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        cursor: z
          .string()
          .meta({ description: 'Return the page of entries after this one.' })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .meta({
            description:
              'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          })
          .exactOptional(),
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
      z.object({
        oauth_connection_id: z
          .string()
          .meta({ description: 'The identifier of the OAuth Connection.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
