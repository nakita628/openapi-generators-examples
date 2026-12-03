import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              schema: resolver(z.object({ isAvailable: z.boolean().exactOptional() })),
            },
          },
          description: 'OK',
        },
      },
    }),
    validator('param', z.object({ domain: z.string() })),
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
            'application/json': {
              schema: resolver(z.object({ rank: z.number().exactOptional() })),
            },
          },
          description: 'OK',
        },
      },
    }),
    validator('param', z.object({ domain: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:domain/whois',
    describeRoute({
      description: 'WHOIS query for a domain',
      operationId: 'whois',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', z.object({ domain: z.string() })),
    validator('query', z.object({ format: z.enum(['raw', 'formatted', 'json']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
