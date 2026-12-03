import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const domainsHandler = new Hono()
  .get(
    '/domains/:domain/check',
    describeRoute({
      description: 'Check domain availability',
      operationId: 'checkDomain',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type({ 'isAvailable?': 'boolean' })) },
          },
          description: 'OK',
        },
      },
    }),
    validator('param', type({ domain: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain/rank',
    describeRoute({
      description: 'Check domain rank (authority).',
      operationId: 'domainRank',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type({ 'rank?': 'number' })) } },
          description: 'OK',
        },
      },
    }),
    validator('param', type({ domain: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain/whois',
    describeRoute({
      description: 'WHOIS query for a domain',
      operationId: 'whois',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', type({ domain: 'string' })),
    validator('query', type({ 'format?': "'raw' | 'formatted' | 'json'" })),
    (c) => { throw new Error('Not implemented') },
  )
