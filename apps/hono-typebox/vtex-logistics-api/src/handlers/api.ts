import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/logistics-capacity/resources/carrier@:capacityType@:shippingPolicyId/time-frames',
    tbValidator(
      'param',
      Type.Object({
        capacityType: Type.String({ examples: ['{{capacityType}}'] }),
        shippingPolicyId: Type.String({ examples: ['{{shippingPolicyId}}'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        rangeStart: Type.String({ examples: ['yyyy-mm-dd'] }),
        rangeEnd: Type.String({ examples: ['yyyy-mm-dd'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.String({ examples: ['application/vnd.vtex.availability.v1+json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics-capacity/resources/carrier@:capacityType@:shippingPolicyId/time-frames/:windowDayF:windowStartTimeT:windowEndTime',
    tbValidator(
      'param',
      Type.Object({
        capacityType: Type.String({ examples: ['{{capacityType}}'] }),
        shippingPolicyId: Type.String({ examples: ['{{shippingPolicyId}}'] }),
        windowDay: Type.String({ examples: ['yyyy-mm-dd'] }),
        windowStartTime: Type.String({ examples: ['hhmm'] }),
        windowEndTime: Type.String({ examples: ['hhmm'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.String({ examples: ['application/vnd.vtex.availability.v1+json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/adddayofweekblocked',
    tbValidator('param', Type.Object({ carrierId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/carriers/:carrierId/getdayofweekblocked',
    tbValidator('param', Type.Object({ carrierId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/removedayofweekblocked',
    tbValidator('param', Type.Object({ carrierId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/docks',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/docks/:dockId',
    tbValidator('param', Type.Object({ dockId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/docks/:dockId',
    tbValidator('param', Type.Object({ dockId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/activation',
    tbValidator('param', Type.Object({ dockId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/deactivation',
    tbValidator('param', Type.Object({ dockId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/freights/:carrierId/values/update',
    tbValidator('param', Type.Object({ carrierId: Type.String({ examples: ['carrier123'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/freights/:carrierId/:cep/values',
    tbValidator(
      'param',
      Type.Object({
        carrierId: Type.String({ examples: ['carrier-123'] }),
        cep: Type.String({ examples: ['12345000'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/geoshape',
    tbValidator(
      'query',
      Type.Object({
        page: Type.String({ examples: ['{{page}}'] }),
        perPage: Type.String({ examples: ['{{perPage}}'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/geoshape',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/geoshape/:polygonName',
    tbValidator('param', Type.Object({ polygonName: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/geoshape/:polygonName',
    tbValidator('param', Type.Object({ polygonName: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/holidays',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    tbValidator('param', Type.Object({ holidayId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    tbValidator('param', Type.Object({ holidayId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    tbValidator('param', Type.Object({ holidayId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/_search',
    tbValidator(
      'query',
      Type.Object({
        page: Type.String({ examples: ['{{pageNumber}}'] }),
        pageSize: Type.String({ examples: ['{{pageSize}}'] }),
        keyword: Type.String({ examples: [''] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    tbValidator('param', Type.Object({ pickupPointId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    tbValidator('param', Type.Object({ pickupPointId: Type.String({ examples: ['123456789'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    tbValidator('param', Type.Object({ pickupPointId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/warehouses',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId',
    tbValidator('param', Type.Object({ warehouseId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId',
    tbValidator('param', Type.Object({ warehouseId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/activation',
    tbValidator('param', Type.Object({ warehouseId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/deactivation',
    tbValidator('param', Type.Object({ warehouseId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:itemId/warehouses/:warehouseId/dispatched',
    tbValidator('param', Type.Object({ itemId: Type.String(), warehouseId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/docks/:dockId',
    tbValidator('param', Type.Object({ skuId: Type.String(), dockId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/docks/:dockId/warehouses/:warehouseId',
    tbValidator(
      'param',
      Type.Object({ skuId: Type.String(), dockId: Type.String(), warehouseId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId',
    tbValidator('param', Type.Object({ skuId: Type.String(), warehouseId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots',
    tbValidator('param', Type.Object({ skuId: Type.String(), warehouseId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json; charset=utf-8'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots/:supplyLotId',
    tbValidator(
      'param',
      Type.Object({ skuId: Type.String(), warehouseId: Type.String(), supplyLotId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots/:supplyLotId/transfer',
    tbValidator(
      'param',
      Type.Object({ skuId: Type.String(), warehouseId: Type.String(), supplyLotId: Type.String() }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:reservationId',
    tbValidator('param', Type.Object({ reservationId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/acknowledge',
    tbValidator('param', Type.Object({ reservationId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/cancel',
    tbValidator('param', Type.Object({ reservationId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/confirm',
    tbValidator('param', Type.Object({ reservationId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:warehouseId/:skuId',
    tbValidator('param', Type.Object({ warehouseId: Type.String(), skuId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/skus/:skuId',
    tbValidator('param', Type.Object({ skuId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/inventory/skus/:skuId/warehouses/:warehouseId',
    tbValidator('param', Type.Object({ skuId: Type.String(), warehouseId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/shipping-policies',
    tbValidator(
      'query',
      Type.Object({
        page: Type.String({ examples: ['page'] }),
        perPage: Type.String({ examples: ['perPage'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/shipping-policies',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        businessHourSettings: Type.Object(
          {
            carrierBusinessHours: Type.Array(
              Type.Object(
                {
                  closingTime: Type.String({
                    description: 'Closing time.',
                    examples: ['23:59:59'],
                  }),
                  dayOfWeek: Type.Integer({
                    description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                    examples: [1],
                  }),
                  openingTime: Type.String({
                    description: 'Opening time.',
                    examples: ['00:00:00'],
                  }),
                },
                { description: 'Object containing business hour configuration.' },
              ),
              { description: 'Array containing objects with business hour configurations.' },
            ),
            isOpenOutsideBusinessHours: Type.Boolean({
              description:
                'Select whether the shipping policy allows deliveries outside business hours.',
              examples: [true],
            }),
          },
          {
            description: 'Business hour configuration.',
            examples: [
              {
                carrierBusinessHours: [
                  { closingTime: '18:59:59', dayOfWeek: 0, openingTime: '09:00:00' },
                ],
                isOpenOutsideBusinessHours: true,
              },
            ],
          },
        ),
        carrierSchedule: Type.Optional(
          Type.Array(
            Type.Object({
              dayOfWeek: Type.Optional(
                Type.Integer({
                  description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                  examples: [0],
                }),
              ),
              timeLimit: Type.Optional(
                Type.String({ description: 'Time limit.', examples: ['time_limit'] }),
              ),
            }),
            { description: 'Schedule sent by the carrier, to configure Shipping policy' },
          ),
        ),
        cubicWeightSettings: Type.Object(
          {
            minimunAcceptableVolumetricWeight: Type.Number({ description: '', examples: [0] }),
            volumetricFactor: Type.Number({
              description: 'Factor that will be used on the cubic weight calculation.',
              examples: [0],
            }),
          },
          {
            description: "Measure that accounts package's volume, and not only weight.",
            examples: [{ minimunAcceptableVolumetricWeight: 5, volumetricFactor: 3 }],
          },
        ),
        deliveryScheduleSettings: Type.Object(
          {
            dayOfWeekForDelivery: Type.Array(
              Type.Object({
                dayOfWeek: Type.Integer({
                  description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                  examples: [2],
                }),
                deliveryRanges: Type.Array(
                  Type.Object({
                    deliveryCapacity: Type.Optional(
                      Type.Array(
                        Type.Object(
                          {
                            capacityType: Type.String({
                              description:
                                'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                              examples: ['ORDERS_QUANTITY'],
                            }),
                            maxValue: Type.Number({
                              description:
                                'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                              examples: [0],
                            }),
                          },
                          { examples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }] },
                        ),
                        {
                          description:
                            'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                        },
                      ),
                    ),
                    endTime: Type.String({
                      description: 'End time for day of the week.',
                      examples: ['12:30:00'],
                    }),
                    listPrice: Type.Number({
                      description: 'List price for day of the week.',
                      examples: [0],
                    }),
                    startTime: Type.String({
                      description: 'Start time for day of the week.',
                      examples: ['11:00:00'],
                    }),
                  }),
                  { description: 'Reservation windows for scheduled delivery.' },
                ),
              }),
              {
                description:
                  'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
                examples: [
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
              },
            ),
            maxRangeDelivery: Type.Number({
              description:
                "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
              examples: [0],
            }),
            useDeliverySchedule: Type.Boolean({
              description: 'Select the Scheduled Delivery configuration.',
              examples: [true],
            }),
          },
          {
            description: 'Settings for the Scheduled Delivery feature.',
            examples: [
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
          },
        ),
        id: Type.String({ description: 'ID of the shipping policy.', examples: ['123'] }),
        isActive: Type.Boolean({
          description: 'Indicates whether shipping policy is active or not.',
          examples: [false],
        }),
        maxDimension: Type.Object(
          {
            largestMeasure: Type.Number({
              description: 'Largest measure of the package.',
              examples: [0],
            }),
            maxMeasureSum: Type.Number({
              description: 'Sum of all maximum measures of the package.',
              examples: [0],
            }),
          },
          {
            description:
              'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
            examples: [{ largestMeasure: 15, maxMeasureSum: 25 }],
          },
        ),
        maximumValueAceptable: Type.Number({
          description: 'Maximum value accepted by the carrier, to realize the shipping.',
          examples: [0],
        }),
        minimumValueAceptable: Type.Number({
          description: 'Minimum value accepted by the carrier, to realize the shipping.',
          examples: [0],
        }),
        modalSettings: Type.Object(
          {
            modals: Type.Array(Type.Any(), {
              description: 'Type of special freight.',
              examples: [['Modal1']],
            }),
            useOnlyItemsWithDefinedModal: Type.Boolean({
              description:
                "When set as `true`, the modal's configurations will apply only for items with a defined modal.",
              examples: [false],
            }),
          },
          {
            description:
              'Configurations for the [modal](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125), which is the attachement of a specific product to a carrier specialized in delivering that type of product.',
            examples: [{ modals: ['Modal1'], useOnlyItemsWithDefinedModal: false }],
          },
        ),
        name: Type.String({ description: 'Name of the shipping policy.', examples: ['Normal'] }),
        numberOfItemsPerShipment: Type.Integer({
          description:
            "Capacity of your store's logistics of shipment, determines number of items permitted per shipment.",
          examples: [5],
        }),
        pickupPointsSettings: Type.Object(
          {
            pickupPointIds: Type.Array(Type.Any(), {
              description: 'Insert the IDs for pickup points previously configured in your store.',
              examples: [['Id1', 'Id2']],
            }),
            pickupPointTags: Type.Array(Type.Any(), {
              description: 'Insert the tags for pickup points previously configured in your store.',
              examples: [['Tag1', 'Tag2']],
            }),
            sellers: Type.Array(Type.Any(), {
              description:
                'Sellers that will be associated with the [pickup points](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) of the shipping policy being created.',
              examples: [['Seller1']],
            }),
          },
          {
            description: 'Configuration for Pickup Points.',
            examples: [
              { pickupPointIds: ['null'], pickupPointTags: ['null'], sellers: ['cosmetics2'] },
            ],
          },
        ),
        shippingMethod: Type.String({
          description:
            'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation',
          examples: ['Normal'],
        }),
        weekendAndHolidays: Type.Object(
          {
            holiday: Type.Boolean({
              description: 'Does the shipping policy allow deliveries onholidays?',
              examples: [false],
            }),
            saturday: Type.Boolean({
              description: 'Does the shipping policy allow deliveries on saturdays?',
              examples: [false],
            }),
            sunday: Type.Boolean({
              description: 'Does the shipping policy allow deliveries on sundays?',
              examples: [false],
            }),
          },
          {
            description: 'If the shipping policy includes deliveries on weekends and holidays.',
            examples: [{ holiday: false, saturday: false, sunday: false }],
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/shipping-policies/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['id'] }) })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/shipping-policies/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['shippingpolicyid1'] }) })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        deliveryOnWeekends: Type.Boolean({
          description: 'If the shipping policy (carrier) delivers on weekends',
          examples: [false],
        }),
        deliveryScheduleSettings: Type.Optional(
          Type.Object(
            {
              dayOfWeekForDelivery: Type.Array(
                Type.Object({
                  dayOfWeek: Type.Integer({
                    description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                    examples: [2],
                  }),
                  deliveryRanges: Type.Array(
                    Type.Object({
                      deliveryCapacity: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              capacityType: Type.String({
                                description:
                                  'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                                examples: ['ORDERS_QUANTITY'],
                              }),
                              maxValue: Type.Number({
                                description:
                                  'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                                examples: [0],
                              }),
                            },
                            { examples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }] },
                          ),
                          {
                            description:
                              'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                          },
                        ),
                      ),
                      endTime: Type.String({
                        description: 'End time for day of the week.',
                        examples: ['12:30:00'],
                      }),
                      listPrice: Type.Number({
                        description: 'List price for day of the week.',
                        examples: [0],
                      }),
                      startTime: Type.String({
                        description: 'Start time for day of the week.',
                        examples: ['11:00:00'],
                      }),
                    }),
                    { description: 'Reservation windows for scheduled delivery.' },
                  ),
                }),
                {
                  description:
                    'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
                },
              ),
              maxRangeDelivery: Type.Number({
                description:
                  "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
                examples: [0],
              }),
              useDeliverySchedule: Type.Boolean({
                description: 'Select the Scheduled Delivery configuration.',
                examples: [true],
              }),
            },
            { description: 'Settings for the Scheduled Delivery feature.' },
          ),
        ),
        isActive: Type.Boolean({
          description: 'If the shipping policy is active or not.',
          examples: [true],
        }),
        maxDimension: Type.Object(
          {
            largestMeasure: Type.Number({
              description: 'Largest measure of the package.',
              examples: [0],
            }),
            maxMeasureSum: Type.Number({
              description: 'Sum of all maximum measures of the package.',
              examples: [0],
            }),
          },
          {
            description:
              'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
            examples: [{ largestMeasure: 10, maxMeasureSum: 30 }],
          },
        ),
        name: Type.String({
          description: 'Name of the shipping policy',
          examples: ['Correios PAC'],
        }),
        shippingMethod: Type.String({
          description:
            'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation.',
          examples: ['Normal'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/shipping-policies/:id',
    tbValidator('param', Type.Object({ id: Type.String({ examples: ['id'] }) })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/shipping/calculate',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json; charset=utf-8' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
