import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'after?': 'string',
        'before?': 'string',
      }),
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
    validator('param', type({ oauth_grant_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
