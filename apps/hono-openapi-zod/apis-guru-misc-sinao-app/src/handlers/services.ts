import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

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
      z.object({ app_identifiant: z.string(), collector_key: z.string(), invoice: z.file() }),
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
    validator('param', z.object({ siren: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
