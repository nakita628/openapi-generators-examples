import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/logistics-capacity/resources/carrier@:capacityType@:shippingPolicyId/time-frames',
    sValidator(
      'param',
      z.object({
        capacityType: z.string().meta({ examples: ['{{capacityType}}'] }),
        shippingPolicyId: z.string().meta({ examples: ['{{shippingPolicyId}}'] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        rangeStart: z.string().meta({ examples: ['yyyy-mm-dd'] }),
        rangeEnd: z.string().meta({ examples: ['yyyy-mm-dd'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().meta({ examples: ['application/vnd.vtex.availability.v1+json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics-capacity/resources/carrier@:capacityType@:shippingPolicyId/time-frames/:windowDayF:windowStartTimeT:windowEndTime',
    sValidator(
      'param',
      z.object({
        capacityType: z.string().meta({ examples: ['{{capacityType}}'] }),
        shippingPolicyId: z.string().meta({ examples: ['{{shippingPolicyId}}'] }),
        windowDay: z.string().meta({ examples: ['yyyy-mm-dd'] }),
        windowStartTime: z.string().meta({ examples: ['hhmm'] }),
        windowEndTime: z.string().meta({ examples: ['hhmm'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().meta({ examples: ['application/vnd.vtex.availability.v1+json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/adddayofweekblocked',
    sValidator('param', z.object({ carrierId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/carriers/:carrierId/getdayofweekblocked',
    sValidator('param', z.object({ carrierId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/removedayofweekblocked',
    sValidator('param', z.object({ carrierId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/docks',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/docks/:dockId',
    sValidator('param', z.object({ dockId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/docks/:dockId',
    sValidator('param', z.object({ dockId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/activation',
    sValidator('param', z.object({ dockId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/deactivation',
    sValidator('param', z.object({ dockId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/freights/:carrierId/values/update',
    sValidator('param', z.object({ carrierId: z.string().meta({ examples: ['carrier123'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/freights/:carrierId/:cep/values',
    sValidator(
      'param',
      z.object({
        carrierId: z.string().meta({ examples: ['carrier-123'] }),
        cep: z.string().meta({ examples: ['12345000'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/geoshape',
    sValidator(
      'query',
      z.object({
        page: z.string().meta({ examples: ['{{page}}'] }),
        perPage: z.string().meta({ examples: ['{{perPage}}'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/geoshape',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/geoshape/:polygonName',
    sValidator('param', z.object({ polygonName: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/geoshape/:polygonName',
    sValidator('param', z.object({ polygonName: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/holidays',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    sValidator('param', z.object({ holidayId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    sValidator('param', z.object({ holidayId: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json; charset=utf-8'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    sValidator('param', z.object({ holidayId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/_search',
    sValidator(
      'query',
      z.object({
        page: z.string().meta({ examples: ['{{pageNumber}}'] }),
        pageSize: z.string().meta({ examples: ['{{pageSize}}'] }),
        keyword: z.string().meta({ examples: [''] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    sValidator('param', z.object({ pickupPointId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    sValidator('param', z.object({ pickupPointId: z.string().meta({ examples: ['123456789'] }) })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    sValidator('param', z.object({ pickupPointId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/warehouses',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json; charset=utf-8'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId',
    sValidator('param', z.object({ warehouseId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId',
    sValidator('param', z.object({ warehouseId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/activation',
    sValidator('param', z.object({ warehouseId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/deactivation',
    sValidator('param', z.object({ warehouseId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:itemId/warehouses/:warehouseId/dispatched',
    sValidator('param', z.object({ itemId: z.string(), warehouseId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/docks/:dockId',
    sValidator('param', z.object({ skuId: z.string(), dockId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/docks/:dockId/warehouses/:warehouseId',
    sValidator(
      'param',
      z.object({ skuId: z.string(), dockId: z.string(), warehouseId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId',
    sValidator('param', z.object({ skuId: z.string(), warehouseId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots',
    sValidator('param', z.object({ skuId: z.string(), warehouseId: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json; charset=utf-8'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots/:supplyLotId',
    sValidator(
      'param',
      z.object({ skuId: z.string(), warehouseId: z.string(), supplyLotId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json; charset=utf-8'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots/:supplyLotId/transfer',
    sValidator(
      'param',
      z.object({ skuId: z.string(), warehouseId: z.string(), supplyLotId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json; charset=utf-8'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json; charset=utf-8'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:reservationId',
    sValidator('param', z.object({ reservationId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/acknowledge',
    sValidator('param', z.object({ reservationId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/cancel',
    sValidator('param', z.object({ reservationId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/confirm',
    sValidator('param', z.object({ reservationId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:warehouseId/:skuId',
    sValidator('param', z.object({ warehouseId: z.string(), skuId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/skus/:skuId',
    sValidator('param', z.object({ skuId: z.string() })),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/inventory/skus/:skuId/warehouses/:warehouseId',
    sValidator('param', z.object({ skuId: z.string(), warehouseId: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json; charset=utf-8'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/shipping-policies',
    sValidator(
      'query',
      z.object({
        page: z.string().meta({ examples: ['page'] }),
        perPage: z.string().meta({ examples: ['perPage'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/shipping-policies',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        businessHourSettings: z
          .object({
            carrierBusinessHours: z
              .array(
                z
                  .object({
                    closingTime: z
                      .string()
                      .meta({ description: 'Closing time.', examples: ['23:59:59'] }),
                    dayOfWeek: z
                      .int()
                      .meta({
                        description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                        examples: [1],
                      }),
                    openingTime: z
                      .string()
                      .meta({ description: 'Opening time.', examples: ['00:00:00'] }),
                  })
                  .meta({ description: 'Object containing business hour configuration.' }),
              )
              .meta({ description: 'Array containing objects with business hour configurations.' }),
            isOpenOutsideBusinessHours: z
              .boolean()
              .meta({
                description:
                  'Select whether the shipping policy allows deliveries outside business hours.',
                examples: [true],
              }),
          })
          .meta({
            description: 'Business hour configuration.',
            examples: [
              {
                carrierBusinessHours: [
                  { closingTime: '18:59:59', dayOfWeek: 0, openingTime: '09:00:00' },
                ],
                isOpenOutsideBusinessHours: true,
              },
            ],
          }),
        carrierSchedule: z
          .array(
            z.object({
              dayOfWeek: z
                .int()
                .meta({
                  description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                  examples: [0],
                })
                .exactOptional(),
              timeLimit: z
                .string()
                .meta({ description: 'Time limit.', examples: ['time_limit'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Schedule sent by the carrier, to configure Shipping policy' })
          .exactOptional(),
        cubicWeightSettings: z
          .object({
            minimunAcceptableVolumetricWeight: z.number().meta({ description: '', examples: [0] }),
            volumetricFactor: z
              .number()
              .meta({
                description: 'Factor that will be used on the cubic weight calculation.',
                examples: [0],
              }),
          })
          .meta({
            description: "Measure that accounts package's volume, and not only weight.",
            examples: [{ minimunAcceptableVolumetricWeight: 5, volumetricFactor: 3 }],
          }),
        deliveryScheduleSettings: z
          .object({
            dayOfWeekForDelivery: z
              .array(
                z.object({
                  dayOfWeek: z
                    .int()
                    .meta({
                      description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                      examples: [2],
                    }),
                  deliveryRanges: z
                    .array(
                      z.object({
                        deliveryCapacity: z
                          .array(
                            z
                              .object({
                                capacityType: z
                                  .string()
                                  .meta({
                                    description:
                                      'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                                    examples: ['ORDERS_QUANTITY'],
                                  }),
                                maxValue: z
                                  .number()
                                  .meta({
                                    description:
                                      'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                                    examples: [0],
                                  }),
                              })
                              .meta({
                                examples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }],
                              }),
                          )
                          .meta({
                            description:
                              'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                          })
                          .exactOptional(),
                        endTime: z
                          .string()
                          .meta({
                            description: 'End time for day of the week.',
                            examples: ['12:30:00'],
                          }),
                        listPrice: z
                          .number()
                          .meta({ description: 'List price for day of the week.', examples: [0] }),
                        startTime: z
                          .string()
                          .meta({
                            description: 'Start time for day of the week.',
                            examples: ['11:00:00'],
                          }),
                      }),
                    )
                    .meta({ description: 'Reservation windows for scheduled delivery.' }),
                }),
              )
              .meta({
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
              }),
            maxRangeDelivery: z
              .number()
              .meta({
                description:
                  "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
                examples: [0],
              }),
            useDeliverySchedule: z
              .boolean()
              .meta({
                description: 'Select the Scheduled Delivery configuration.',
                examples: [true],
              }),
          })
          .meta({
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
          }),
        id: z.string().meta({ description: 'ID of the shipping policy.', examples: ['123'] }),
        isActive: z
          .boolean()
          .meta({
            description: 'Indicates whether shipping policy is active or not.',
            examples: [false],
          }),
        maxDimension: z
          .object({
            largestMeasure: z
              .number()
              .meta({ description: 'Largest measure of the package.', examples: [0] }),
            maxMeasureSum: z
              .number()
              .meta({ description: 'Sum of all maximum measures of the package.', examples: [0] }),
          })
          .meta({
            description:
              'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
            examples: [{ largestMeasure: 15, maxMeasureSum: 25 }],
          }),
        maximumValueAceptable: z
          .number()
          .meta({
            description: 'Maximum value accepted by the carrier, to realize the shipping.',
            examples: [0],
          }),
        minimumValueAceptable: z
          .number()
          .meta({
            description: 'Minimum value accepted by the carrier, to realize the shipping.',
            examples: [0],
          }),
        modalSettings: z
          .object({
            modals: z
              .array(z.any())
              .meta({ description: 'Type of special freight.', examples: [['Modal1']] }),
            useOnlyItemsWithDefinedModal: z
              .boolean()
              .meta({
                description:
                  "When set as `true`, the modal's configurations will apply only for items with a defined modal.",
                examples: [false],
              }),
          })
          .meta({
            description:
              'Configurations for the [modal](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125), which is the attachement of a specific product to a carrier specialized in delivering that type of product.',
            examples: [{ modals: ['Modal1'], useOnlyItemsWithDefinedModal: false }],
          }),
        name: z
          .string()
          .meta({ description: 'Name of the shipping policy.', examples: ['Normal'] }),
        numberOfItemsPerShipment: z
          .int()
          .meta({
            description:
              "Capacity of your store's logistics of shipment, determines number of items permitted per shipment.",
            examples: [5],
          }),
        pickupPointsSettings: z
          .object({
            pickupPointIds: z
              .array(z.any())
              .meta({
                description:
                  'Insert the IDs for pickup points previously configured in your store.',
                examples: [['Id1', 'Id2']],
              }),
            pickupPointTags: z
              .array(z.any())
              .meta({
                description:
                  'Insert the tags for pickup points previously configured in your store.',
                examples: [['Tag1', 'Tag2']],
              }),
            sellers: z
              .array(z.any())
              .meta({
                description:
                  'Sellers that will be associated with the [pickup points](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) of the shipping policy being created.',
                examples: [['Seller1']],
              }),
          })
          .meta({
            description: 'Configuration for Pickup Points.',
            examples: [
              { pickupPointIds: ['null'], pickupPointTags: ['null'], sellers: ['cosmetics2'] },
            ],
          }),
        shippingMethod: z
          .string()
          .meta({
            description:
              'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation',
            examples: ['Normal'],
          }),
        weekendAndHolidays: z
          .object({
            holiday: z
              .boolean()
              .meta({
                description: 'Does the shipping policy allow deliveries onholidays?',
                examples: [false],
              }),
            saturday: z
              .boolean()
              .meta({
                description: 'Does the shipping policy allow deliveries on saturdays?',
                examples: [false],
              }),
            sunday: z
              .boolean()
              .meta({
                description: 'Does the shipping policy allow deliveries on sundays?',
                examples: [false],
              }),
          })
          .meta({
            description: 'If the shipping policy includes deliveries on weekends and holidays.',
            examples: [{ holiday: false, saturday: false, sunday: false }],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/shipping-policies/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['id'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/shipping-policies/:id',
    sValidator('param', z.object({ id: z.string().meta({ examples: ['shippingpolicyid1'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({
        deliveryOnWeekends: z
          .boolean()
          .meta({
            description: 'If the shipping policy (carrier) delivers on weekends',
            examples: [false],
          }),
        deliveryScheduleSettings: z
          .object({
            dayOfWeekForDelivery: z
              .array(
                z.object({
                  dayOfWeek: z
                    .int()
                    .meta({
                      description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                      examples: [2],
                    }),
                  deliveryRanges: z
                    .array(
                      z.object({
                        deliveryCapacity: z
                          .array(
                            z
                              .object({
                                capacityType: z
                                  .string()
                                  .meta({
                                    description:
                                      'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                                    examples: ['ORDERS_QUANTITY'],
                                  }),
                                maxValue: z
                                  .number()
                                  .meta({
                                    description:
                                      'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                                    examples: [0],
                                  }),
                              })
                              .meta({
                                examples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }],
                              }),
                          )
                          .meta({
                            description:
                              'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                          })
                          .exactOptional(),
                        endTime: z
                          .string()
                          .meta({
                            description: 'End time for day of the week.',
                            examples: ['12:30:00'],
                          }),
                        listPrice: z
                          .number()
                          .meta({ description: 'List price for day of the week.', examples: [0] }),
                        startTime: z
                          .string()
                          .meta({
                            description: 'Start time for day of the week.',
                            examples: ['11:00:00'],
                          }),
                      }),
                    )
                    .meta({ description: 'Reservation windows for scheduled delivery.' }),
                }),
              )
              .meta({
                description:
                  'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
              }),
            maxRangeDelivery: z
              .number()
              .meta({
                description:
                  "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
                examples: [0],
              }),
            useDeliverySchedule: z
              .boolean()
              .meta({
                description: 'Select the Scheduled Delivery configuration.',
                examples: [true],
              }),
          })
          .meta({ description: 'Settings for the Scheduled Delivery feature.' })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({ description: 'If the shipping policy is active or not.', examples: [true] }),
        maxDimension: z
          .object({
            largestMeasure: z
              .number()
              .meta({ description: 'Largest measure of the package.', examples: [0] }),
            maxMeasureSum: z
              .number()
              .meta({ description: 'Sum of all maximum measures of the package.', examples: [0] }),
          })
          .meta({
            description:
              'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
            examples: [{ largestMeasure: 10, maxMeasureSum: 30 }],
          }),
        name: z
          .string()
          .meta({ description: 'Name of the shipping policy', examples: ['Correios PAC'] }),
        shippingMethod: z
          .string()
          .meta({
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
    sValidator('param', z.object({ id: z.string().meta({ examples: ['id'] }) })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/shipping/calculate',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json; charset=utf-8'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
