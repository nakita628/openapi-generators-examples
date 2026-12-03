import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const servicesHandler = new Hono()
  .post(
    '/services/collector',
    describeRoute({
      operationId: 'admin.purchaseCollector.push',
      responses: { '200': { description: 'Success' } },
      summary: 'Push to purchase collector',
      tags: ['hidden'],
    }),
    validator(
      'query',
      type({ app_identifiant: 'string', collector_key: 'string', invoice: 'File' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/services/vies/:siren',
    describeRoute({
      operationId: 'services.vies.get',
      responses: { '200': { description: 'Success' } },
      summary: 'Get VIES database informations from SIREN',
      tags: ['hidden'],
    }),
    validator('param', type({ siren: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
