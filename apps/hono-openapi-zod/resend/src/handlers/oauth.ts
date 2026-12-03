import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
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
    validator('param', z.object({ oauth_grant_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
