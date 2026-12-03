import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { FreeBetSchema } from '../components'

export const freebetsHandler = new Hono().get(
  '/freebets',
  describeRoute({
    description: 'Retrieves the current free bets available for a customer.',
    operationId: 'getFreeBets',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FreeBetSchema) } },
        description: 'Success',
      },
      '204': { description: 'No Free Bets' },
    },
    summary: 'Returns available free bets',
    tags: ['Bets'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        fields: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        include: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        exclude: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      }),
    ),
  ),
  validator(
    'header',
    v.object({
      apikey: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
      apisecret: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19,50}$/)),
      apiticket: v.pipe(v.string(), v.regex(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
