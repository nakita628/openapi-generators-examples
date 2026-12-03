import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const cargoHandler = new Hono()
  .get(
    '/cargo/getRoute/:origin-:destination/:fromDate/:productCode',
    describeRoute({
      description:
        'Retrieve a list of all possible flights (both direct and connecting) between two airports on a given date. Routes are available for today and up to days in the future.',
      operationId: 'CargoGetRouteFromDateProductCodeByOriginAndDestinationGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Retrieve all flights',
      tags: ['Cargo'],
    }),
    validator(
      'param',
      v.object({
        origin: v.string(),
        destination: v.string(),
        fromDate: v.string(),
        productCode: v.picklist([
          'FAN',
          'FCO',
          'FCP',
          'FDG',
          'FTF',
          'FUN',
          'FWN',
          'YCO',
          'YCP',
          'YDG',
          'YNB',
          'YNZ',
          'YTF',
          'YUN',
          'ZXB',
          'ZXF',
          'ZXR',
        ]),
      }),
    ),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cargo/shipmentTracking/:aWBPrefix-:aWBNumber',
    describeRoute({
      description:
        'With this tracking service you can easily retrieve your shipment or flight status information.',
      operationId: 'CargoShipmentTrackingByAWBPrefixAndAWBNumberGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
      },
      security: [{ auth: [] }],
      summary: 'Shipment Tracking',
      tags: ['Cargo'],
    }),
    validator('param', v.object({ aWBPrefix: v.string(), aWBNumber: v.string() })),
    validator('header', v.object({ accept: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
