import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/logistics-capacity/resources/carrier@:capacityType@:shippingPolicyId/time-frames',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capacityType: Schema.String.annotate({ jsonSchemaExamples: ['{{capacityType}}'] }),
          shippingPolicyId: Schema.String.annotate({
            jsonSchemaExamples: ['{{shippingPolicyId}}'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rangeStart: Schema.String.annotate({ jsonSchemaExamples: ['yyyy-mm-dd'] }),
          rangeEnd: Schema.String.annotate({ jsonSchemaExamples: ['yyyy-mm-dd'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.annotate({
            jsonSchemaExamples: ['application/vnd.vtex.availability.v1+json'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics-capacity/resources/carrier@:capacityType@:shippingPolicyId/time-frames/:windowDayF:windowStartTimeT:windowEndTime',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capacityType: Schema.String.annotate({ jsonSchemaExamples: ['{{capacityType}}'] }),
          shippingPolicyId: Schema.String.annotate({
            jsonSchemaExamples: ['{{shippingPolicyId}}'],
          }),
          windowDay: Schema.String.annotate({ jsonSchemaExamples: ['yyyy-mm-dd'] }),
          windowStartTime: Schema.String.annotate({ jsonSchemaExamples: ['hhmm'] }),
          windowEndTime: Schema.String.annotate({ jsonSchemaExamples: ['hhmm'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.annotate({
            jsonSchemaExamples: ['application/vnd.vtex.availability.v1+json'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/adddayofweekblocked',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ carrierId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/carriers/:carrierId/getdayofweekblocked',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ carrierId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/removedayofweekblocked',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ carrierId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/docks',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/docks/:dockId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dockId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/docks/:dockId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dockId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/activation',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dockId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/deactivation',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dockId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/freights/:carrierId/values/update',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrierId: Schema.String.annotate({ jsonSchemaExamples: ['carrier123'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/freights/:carrierId/:cep/values',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrierId: Schema.String.annotate({ jsonSchemaExamples: ['carrier-123'] }),
          cep: Schema.String.annotate({ jsonSchemaExamples: ['12345000'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/geoshape',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.annotate({ jsonSchemaExamples: ['{{page}}'] }),
          perPage: Schema.String.annotate({ jsonSchemaExamples: ['{{perPage}}'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/geoshape',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/geoshape/:polygonName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ polygonName: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/geoshape/:polygonName',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ polygonName: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/holidays',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ holidayId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ holidayId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ holidayId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/_search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.annotate({ jsonSchemaExamples: ['{{pageNumber}}'] }),
          pageSize: Schema.String.annotate({ jsonSchemaExamples: ['{{pageSize}}'] }),
          keyword: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pickupPointId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pickupPointId: Schema.String.annotate({ jsonSchemaExamples: ['123456789'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pickupPointId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/warehouses',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ warehouseId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ warehouseId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/activation',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ warehouseId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/deactivation',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ warehouseId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:itemId/warehouses/:warehouseId/dispatched',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ itemId: Schema.String, warehouseId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/docks/:dockId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ skuId: Schema.String, dockId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/docks/:dockId/warehouses/:warehouseId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ skuId: Schema.String, dockId: Schema.String, warehouseId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ skuId: Schema.String, warehouseId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ skuId: Schema.String, warehouseId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({
            jsonSchemaExamples: ['application/json; charset=utf-8'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots/:supplyLotId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String,
          warehouseId: Schema.String,
          supplyLotId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots/:supplyLotId/transfer',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String,
          warehouseId: Schema.String,
          supplyLotId: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:reservationId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ reservationId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/acknowledge',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ reservationId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ reservationId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/confirm',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ reservationId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:warehouseId/:skuId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ warehouseId: Schema.String, skuId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/skus/:skuId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ skuId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/inventory/skus/:skuId/warehouses/:warehouseId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ skuId: Schema.String, warehouseId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/shipping-policies',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.annotate({ jsonSchemaExamples: ['page'] }),
          perPage: Schema.String.annotate({ jsonSchemaExamples: ['perPage'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/shipping-policies',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          businessHourSettings: Schema.Struct({
            carrierBusinessHours: Schema.Array(
              Schema.Struct({
                closingTime: Schema.String.annotate({
                  description: 'Closing time.',
                  jsonSchemaExamples: ['23:59:59'],
                }),
                dayOfWeek: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                  jsonSchemaExamples: [1],
                }),
                openingTime: Schema.String.annotate({
                  description: 'Opening time.',
                  jsonSchemaExamples: ['00:00:00'],
                }),
              }).annotate({ description: 'Object containing business hour configuration.' }),
            ).annotate({
              description: 'Array containing objects with business hour configurations.',
            }),
            isOpenOutsideBusinessHours: Schema.Boolean.annotate({
              description:
                'Select whether the shipping policy allows deliveries outside business hours.',
              jsonSchemaExamples: [true],
            }),
          }).annotate({
            description: 'Business hour configuration.',
            jsonSchemaExamples: [
              {
                carrierBusinessHours: [
                  { closingTime: '18:59:59', dayOfWeek: 0, openingTime: '09:00:00' },
                ],
                isOpenOutsideBusinessHours: true,
              },
            ],
          }),
          carrierSchedule: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                dayOfWeek: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                    jsonSchemaExamples: [0],
                  }),
                ),
                timeLimit: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Time limit.',
                    jsonSchemaExamples: ['time_limit'],
                  }),
                ),
              }),
            ).annotate({
              description: 'Schedule sent by the carrier, to configure Shipping policy',
            }),
          ),
          cubicWeightSettings: Schema.Struct({
            minimunAcceptableVolumetricWeight: Schema.Number.annotate({
              description: '',
              jsonSchemaExamples: [0],
            }),
            volumetricFactor: Schema.Number.annotate({
              description: 'Factor that will be used on the cubic weight calculation.',
              jsonSchemaExamples: [0],
            }),
          }).annotate({
            description: "Measure that accounts package's volume, and not only weight.",
            jsonSchemaExamples: [{ minimunAcceptableVolumetricWeight: 5, volumetricFactor: 3 }],
          }),
          deliveryScheduleSettings: Schema.Struct({
            dayOfWeekForDelivery: Schema.Array(
              Schema.Struct({
                dayOfWeek: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                  jsonSchemaExamples: [2],
                }),
                deliveryRanges: Schema.Array(
                  Schema.Struct({
                    deliveryCapacity: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          capacityType: Schema.String.annotate({
                            description:
                              'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                            jsonSchemaExamples: ['ORDERS_QUANTITY'],
                          }),
                          maxValue: Schema.Number.annotate({
                            description:
                              'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                            jsonSchemaExamples: [0],
                          }),
                        }).annotate({
                          jsonSchemaExamples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }],
                        }),
                      ).annotate({
                        description:
                          'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                      }),
                    ),
                    endTime: Schema.String.annotate({
                      description: 'End time for day of the week.',
                      jsonSchemaExamples: ['12:30:00'],
                    }),
                    listPrice: Schema.Number.annotate({
                      description: 'List price for day of the week.',
                      jsonSchemaExamples: [0],
                    }),
                    startTime: Schema.String.annotate({
                      description: 'Start time for day of the week.',
                      jsonSchemaExamples: ['11:00:00'],
                    }),
                  }),
                ).annotate({ description: 'Reservation windows for scheduled delivery.' }),
              }),
            ).annotate({
              description:
                'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
              jsonSchemaExamples: [
                [
                  {
                    dayOfWeek: 2,
                    deliveryRanges: [
                      { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
                      { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
                    ],
                    maxRangeDelivery: 5,
                  },
                ],
              ],
            }),
            maxRangeDelivery: Schema.Number.annotate({
              description:
                "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
              jsonSchemaExamples: [0],
            }),
            useDeliverySchedule: Schema.Boolean.annotate({
              description: 'Select the Scheduled Delivery configuration.',
              jsonSchemaExamples: [true],
            }),
          }).annotate({
            description: 'Settings for the Scheduled Delivery feature.',
            jsonSchemaExamples: [
              {
                dayOfWeekForDelivery: [
                  {
                    dayOfWeek: 2,
                    deliveryRanges: [
                      { endTime: '12:00:00', listPrice: 5, startTime: '08:00:00' },
                      { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
                    ],
                  },
                ],
                maxRangeDelivery: 5,
                useDeliverySchedule: true,
              },
            ],
          }),
          id: Schema.String.annotate({
            description: 'ID of the shipping policy.',
            jsonSchemaExamples: ['123'],
          }),
          isActive: Schema.Boolean.annotate({
            description: 'Indicates whether shipping policy is active or not.',
            jsonSchemaExamples: [false],
          }),
          maxDimension: Schema.Struct({
            largestMeasure: Schema.Number.annotate({
              description: 'Largest measure of the package.',
              jsonSchemaExamples: [0],
            }),
            maxMeasureSum: Schema.Number.annotate({
              description: 'Sum of all maximum measures of the package.',
              jsonSchemaExamples: [0],
            }),
          }).annotate({
            description:
              'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
            jsonSchemaExamples: [{ largestMeasure: 15, maxMeasureSum: 25 }],
          }),
          maximumValueAceptable: Schema.Number.annotate({
            description: 'Maximum value accepted by the carrier, to realize the shipping.',
            jsonSchemaExamples: [0],
          }),
          minimumValueAceptable: Schema.Number.annotate({
            description: 'Minimum value accepted by the carrier, to realize the shipping.',
            jsonSchemaExamples: [0],
          }),
          modalSettings: Schema.Struct({
            modals: Schema.Array(Schema.Unknown).annotate({
              description: 'Type of special freight.',
              jsonSchemaExamples: [['Modal1']],
            }),
            useOnlyItemsWithDefinedModal: Schema.Boolean.annotate({
              description:
                "When set as `true`, the modal's configurations will apply only for items with a defined modal.",
              jsonSchemaExamples: [false],
            }),
          }).annotate({
            description:
              'Configurations for the [modal](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125), which is the attachement of a specific product to a carrier specialized in delivering that type of product.',
            jsonSchemaExamples: [{ modals: ['Modal1'], useOnlyItemsWithDefinedModal: false }],
          }),
          name: Schema.String.annotate({
            description: 'Name of the shipping policy.',
            jsonSchemaExamples: ['Normal'],
          }),
          numberOfItemsPerShipment: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "Capacity of your store's logistics of shipment, determines number of items permitted per shipment.",
            jsonSchemaExamples: [5],
          }),
          pickupPointsSettings: Schema.Struct({
            pickupPointIds: Schema.Array(Schema.Unknown).annotate({
              description: 'Insert the IDs for pickup points previously configured in your store.',
              jsonSchemaExamples: [['Id1', 'Id2']],
            }),
            pickupPointTags: Schema.Array(Schema.Unknown).annotate({
              description: 'Insert the tags for pickup points previously configured in your store.',
              jsonSchemaExamples: [['Tag1', 'Tag2']],
            }),
            sellers: Schema.Array(Schema.Unknown).annotate({
              description:
                'Sellers that will be associated with the [pickup points](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) of the shipping policy being created.',
              jsonSchemaExamples: [['Seller1']],
            }),
          }).annotate({
            description: 'Configuration for Pickup Points.',
            jsonSchemaExamples: [
              { pickupPointIds: ['null'], pickupPointTags: ['null'], sellers: ['cosmetics2'] },
            ],
          }),
          shippingMethod: Schema.String.annotate({
            description:
              'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation',
            jsonSchemaExamples: ['Normal'],
          }),
          weekendAndHolidays: Schema.Struct({
            holiday: Schema.Boolean.annotate({
              description: 'Does the shipping policy allow deliveries onholidays?',
              jsonSchemaExamples: [false],
            }),
            saturday: Schema.Boolean.annotate({
              description: 'Does the shipping policy allow deliveries on saturdays?',
              jsonSchemaExamples: [false],
            }),
            sunday: Schema.Boolean.annotate({
              description: 'Does the shipping policy allow deliveries on sundays?',
              jsonSchemaExamples: [false],
            }),
          }).annotate({
            description: 'If the shipping policy includes deliveries on weekends and holidays.',
            jsonSchemaExamples: [{ holiday: false, saturday: false, sunday: false }],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/shipping-policies/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['id'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/shipping-policies/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['shippingpolicyid1'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deliveryOnWeekends: Schema.Boolean.annotate({
            description: 'If the shipping policy (carrier) delivers on weekends',
            jsonSchemaExamples: [false],
          }),
          deliveryScheduleSettings: Schema.optionalKey(
            Schema.Struct({
              dayOfWeekForDelivery: Schema.Array(
                Schema.Struct({
                  dayOfWeek: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                    jsonSchemaExamples: [2],
                  }),
                  deliveryRanges: Schema.Array(
                    Schema.Struct({
                      deliveryCapacity: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            capacityType: Schema.String.annotate({
                              description:
                                'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                              jsonSchemaExamples: ['ORDERS_QUANTITY'],
                            }),
                            maxValue: Schema.Number.annotate({
                              description:
                                'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                              jsonSchemaExamples: [0],
                            }),
                          }).annotate({
                            jsonSchemaExamples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }],
                          }),
                        ).annotate({
                          description:
                            'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                        }),
                      ),
                      endTime: Schema.String.annotate({
                        description: 'End time for day of the week.',
                        jsonSchemaExamples: ['12:30:00'],
                      }),
                      listPrice: Schema.Number.annotate({
                        description: 'List price for day of the week.',
                        jsonSchemaExamples: [0],
                      }),
                      startTime: Schema.String.annotate({
                        description: 'Start time for day of the week.',
                        jsonSchemaExamples: ['11:00:00'],
                      }),
                    }),
                  ).annotate({ description: 'Reservation windows for scheduled delivery.' }),
                }),
              ).annotate({
                description:
                  'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
              }),
              maxRangeDelivery: Schema.Number.annotate({
                description:
                  "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
                jsonSchemaExamples: [0],
              }),
              useDeliverySchedule: Schema.Boolean.annotate({
                description: 'Select the Scheduled Delivery configuration.',
                jsonSchemaExamples: [true],
              }),
            }).annotate({ description: 'Settings for the Scheduled Delivery feature.' }),
          ),
          isActive: Schema.Boolean.annotate({
            description: 'If the shipping policy is active or not.',
            jsonSchemaExamples: [true],
          }),
          maxDimension: Schema.Struct({
            largestMeasure: Schema.Number.annotate({
              description: 'Largest measure of the package.',
              jsonSchemaExamples: [0],
            }),
            maxMeasureSum: Schema.Number.annotate({
              description: 'Sum of all maximum measures of the package.',
              jsonSchemaExamples: [0],
            }),
          }).annotate({
            description:
              'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
            jsonSchemaExamples: [{ largestMeasure: 10, maxMeasureSum: 30 }],
          }),
          name: Schema.String.annotate({
            description: 'Name of the shipping policy',
            jsonSchemaExamples: ['Correios PAC'],
          }),
          shippingMethod: Schema.String.annotate({
            description:
              'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation.',
            jsonSchemaExamples: ['Normal'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/shipping-policies/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['id'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/shipping/calculate',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
