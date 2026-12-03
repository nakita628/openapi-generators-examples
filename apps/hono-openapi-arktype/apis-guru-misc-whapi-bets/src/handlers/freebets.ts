import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'exclude?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  validator(
    'header',
    type({
      apikey: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apisecret: type('string').and(/^[a-zA-Z0-9]{19,50}$/),
      apiticket: type('string').and(/^[a-zA-Z][a-zA-Z0-9-]{39,100}$/),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
