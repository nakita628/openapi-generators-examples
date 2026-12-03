import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListOAuthGrantsResponseSchema, RevokeOAuthGrantResponseSchema } from '../components'

export const oauthHandler = new Hono()
  .get(
    '/oauth/grants',
    describeRoute({
      operationId: 'oauth/list-grants',
      tags: ['OAuth'],
      summary: 'Retrieve a list of OAuth grants',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ListOAuthGrantsResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          after: v.string(),
          before: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/oauth/grants/:oauth_grant_id',
    describeRoute({
      operationId: 'oauth/revoke-grant',
      tags: ['OAuth'],
      summary: 'Revoke an OAuth grant',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RevokeOAuthGrantResponseSchema) } },
        },
      },
    }),
    validator('param', v.object({ oauth_grant_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
