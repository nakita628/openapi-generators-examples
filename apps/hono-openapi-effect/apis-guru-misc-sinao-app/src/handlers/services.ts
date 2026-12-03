import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_identifiant: Schema.String,
          collector_key: Schema.String,
          invoice: Schema.instanceOf(File),
        }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ siren: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
