import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/logistics-capacity/resources/carrier@:capacityType@:shippingPolicyId/time-frames',
    sValidator(
      'param',
      v.object({
        capacityType: v.pipe(v.string(), v.metadata({ examples: ['{{capacityType}}'] })),
        shippingPolicyId: v.pipe(v.string(), v.metadata({ examples: ['{{shippingPolicyId}}'] })),
      }),
    ),
    sValidator(
      'query',
      v.object({
        rangeStart: v.pipe(v.string(), v.metadata({ examples: ['yyyy-mm-dd'] })),
        rangeEnd: v.pipe(v.string(), v.metadata({ examples: ['yyyy-mm-dd'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/vnd.vtex.availability.v1+json'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics-capacity/resources/carrier@:capacityType@:shippingPolicyId/time-frames/:windowDayF:windowStartTimeT:windowEndTime',
    sValidator(
      'param',
      v.object({
        capacityType: v.pipe(v.string(), v.metadata({ examples: ['{{capacityType}}'] })),
        shippingPolicyId: v.pipe(v.string(), v.metadata({ examples: ['{{shippingPolicyId}}'] })),
        windowDay: v.pipe(v.string(), v.metadata({ examples: ['yyyy-mm-dd'] })),
        windowStartTime: v.pipe(v.string(), v.metadata({ examples: ['hhmm'] })),
        windowEndTime: v.pipe(v.string(), v.metadata({ examples: ['hhmm'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/vnd.vtex.availability.v1+json'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/adddayofweekblocked',
    sValidator('param', v.object({ carrierId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/carriers/:carrierId/getdayofweekblocked',
    sValidator('param', v.object({ carrierId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/removedayofweekblocked',
    sValidator('param', v.object({ carrierId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/docks',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/docks/:dockId',
    sValidator('param', v.object({ dockId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/docks/:dockId',
    sValidator('param', v.object({ dockId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/activation',
    sValidator('param', v.object({ dockId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/deactivation',
    sValidator('param', v.object({ dockId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/freights/:carrierId/values/update',
    sValidator(
      'param',
      v.object({ carrierId: v.pipe(v.string(), v.metadata({ examples: ['carrier123'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/freights/:carrierId/:cep/values',
    sValidator(
      'param',
      v.object({
        carrierId: v.pipe(v.string(), v.metadata({ examples: ['carrier-123'] })),
        cep: v.pipe(v.string(), v.metadata({ examples: ['12345000'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/geoshape',
    sValidator(
      'query',
      v.object({
        page: v.pipe(v.string(), v.metadata({ examples: ['{{page}}'] })),
        perPage: v.pipe(v.string(), v.metadata({ examples: ['{{perPage}}'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/geoshape',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/geoshape/:polygonName',
    sValidator('param', v.object({ polygonName: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/geoshape/:polygonName',
    sValidator('param', v.object({ polygonName: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/holidays',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    sValidator('param', v.object({ holidayId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    sValidator('param', v.object({ holidayId: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    sValidator('param', v.object({ holidayId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/_search',
    sValidator(
      'query',
      v.object({
        page: v.pipe(v.string(), v.metadata({ examples: ['{{pageNumber}}'] })),
        pageSize: v.pipe(v.string(), v.metadata({ examples: ['{{pageSize}}'] })),
        keyword: v.pipe(v.string(), v.metadata({ examples: [''] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    sValidator('param', v.object({ pickupPointId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    sValidator(
      'param',
      v.object({ pickupPointId: v.pipe(v.string(), v.metadata({ examples: ['123456789'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    sValidator('param', v.object({ pickupPointId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/warehouses',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId',
    sValidator('param', v.object({ warehouseId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId',
    sValidator('param', v.object({ warehouseId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/activation',
    sValidator('param', v.object({ warehouseId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/deactivation',
    sValidator('param', v.object({ warehouseId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:itemId/warehouses/:warehouseId/dispatched',
    sValidator('param', v.object({ itemId: v.string(), warehouseId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/docks/:dockId',
    sValidator('param', v.object({ skuId: v.string(), dockId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/docks/:dockId/warehouses/:warehouseId',
    sValidator(
      'param',
      v.object({ skuId: v.string(), dockId: v.string(), warehouseId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId',
    sValidator('param', v.object({ skuId: v.string(), warehouseId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots',
    sValidator('param', v.object({ skuId: v.string(), warehouseId: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json; charset=utf-8'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots/:supplyLotId',
    sValidator(
      'param',
      v.object({ skuId: v.string(), warehouseId: v.string(), supplyLotId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots/:supplyLotId/transfer',
    sValidator(
      'param',
      v.object({ skuId: v.string(), warehouseId: v.string(), supplyLotId: v.string() }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:reservationId',
    sValidator('param', v.object({ reservationId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/acknowledge',
    sValidator('param', v.object({ reservationId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/cancel',
    sValidator('param', v.object({ reservationId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/confirm',
    sValidator('param', v.object({ reservationId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:warehouseId/:skuId',
    sValidator('param', v.object({ warehouseId: v.string(), skuId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/skus/:skuId',
    sValidator('param', v.object({ skuId: v.string() })),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/inventory/skus/:skuId/warehouses/:warehouseId',
    sValidator('param', v.object({ skuId: v.string(), warehouseId: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/shipping-policies',
    sValidator(
      'query',
      v.object({
        page: v.pipe(v.string(), v.metadata({ examples: ['page'] })),
        perPage: v.pipe(v.string(), v.metadata({ examples: ['perPage'] })),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/shipping-policies',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        businessHourSettings: v.pipe(
          v.object({
            carrierBusinessHours: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    closingTime: v.pipe(
                      v.string(),
                      v.description('Closing time.'),
                      v.metadata({ examples: ['23:59:59'] }),
                    ),
                    dayOfWeek: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Day of the week, from `0` (sunday) to `6` (saturday).'),
                      v.metadata({ examples: [1] }),
                    ),
                    openingTime: v.pipe(
                      v.string(),
                      v.description('Opening time.'),
                      v.metadata({ examples: ['00:00:00'] }),
                    ),
                  }),
                  v.description('Object containing business hour configuration.'),
                ),
              ),
              v.description('Array containing objects with business hour configurations.'),
            ),
            isOpenOutsideBusinessHours: v.pipe(
              v.boolean(),
              v.description(
                'Select whether the shipping policy allows deliveries outside business hours.',
              ),
              v.metadata({ examples: [true] }),
            ),
          }),
          v.description('Business hour configuration.'),
          v.metadata({
            examples: [
              {
                carrierBusinessHours: [
                  { closingTime: '18:59:59', dayOfWeek: 0, openingTime: '09:00:00' },
                ],
                isOpenOutsideBusinessHours: true,
              },
            ],
          }),
        ),
        carrierSchedule: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  dayOfWeek: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Day of the week, from `0` (sunday) to `6` (saturday).'),
                    v.metadata({ examples: [0] }),
                  ),
                  timeLimit: v.pipe(
                    v.string(),
                    v.description('Time limit.'),
                    v.metadata({ examples: ['time_limit'] }),
                  ),
                }),
              ),
            ),
            v.description('Schedule sent by the carrier, to configure Shipping policy'),
          ),
        ),
        cubicWeightSettings: v.pipe(
          v.object({
            minimunAcceptableVolumetricWeight: v.pipe(
              v.number(),
              v.description(''),
              v.metadata({ examples: [0] }),
            ),
            volumetricFactor: v.pipe(
              v.number(),
              v.description('Factor that will be used on the cubic weight calculation.'),
              v.metadata({ examples: [0] }),
            ),
          }),
          v.description("Measure that accounts package's volume, and not only weight."),
          v.metadata({ examples: [{ minimunAcceptableVolumetricWeight: 5, volumetricFactor: 3 }] }),
        ),
        deliveryScheduleSettings: v.pipe(
          v.object({
            dayOfWeekForDelivery: v.pipe(
              v.array(
                v.object({
                  dayOfWeek: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Day of the week, from `0` (sunday) to `6` (saturday).'),
                    v.metadata({ examples: [2] }),
                  ),
                  deliveryRanges: v.pipe(
                    v.array(
                      v.object({
                        deliveryCapacity: v.optional(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  capacityType: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                                    ),
                                    v.metadata({ examples: ['ORDERS_QUANTITY'] }),
                                  ),
                                  maxValue: v.pipe(
                                    v.number(),
                                    v.description(
                                      'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                                    ),
                                    v.metadata({ examples: [0] }),
                                  ),
                                }),
                                v.metadata({
                                  examples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }],
                                }),
                              ),
                            ),
                            v.description(
                              'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                            ),
                          ),
                        ),
                        endTime: v.pipe(
                          v.string(),
                          v.description('End time for day of the week.'),
                          v.metadata({ examples: ['12:30:00'] }),
                        ),
                        listPrice: v.pipe(
                          v.number(),
                          v.description('List price for day of the week.'),
                          v.metadata({ examples: [0] }),
                        ),
                        startTime: v.pipe(
                          v.string(),
                          v.description('Start time for day of the week.'),
                          v.metadata({ examples: ['11:00:00'] }),
                        ),
                      }),
                    ),
                    v.description('Reservation windows for scheduled delivery.'),
                  ),
                }),
              ),
              v.description(
                'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
              ),
              v.metadata({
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
              }),
            ),
            maxRangeDelivery: v.pipe(
              v.number(),
              v.description(
                "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
              ),
              v.metadata({ examples: [0] }),
            ),
            useDeliverySchedule: v.pipe(
              v.boolean(),
              v.description('Select the Scheduled Delivery configuration.'),
              v.metadata({ examples: [true] }),
            ),
          }),
          v.description('Settings for the Scheduled Delivery feature.'),
          v.metadata({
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
          }),
        ),
        id: v.pipe(
          v.string(),
          v.description('ID of the shipping policy.'),
          v.metadata({ examples: ['123'] }),
        ),
        isActive: v.pipe(
          v.boolean(),
          v.description('Indicates whether shipping policy is active or not.'),
          v.metadata({ examples: [false] }),
        ),
        maxDimension: v.pipe(
          v.object({
            largestMeasure: v.pipe(
              v.number(),
              v.description('Largest measure of the package.'),
              v.metadata({ examples: [0] }),
            ),
            maxMeasureSum: v.pipe(
              v.number(),
              v.description('Sum of all maximum measures of the package.'),
              v.metadata({ examples: [0] }),
            ),
          }),
          v.description(
            'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
          ),
          v.metadata({ examples: [{ largestMeasure: 15, maxMeasureSum: 25 }] }),
        ),
        maximumValueAceptable: v.pipe(
          v.number(),
          v.description('Maximum value accepted by the carrier, to realize the shipping.'),
          v.metadata({ examples: [0] }),
        ),
        minimumValueAceptable: v.pipe(
          v.number(),
          v.description('Minimum value accepted by the carrier, to realize the shipping.'),
          v.metadata({ examples: [0] }),
        ),
        modalSettings: v.pipe(
          v.object({
            modals: v.pipe(
              v.array(v.any()),
              v.description('Type of special freight.'),
              v.metadata({ examples: [['Modal1']] }),
            ),
            useOnlyItemsWithDefinedModal: v.pipe(
              v.boolean(),
              v.description(
                "When set as `true`, the modal's configurations will apply only for items with a defined modal.",
              ),
              v.metadata({ examples: [false] }),
            ),
          }),
          v.description(
            'Configurations for the [modal](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125), which is the attachement of a specific product to a carrier specialized in delivering that type of product.',
          ),
          v.metadata({ examples: [{ modals: ['Modal1'], useOnlyItemsWithDefinedModal: false }] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the shipping policy.'),
          v.metadata({ examples: ['Normal'] }),
        ),
        numberOfItemsPerShipment: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Capacity of your store's logistics of shipment, determines number of items permitted per shipment.",
          ),
          v.metadata({ examples: [5] }),
        ),
        pickupPointsSettings: v.pipe(
          v.object({
            pickupPointIds: v.pipe(
              v.array(v.any()),
              v.description(
                'Insert the IDs for pickup points previously configured in your store.',
              ),
              v.metadata({ examples: [['Id1', 'Id2']] }),
            ),
            pickupPointTags: v.pipe(
              v.array(v.any()),
              v.description(
                'Insert the tags for pickup points previously configured in your store.',
              ),
              v.metadata({ examples: [['Tag1', 'Tag2']] }),
            ),
            sellers: v.pipe(
              v.array(v.any()),
              v.description(
                'Sellers that will be associated with the [pickup points](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) of the shipping policy being created.',
              ),
              v.metadata({ examples: [['Seller1']] }),
            ),
          }),
          v.description('Configuration for Pickup Points.'),
          v.metadata({
            examples: [
              { pickupPointIds: ['null'], pickupPointTags: ['null'], sellers: ['cosmetics2'] },
            ],
          }),
        ),
        shippingMethod: v.pipe(
          v.string(),
          v.description(
            'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation',
          ),
          v.metadata({ examples: ['Normal'] }),
        ),
        weekendAndHolidays: v.pipe(
          v.object({
            holiday: v.pipe(
              v.boolean(),
              v.description('Does the shipping policy allow deliveries onholidays?'),
              v.metadata({ examples: [false] }),
            ),
            saturday: v.pipe(
              v.boolean(),
              v.description('Does the shipping policy allow deliveries on saturdays?'),
              v.metadata({ examples: [false] }),
            ),
            sunday: v.pipe(
              v.boolean(),
              v.description('Does the shipping policy allow deliveries on sundays?'),
              v.metadata({ examples: [false] }),
            ),
          }),
          v.description('If the shipping policy includes deliveries on weekends and holidays.'),
          v.metadata({ examples: [{ holiday: false, saturday: false, sunday: false }] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/shipping-policies/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['id'] })) })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/shipping-policies/:id',
    sValidator(
      'param',
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['shippingpolicyid1'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.object({
        deliveryOnWeekends: v.pipe(
          v.boolean(),
          v.description('If the shipping policy (carrier) delivers on weekends'),
          v.metadata({ examples: [false] }),
        ),
        deliveryScheduleSettings: v.optional(
          v.pipe(
            v.object({
              dayOfWeekForDelivery: v.pipe(
                v.array(
                  v.object({
                    dayOfWeek: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Day of the week, from `0` (sunday) to `6` (saturday).'),
                      v.metadata({ examples: [2] }),
                    ),
                    deliveryRanges: v.pipe(
                      v.array(
                        v.object({
                          deliveryCapacity: v.optional(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.object({
                                    capacityType: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                                      ),
                                      v.metadata({ examples: ['ORDERS_QUANTITY'] }),
                                    ),
                                    maxValue: v.pipe(
                                      v.number(),
                                      v.description(
                                        'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                                      ),
                                      v.metadata({ examples: [0] }),
                                    ),
                                  }),
                                  v.metadata({
                                    examples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }],
                                  }),
                                ),
                              ),
                              v.description(
                                'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                              ),
                            ),
                          ),
                          endTime: v.pipe(
                            v.string(),
                            v.description('End time for day of the week.'),
                            v.metadata({ examples: ['12:30:00'] }),
                          ),
                          listPrice: v.pipe(
                            v.number(),
                            v.description('List price for day of the week.'),
                            v.metadata({ examples: [0] }),
                          ),
                          startTime: v.pipe(
                            v.string(),
                            v.description('Start time for day of the week.'),
                            v.metadata({ examples: ['11:00:00'] }),
                          ),
                        }),
                      ),
                      v.description('Reservation windows for scheduled delivery.'),
                    ),
                  }),
                ),
                v.description(
                  'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
                ),
              ),
              maxRangeDelivery: v.pipe(
                v.number(),
                v.description(
                  "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
                ),
                v.metadata({ examples: [0] }),
              ),
              useDeliverySchedule: v.pipe(
                v.boolean(),
                v.description('Select the Scheduled Delivery configuration.'),
                v.metadata({ examples: [true] }),
              ),
            }),
            v.description('Settings for the Scheduled Delivery feature.'),
          ),
        ),
        isActive: v.pipe(
          v.boolean(),
          v.description('If the shipping policy is active or not.'),
          v.metadata({ examples: [true] }),
        ),
        maxDimension: v.pipe(
          v.object({
            largestMeasure: v.pipe(
              v.number(),
              v.description('Largest measure of the package.'),
              v.metadata({ examples: [0] }),
            ),
            maxMeasureSum: v.pipe(
              v.number(),
              v.description('Sum of all maximum measures of the package.'),
              v.metadata({ examples: [0] }),
            ),
          }),
          v.description(
            'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
          ),
          v.metadata({ examples: [{ largestMeasure: 10, maxMeasureSum: 30 }] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the shipping policy'),
          v.metadata({ examples: ['Correios PAC'] }),
        ),
        shippingMethod: v.pipe(
          v.string(),
          v.description(
            'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation.',
          ),
          v.metadata({ examples: ['Normal'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/shipping-policies/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['id'] })) })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/shipping/calculate',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
