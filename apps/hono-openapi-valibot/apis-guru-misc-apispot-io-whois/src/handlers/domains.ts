import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const domainsHandler = new Hono()
  .get(
    '/domains/:domain/check',
    describeRoute({
      description: 'Check domain availability',
      operationId: 'checkDomain',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(v.partial(v.object({ isAvailable: v.boolean() }))),
            },
          },
          description: 'OK',
        },
      },
    }),
    validator('param', v.object({ domain: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain/rank',
    describeRoute({
      description: 'Check domain rank (authority).',
      operationId: 'domainRank',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ rank: v.number() }))) },
          },
          description: 'OK',
        },
      },
    }),
    validator('param', v.object({ domain: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain/whois',
    describeRoute({
      description: 'WHOIS query for a domain',
      operationId: 'whois',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ domain: v.string() })),
    validator('query', v.partial(v.object({ format: v.picklist(['raw', 'formatted', 'json']) }))),
    (c) => { throw new Error('Not implemented') },
  )
