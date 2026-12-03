import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get(
    '/api/logistics-capacity/resources/carrier@:capacityType@:shippingPolicyId/time-frames',
    sValidator('param', type({ capacityType: 'string', shippingPolicyId: 'string' })),
    sValidator('query', type({ rangeStart: 'string', rangeEnd: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics-capacity/resources/carrier@:capacityType@:shippingPolicyId/time-frames/:windowDayF:windowStartTimeT:windowEndTime',
    sValidator(
      'param',
      type({
        capacityType: 'string',
        shippingPolicyId: 'string',
        windowDay: 'string',
        windowStartTime: 'string',
        windowEndTime: 'string',
      }),
    ),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/adddayofweekblocked',
    sValidator('param', type({ carrierId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/carriers/:carrierId/getdayofweekblocked',
    sValidator('param', type({ carrierId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/removedayofweekblocked',
    sValidator('param', type({ carrierId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/docks',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/docks/:dockId',
    sValidator('param', type({ dockId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/docks/:dockId',
    sValidator('param', type({ dockId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/activation',
    sValidator('param', type({ dockId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/deactivation',
    sValidator('param', type({ dockId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/freights/:carrierId/values/update',
    sValidator('param', type({ carrierId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/freights/:carrierId/:cep/values',
    sValidator('param', type({ carrierId: 'string', cep: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/geoshape',
    sValidator('query', type({ page: 'string', perPage: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/geoshape',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/geoshape/:polygonName',
    sValidator('param', type({ polygonName: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/geoshape/:polygonName',
    sValidator('param', type({ polygonName: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/holidays',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    sValidator('param', type({ holidayId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    sValidator('param', type({ holidayId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    sValidator('param', type({ holidayId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/_search',
    sValidator('query', type({ page: 'string', pageSize: 'string', keyword: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    sValidator('param', type({ pickupPointId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    sValidator('param', type({ pickupPointId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    sValidator('param', type({ pickupPointId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/warehouses',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses',
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId',
    sValidator('param', type({ warehouseId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId',
    sValidator('param', type({ warehouseId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/activation',
    sValidator('param', type({ warehouseId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/deactivation',
    sValidator('param', type({ warehouseId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:itemId/warehouses/:warehouseId/dispatched',
    sValidator('param', type({ itemId: 'string', warehouseId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/docks/:dockId',
    sValidator('param', type({ skuId: 'string', dockId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/docks/:dockId/warehouses/:warehouseId',
    sValidator('param', type({ skuId: 'string', dockId: 'string', warehouseId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId',
    sValidator('param', type({ skuId: 'string', warehouseId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots',
    sValidator('param', type({ skuId: 'string', warehouseId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots/:supplyLotId',
    sValidator('param', type({ skuId: 'string', warehouseId: 'string', supplyLotId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots/:supplyLotId/transfer',
    sValidator('param', type({ skuId: 'string', warehouseId: 'string', supplyLotId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations',
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:reservationId',
    sValidator('param', type({ reservationId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/acknowledge',
    sValidator('param', type({ reservationId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/cancel',
    sValidator('param', type({ reservationId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/confirm',
    sValidator('param', type({ reservationId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:warehouseId/:skuId',
    sValidator('param', type({ warehouseId: 'string', skuId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/skus/:skuId',
    sValidator('param', type({ skuId: 'string' })),
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/inventory/skus/:skuId/warehouses/:warehouseId',
    sValidator('param', type({ skuId: 'string', warehouseId: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/shipping-policies',
    sValidator('query', type({ page: 'string', perPage: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/shipping-policies',
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({
        businessHourSettings: type({
          carrierBusinessHours: type(
            type({
              closingTime: type('string').describe('Closing time.'),
              dayOfWeek: type('number.integer').describe(
                'Day of the week, from `0` (sunday) to `6` (saturday).',
              ),
              openingTime: type('string').describe('Opening time.'),
            }).describe('Object containing business hour configuration.'),
          )
            .array()
            .describe('Array containing objects with business hour configurations.'),
          isOpenOutsideBusinessHours: type('boolean').describe(
            'Select whether the shipping policy allows deliveries outside business hours.',
          ),
        }).describe('Business hour configuration.'),
        'carrierSchedule?': type(
          type({
            'dayOfWeek?': type('number.integer').describe(
              'Day of the week, from `0` (sunday) to `6` (saturday).',
            ),
            'timeLimit?': type('string').describe('Time limit.'),
          }),
        )
          .array()
          .describe('Schedule sent by the carrier, to configure Shipping policy'),
        cubicWeightSettings: type({
          minimunAcceptableVolumetricWeight: type('number').describe(''),
          volumetricFactor: type('number').describe(
            'Factor that will be used on the cubic weight calculation.',
          ),
        }).describe("Measure that accounts package's volume, and not only weight."),
        deliveryScheduleSettings: type({
          dayOfWeekForDelivery: type(
            type({
              dayOfWeek: type('number.integer').describe(
                'Day of the week, from `0` (sunday) to `6` (saturday).',
              ),
              deliveryRanges: type(
                type({
                  'deliveryCapacity?': type(
                    type({
                      capacityType: type('string').describe(
                        'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                      ),
                      maxValue: type('number').describe(
                        'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                    ),
                  endTime: type('string').describe('End time for day of the week.'),
                  listPrice: type('number').describe('List price for day of the week.'),
                  startTime: type('string').describe('Start time for day of the week.'),
                }),
              )
                .array()
                .describe('Reservation windows for scheduled delivery.'),
            }),
          )
            .array()
            .describe(
              'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
            ),
          maxRangeDelivery: type('number').describe(
            "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
          ),
          useDeliverySchedule: type('boolean').describe(
            'Select the Scheduled Delivery configuration.',
          ),
        }).describe('Settings for the Scheduled Delivery feature.'),
        id: type('string').describe('ID of the shipping policy.'),
        isActive: type('boolean').describe('Indicates whether shipping policy is active or not.'),
        maxDimension: type({
          largestMeasure: type('number').describe('Largest measure of the package.'),
          maxMeasureSum: type('number').describe('Sum of all maximum measures of the package.'),
        }).describe(
          'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
        ),
        maximumValueAceptable: type('number').describe(
          'Maximum value accepted by the carrier, to realize the shipping.',
        ),
        minimumValueAceptable: type('number').describe(
          'Minimum value accepted by the carrier, to realize the shipping.',
        ),
        modalSettings: type({
          modals: type('unknown[]').describe('Type of special freight.'),
          useOnlyItemsWithDefinedModal: type('boolean').describe(
            "When set as `true`, the modal's configurations will apply only for items with a defined modal.",
          ),
        }).describe(
          'Configurations for the [modal](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125), which is the attachement of a specific product to a carrier specialized in delivering that type of product.',
        ),
        name: type('string').describe('Name of the shipping policy.'),
        numberOfItemsPerShipment: type('number.integer').describe(
          "Capacity of your store's logistics of shipment, determines number of items permitted per shipment.",
        ),
        pickupPointsSettings: type({
          pickupPointIds: type('unknown[]').describe(
            'Insert the IDs for pickup points previously configured in your store.',
          ),
          pickupPointTags: type('unknown[]').describe(
            'Insert the tags for pickup points previously configured in your store.',
          ),
          sellers: type('unknown[]').describe(
            'Sellers that will be associated with the [pickup points](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) of the shipping policy being created.',
          ),
        }).describe('Configuration for Pickup Points.'),
        shippingMethod: type('string').describe(
          'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation',
        ),
        weekendAndHolidays: type({
          holiday: type('boolean').describe(
            'Does the shipping policy allow deliveries onholidays?',
          ),
          saturday: type('boolean').describe(
            'Does the shipping policy allow deliveries on saturdays?',
          ),
          sunday: type('boolean').describe('Does the shipping policy allow deliveries on sundays?'),
        }).describe('If the shipping policy includes deliveries on weekends and holidays.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/shipping-policies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/shipping-policies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    sValidator(
      'json',
      type({
        deliveryOnWeekends: type('boolean').describe(
          'If the shipping policy (carrier) delivers on weekends',
        ),
        'deliveryScheduleSettings?': type({
          dayOfWeekForDelivery: type(
            type({
              dayOfWeek: type('number.integer').describe(
                'Day of the week, from `0` (sunday) to `6` (saturday).',
              ),
              deliveryRanges: type(
                type({
                  'deliveryCapacity?': type(
                    type({
                      capacityType: type('string').describe(
                        'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                      ),
                      maxValue: type('number').describe(
                        'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                      ),
                    }),
                  )
                    .array()
                    .describe(
                      'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                    ),
                  endTime: type('string').describe('End time for day of the week.'),
                  listPrice: type('number').describe('List price for day of the week.'),
                  startTime: type('string').describe('Start time for day of the week.'),
                }),
              )
                .array()
                .describe('Reservation windows for scheduled delivery.'),
            }),
          )
            .array()
            .describe(
              'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
            ),
          maxRangeDelivery: type('number').describe(
            "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
          ),
          useDeliverySchedule: type('boolean').describe(
            'Select the Scheduled Delivery configuration.',
          ),
        }).describe('Settings for the Scheduled Delivery feature.'),
        isActive: type('boolean').describe('If the shipping policy is active or not.'),
        maxDimension: type({
          largestMeasure: type('number').describe('Largest measure of the package.'),
          maxMeasureSum: type('number').describe('Sum of all maximum measures of the package.'),
        }).describe(
          'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
        ),
        name: type('string').describe('Name of the shipping policy'),
        shippingMethod: type('string').describe(
          'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/shipping-policies/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/shipping/calculate',
    sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
