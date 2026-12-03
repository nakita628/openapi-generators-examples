import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({ app_identifiant: v.string(), collector_key: v.string(), invoice: v.file() }),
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
    validator('param', v.object({ siren: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
