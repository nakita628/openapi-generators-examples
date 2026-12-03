import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  AddBlockedDeliveryWindowsParams: t.Object({ carrierId: t.String() }),
  AddBlockedDeliveryWindowsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  RetrieveBlockedDeliveryWindowsParams: t.Object({ carrierId: t.String() }),
  RetrieveBlockedDeliveryWindowsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  RemoveBlockedDeliveryWindowsParams: t.Object({ carrierId: t.String() }),
  RemoveBlockedDeliveryWindowsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  AllDocksHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CreateUpdateDockHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DockByIdParams: t.Object({ dockId: t.String() }),
  DockByIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DockParams: t.Object({ dockId: t.String() }),
  DockHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ActivateDockParams: t.Object({ dockId: t.String() }),
  ActivateDockHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DeactivateDockParams: t.Object({ dockId: t.String() }),
  DeactivateDockHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CreateUpdateFreightValuesParams: t.Object({ carrierId: t.String({ example: 'carrier123' }) }),
  CreateUpdateFreightValuesHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  FreightValuesParams: t.Object({
    carrierId: t.String({ example: 'carrier-123' }),
    cep: t.String({ example: '12345000' }),
  }),
  FreightValuesHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  PagedPolygonsQuery: t.Object({
    page: t.String({ example: '{{page}}' }),
    perPage: t.String({ example: '{{perPage}}' }),
  }),
  PagedPolygonsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CreateUpdatePolygonHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  PolygonbyIdParams: t.Object({ polygonName: t.String() }),
  PolygonbyIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DeletePolygonParams: t.Object({ polygonName: t.String() }),
  DeletePolygonHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  AllHolidaysHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  HolidayByIdParams: t.Object({ holidayId: t.String() }),
  HolidayByIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CreateUpdateHolidayParams: t.Object({ holidayId: t.String() }),
  CreateUpdateHolidayHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
  }),
  HolidayParams: t.Object({ holidayId: t.String() }),
  HolidayHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ListAllPickupPpointsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetpagedQuery: t.Object({
    page: t.String({ example: '{{pageNumber}}' }),
    pageSize: t.String({ example: '{{pageSize}}' }),
    keyword: t.String({ example: '' }),
  }),
  GetpagedHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetByIdParams: t.Object({ pickupPointId: t.String() }),
  GetByIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CreateUpdatePickupPointParams: t.Object({ pickupPointId: t.String({ example: '123456789' }) }),
  CreateUpdatePickupPointHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DeleteParams: t.Object({ pickupPointId: t.String() }),
  DeleteHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  AllWarehousesHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CreateUpdateWarehouseHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
  }),
  WarehouseByIdParams: t.Object({ warehouseId: t.String() }),
  WarehouseByIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  RemoveWarehouseParams: t.Object({ warehouseId: t.String() }),
  RemoveWarehouseHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ActivateWarehouseParams: t.Object({ warehouseId: t.String() }),
  ActivateWarehouseHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  DeactivateWarehouseParams: t.Object({ warehouseId: t.String() }),
  DeactivateWarehouseHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetinventorywithdispatchedreservationsParams: t.Object({
    itemId: t.String(),
    warehouseId: t.String(),
  }),
  GetinventorywithdispatchedreservationsHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetinventorywithdispatchedreservationsResponse200: t.Array(
    t.Object({
      availableQuantity: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Available quantity.' }),
      ),
      dispatchedReservationsQuantity: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Dispatched reservations quantity.' }),
      ),
      isUnlimitedQuantity: t.Optional(
        t.Boolean({
          description:
            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
        }),
      ),
      quantity: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'SKU quantity.' })),
      skuId: t.Optional(t.String({ description: 'SKU ID.' })),
      totalReservedQuantity: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Total reserved quantity of the SKU.',
        }),
      ),
      warehouseId: t.Optional(t.String({ description: 'Warehouse ID.' })),
    }),
    {
      example: [
        {
          availableQuantity: 2147483647,
          dispatchedReservationsQuantity: 0,
          isUnlimitedQuantity: true,
          quantity: 2147483647,
          skuId: '1',
          totalReservedQuantity: 0,
          warehouseId: '1',
        },
      ],
    },
  ),
  InventoryperdockParams: t.Object({ itemId: t.String(), dockId: t.String() }),
  InventoryperdockHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  InventoryperdockResponse200: t.Array(
    t.Object({
      availableQuantity: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Amount of items available for sale. Difference between total quantity and reserved quantity.',
        }),
      ),
      dateOfSupplyUtc: t.Optional(t.String({ description: 'Date of supply lot in UTC.' })),
      deliveryChannel: t.Optional(
        t.Array(t.String(), { description: 'List of delivery channels available.' }),
      ),
      dockId: t.Optional(t.String({ description: 'Dock ID.' })),
      isUnlimited: t.Optional(
        t.Boolean({
          description:
            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
        }),
      ),
      keepSellingAfterExpiration: t.Optional(
        t.Boolean({
          description:
            'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
        }),
      ),
      reservedQuantity: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Reserved quantity of the SKU.' }),
      ),
      salesChannel: t.Optional(
        t.Array(t.String(), { description: 'List of sales channels associated.' }),
      ),
      skuId: t.Optional(t.String({ description: 'SKU ID.' })),
      timeToRefill: t.Optional(t.String({ description: 'Time to refill (deprecated).' })),
      totalQuantity: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Total quantity of SKU.' }),
      ),
      transfer: t.Optional(t.String({ description: 'Transfer.' })),
      warehouseId: t.Optional(t.String({ description: 'Warehouse ID.' })),
    }),
    {
      example: [
        {
          availableQuantity: 1000000,
          dateOfSupplyUtc: '2020-04-05T00:00:00+00:00',
          deliveryChannels: ['delivery'],
          dockId: '1',
          isUnlimited: true,
          keepSellingAfterExpiration: false,
          reservedQuantity: 0,
          salesChannel: ['1'],
          skuId: '1',
          supplyLotId: null,
          timeToRefill: '01:50:00',
          totalQuantity: 1000000,
          transfer: 'transfer1',
          warehouseId: '1',
        },
        {
          availableQuantity: 1000000,
          dateOfSupplyUtc: '2020-04-05T00:00:00+00:00',
          deliveryChannels: ['delivery'],
          dockId: '1',
          isUnlimited: true,
          keepSellingAfterExpiration: false,
          reservedQuantity: 117,
          salesChannel: ['1'],
          skuId: '1',
          supplyLotId: null,
          timeToRefill: '01:50:00',
          totalQuantity: 1000117,
          transfer: 'transfer2',
          warehouseId: '1_1',
        },
      ],
    },
  ),
  InventoryperdockandwarehouseParams: t.Object({
    itemId: t.String(),
    dockId: t.String(),
    warehouseId: t.String(),
  }),
  InventoryperdockandwarehouseHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  InventoryperdockandwarehouseResponse200: t.Array(
    t.Object({
      availableQuantity: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Amount of items available for sale. Difference between total quantity and reserved quantity.',
        }),
      ),
      dateOfSupplyUtc: t.Optional(t.String({ description: 'Date of supply lot in UTC.' })),
      deliveryChannel: t.Optional(
        t.Array(t.String(), { description: 'List of delivery channels available.' }),
      ),
      dockId: t.Optional(t.String({ description: 'Dock ID.' })),
      isUnlimited: t.Optional(
        t.Boolean({
          description:
            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
        }),
      ),
      keepSellingAfterExpiration: t.Optional(
        t.Boolean({
          description:
            'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
        }),
      ),
      reservedQuantity: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Reserved quantity of the SKU.' }),
      ),
      salesChannel: t.Optional(
        t.Array(t.String(), { description: 'List of sales channels associated.' }),
      ),
      skuId: t.Optional(t.String({ description: 'SKU ID.' })),
      timeToRefill: t.Optional(t.String({ description: 'Time to refill (deprecated).' })),
      totalQuantity: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Total quantity of SKU.' }),
      ),
      transfer: t.Optional(t.String({ description: 'Transfer.' })),
      warehouseId: t.Optional(t.String({ description: 'Warehouse ID.' })),
    }),
    {
      example: [
        {
          availableQuantity: 1000000,
          dateOfSupplyUtc: '2020-04-05T00:00:00+00:00',
          deliveryChannels: ['delivery'],
          dockId: '1',
          isUnlimited: true,
          keepSellingAfterExpiration: false,
          reservedQuantity: 0,
          salesChannel: ['1'],
          skuId: '1',
          supplyLotId: null,
          timeToRefill: '12:50:00',
          totalQuantity: 1000000,
          transfer: 'Tranfer1',
          warehouseId: '1',
        },
      ],
    },
  ),
  InventoryperwarehouseParams: t.Object({ itemId: t.String(), warehouseId: t.String() }),
  InventoryperwarehouseHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  InventoryperwarehouseResponse200: t.Array(
    t.Object({
      availableQuantity: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Amount of items available for sale. Difference between total quantity and reserved quantity.',
        }),
      ),
      dateOfSupplyUtc: t.Optional(t.String({ description: 'Date of supply lot in UTC.' })),
      deliveryChannel: t.Optional(
        t.Array(t.String(), { description: 'List of delivery channels available.' }),
      ),
      dockId: t.Optional(t.String({ description: 'Dock ID.' })),
      isUnlimited: t.Optional(
        t.Boolean({
          description:
            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
        }),
      ),
      keepSellingAfterExpiration: t.Optional(
        t.Boolean({
          description:
            'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
        }),
      ),
      reservedQuantity: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Reserved quantity of the SKU.' }),
      ),
      salesChannel: t.Optional(
        t.Array(t.String(), { description: 'List of sales channels associated.' }),
      ),
      skuId: t.Optional(t.String({ description: 'SKU ID.' })),
      timeToRefill: t.Optional(t.String({ description: 'Time to refill (deprecated).' })),
      totalQuantity: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Total quantity of SKU.' }),
      ),
      transfer: t.Optional(t.String({ description: 'Transfer.' })),
      warehouseId: t.Optional(t.String({ description: 'Warehouse ID.' })),
    }),
    {
      example: [
        {
          availableQuantity: 1000000,
          dateOfSupplyUtc: '12020-04-05T00:00:00+00:00',
          deliveryChannels: ['delivery'],
          dockId: '1',
          isUnlimited: true,
          keepSellingAfterExpiration: false,
          reservedQuantity: 0,
          salesChannel: ['1'],
          skuId: '1',
          supplyLotId: '05-05-22',
          timeToRefill: '1',
          totalQuantity: 1000000,
          transfer: 'Transfer 1',
          warehouseId: '1',
        },
      ],
    },
  ),
  GetSupplyLotsParams: t.Object({ itemId: t.String(), warehouseId: t.String() }),
  GetSupplyLotsHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json; charset=utf-8' }),
  }),
  SaveSupplyLotParams: t.Object({
    itemId: t.String(),
    warehouseId: t.String(),
    supplyLotId: t.String(),
  }),
  SaveSupplyLotHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
  }),
  TransferSupplyLotParams: t.Object({
    itemId: t.String(),
    warehouseId: t.String(),
    supplyLotId: t.String(),
  }),
  TransferSupplyLotHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
  }),
  CreateReservationHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
  }),
  ReservationByIdParams: t.Object({ reservationId: t.String() }),
  ReservationByIdHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  AcknowledgmentReservationParams: t.Object({ reservationId: t.String() }),
  AcknowledgmentReservationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  CancelReservationParams: t.Object({ reservationId: t.String() }),
  CancelReservationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ConfirmReservationParams: t.Object({ reservationId: t.String() }),
  ConfirmReservationHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  ReservationbyWarehouseandSkuParams: t.Object({ reservationId: t.String(), skuId: t.String() }),
  ReservationbyWarehouseandSkuHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  InventoryBySkuParams: t.Object({ skuId: t.String() }),
  InventoryBySkuHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
  UpdateInventoryBySkuandWarehouseParams: t.Object({ skuId: t.String(), warehouseId: t.String() }),
  UpdateInventoryBySkuandWarehouseHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
  }),
  getApiLogisticsPvtShippingPoliciesQuery: t.Object({
    page: t.String({ example: 'page' }),
    perPage: t.String({ example: 'perPage' }),
  }),
  getApiLogisticsPvtShippingPoliciesHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  postApiLogisticsPvtShippingPoliciesHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  postApiLogisticsPvtShippingPoliciesBody: t.Object(
    {
      businessHourSettings: t.Object(
        {
          carrierBusinessHours: t.Array(
            t.Object(
              {
                closingTime: t.String({
                  example: '23:59:59',
                  title: 'closingTime',
                  description: 'Closing time.',
                }),
                dayOfWeek: t.Integer({
                  maximum: 9007199254740991,
                  example: 1,
                  title: 'dayOfWeek',
                  description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                }),
                openingTime: t.String({
                  example: '00:00:00',
                  title: 'openingTime',
                  description: 'Opening time.',
                }),
              },
              { description: 'Object containing business hour configuration.' },
            ),
            {
              title: 'carrierBusinessHours',
              description: 'Array containing objects with business hour configurations.',
            },
          ),
          isOpenOutsideBusinessHours: t.Boolean({
            example: true,
            title: 'isOpenOutsideBusinessHours',
            description:
              'Select whether the shipping policy allows deliveries outside business hours.',
          }),
        },
        {
          example: {
            carrierBusinessHours: [
              { closingTime: '18:59:59', dayOfWeek: 0, openingTime: '09:00:00' },
            ],
            isOpenOutsideBusinessHours: true,
          },
          title: 'businessHourSettings',
          description: 'Business hour configuration.',
        },
      ),
      carrierSchedule: t.Optional(
        t.Array(
          t.Object({
            dayOfWeek: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 0,
                description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
              }),
            ),
            timeLimit: t.Optional(t.String({ example: 'time_limit', description: 'Time limit.' })),
          }),
          {
            title: 'carrierSchedule',
            description: 'Schedule sent by the carrier, to configure Shipping policy',
          },
        ),
      ),
      cubicWeightSettings: t.Object(
        {
          minimunAcceptableVolumetricWeight: t.Number({
            example: 0,
            title: 'minimunAcceptableVolumetricWeight',
            description: '',
          }),
          volumetricFactor: t.Number({
            example: 0,
            title: 'volumetricFactor',
            description: 'Factor that will be used on the cubic weight calculation.',
          }),
        },
        {
          example: { minimunAcceptableVolumetricWeight: 5, volumetricFactor: 3 },
          title: 'cubicWeightSettings',
          description: "Measure that accounts package's volume, and not only weight.",
        },
      ),
      deliveryScheduleSettings: t.Object(
        {
          dayOfWeekForDelivery: t.Array(
            t.Object({
              dayOfWeek: t.Integer({
                maximum: 9007199254740991,
                example: 2,
                description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
              }),
              deliveryRanges: t.Array(
                t.Object({
                  deliveryCapacity: t.Optional(
                    t.Array(
                      t.Object(
                        {
                          capacityType: t.String({
                            example: 'ORDERS_QUANTITY',
                            description:
                              'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                          }),
                          maxValue: t.Number({
                            example: 0,
                            description:
                              'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                          }),
                        },
                        { example: { capacityType: 'ORDERS_QUANTITY', maxValue: 55 } },
                      ),
                      {
                        description:
                          'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                      },
                    ),
                  ),
                  endTime: t.String({
                    example: '12:30:00',
                    description: 'End time for day of the week.',
                  }),
                  listPrice: t.Number({
                    example: 0,
                    description: 'List price for day of the week.',
                  }),
                  startTime: t.String({
                    example: '11:00:00',
                    title: 'startTime',
                    description: 'Start time for day of the week.',
                  }),
                }),
                { description: 'Reservation windows for scheduled delivery.' },
              ),
            }),
            {
              example: [
                {
                  dayOfWeek: 2,
                  deliveryRanges: [
                    { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
                    { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
                  ],
                  maxRangeDelivery: 5,
                },
              ],
              title: 'dayOfWeekForDelivery',
              description:
                'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
            },
          ),
          maxRangeDelivery: t.Number({
            example: 0,
            title: 'maxRangeDelivery',
            description:
              "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
          }),
          useDeliverySchedule: t.Boolean({
            example: true,
            title: 'useDeliverySchedule',
            description: 'Select the Scheduled Delivery configuration.',
          }),
        },
        {
          example: {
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
          title: 'deliveryScheduleSettings',
          description: 'Settings for the Scheduled Delivery feature.',
        },
      ),
      id: t.String({
        example: '123',
        title: 'id schema',
        description: 'ID of the shipping policy.',
      }),
      isActive: t.Boolean({
        example: false,
        description: 'Indicates whether shipping policy is active or not.',
      }),
      maxDimension: t.Object(
        {
          largestMeasure: t.Number({
            example: 0,
            title: 'largestMeasure',
            description: 'Largest measure of the package.',
          }),
          maxMeasureSum: t.Number({
            example: 0,
            title: 'maxMeasureSum',
            description: 'Sum of all maximum measures of the package.',
          }),
        },
        {
          example: { largestMeasure: 15, maxMeasureSum: 25 },
          title: 'maxDimension',
          description:
            'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
        },
      ),
      maximumValueAceptable: t.Number({
        example: 0,
        title: 'maximumValueAceptable',
        description: 'Maximum value accepted by the carrier, to realize the shipping.',
      }),
      minimumValueAceptable: t.Number({
        example: 0,
        title: 'minimumValueAceptable',
        description: 'Minimum value accepted by the carrier, to realize the shipping.',
      }),
      modalSettings: t.Object(
        {
          modals: t.Array(t.Unknown(), {
            example: ['Modal1'],
            title: 'modals',
            description: 'Type of special freight.',
          }),
          useOnlyItemsWithDefinedModal: t.Boolean({
            example: false,
            title: 'useOnlyItemsWithDefinedModal',
            description:
              "When set as `true`, the modal's configurations will apply only for items with a defined modal.",
          }),
        },
        {
          example: { modals: ['Modal1'], useOnlyItemsWithDefinedModal: false },
          title: 'modalSettings',
          description:
            'Configurations for the [modal](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125), which is the attachement of a specific product to a carrier specialized in delivering that type of product.',
        },
      ),
      name: t.String({
        example: 'Normal',
        title: 'name',
        description: 'Name of the shipping policy.',
      }),
      numberOfItemsPerShipment: t.Integer({
        maximum: 9007199254740991,
        example: 5,
        title: 'numberOfItemsPerShipment',
        description:
          "Capacity of your store's logistics of shipment, determines number of items permitted per shipment.",
      }),
      pickupPointsSettings: t.Object(
        {
          pickupPointIds: t.Array(t.Unknown(), {
            example: ['Id1', 'Id2'],
            title: 'pickupPointIds',
            description: 'Insert the IDs for pickup points previously configured in your store.',
          }),
          pickupPointTags: t.Array(t.Unknown(), {
            example: ['Tag1', 'Tag2'],
            title: 'pickupPointTags',
            description: 'Insert the tags for pickup points previously configured in your store.',
          }),
          sellers: t.Array(t.Unknown(), {
            example: ['Seller1'],
            title: 'sellers',
            description:
              'Sellers that will be associated with the [pickup points](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) of the shipping policy being created.',
          }),
        },
        {
          example: { pickupPointIds: ['null'], pickupPointTags: ['null'], sellers: ['cosmetics2'] },
          title: 'pickupPointsSettings',
          description: 'Configuration for Pickup Points.',
        },
      ),
      shippingMethod: t.String({
        example: 'Normal',
        title: 'shippingMethod',
        description:
          'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation',
      }),
      weekendAndHolidays: t.Object(
        {
          holiday: t.Boolean({
            example: false,
            title: 'holiday',
            description: 'Does the shipping policy allow deliveries onholidays?',
          }),
          saturday: t.Boolean({
            example: false,
            title: 'saturday',
            description: 'Does the shipping policy allow deliveries on saturdays?',
          }),
          sunday: t.Boolean({
            example: false,
            title: 'sunday',
            description: 'Does the shipping policy allow deliveries on sundays?',
          }),
        },
        {
          example: { holiday: false, saturday: false, sunday: false },
          title: 'weekendAndHolidays',
          description: 'If the shipping policy includes deliveries on weekends and holidays.',
        },
      ),
    },
    { title: 'Request body' },
  ),
  getApiLogisticsPvtShippingPoliciesByIdParams: t.Object({ id: t.String({ example: 'id' }) }),
  getApiLogisticsPvtShippingPoliciesByIdHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  putApiLogisticsPvtShippingPoliciesByIdParams: t.Object({
    id: t.String({ example: 'shippingpolicyid1' }),
  }),
  putApiLogisticsPvtShippingPoliciesByIdHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  putApiLogisticsPvtShippingPoliciesByIdBody: t.Object(
    {
      deliveryOnWeekends: t.Boolean({
        example: false,
        title: 'deliveryOnWeekends',
        description: 'If the shipping policy (carrier) delivers on weekends',
      }),
      deliveryScheduleSettings: t.Optional(
        t.Object(
          {
            dayOfWeekForDelivery: t.Array(
              t.Object({
                dayOfWeek: t.Integer({
                  maximum: 9007199254740991,
                  example: 2,
                  description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                }),
                deliveryRanges: t.Array(
                  t.Object({
                    deliveryCapacity: t.Optional(
                      t.Array(
                        t.Object(
                          {
                            capacityType: t.String({
                              example: 'ORDERS_QUANTITY',
                              description:
                                'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                            }),
                            maxValue: t.Number({
                              example: 0,
                              description:
                                'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                            }),
                          },
                          { example: { capacityType: 'ORDERS_QUANTITY', maxValue: 55 } },
                        ),
                        {
                          description:
                            'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                        },
                      ),
                    ),
                    endTime: t.String({
                      example: '12:30:00',
                      description: 'End time for day of the week.',
                    }),
                    listPrice: t.Number({
                      example: 0,
                      description: 'List price for day of the week.',
                    }),
                    startTime: t.String({
                      example: '11:00:00',
                      title: 'startTime',
                      description: 'Start time for day of the week.',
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
            maxRangeDelivery: t.Number({
              example: 0,
              description:
                "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
            }),
            useDeliverySchedule: t.Boolean({
              example: true,
              description: 'Select the Scheduled Delivery configuration.',
            }),
          },
          { description: 'Settings for the Scheduled Delivery feature.' },
        ),
      ),
      isActive: t.Boolean({
        example: true,
        title: 'isActive',
        description: 'If the shipping policy is active or not.',
      }),
      maxDimension: t.Object(
        {
          largestMeasure: t.Number({
            example: 0,
            title: 'largestMeasure',
            description: 'Largest measure of the package.',
          }),
          maxMeasureSum: t.Number({
            example: 0,
            title: 'maxMeasureSum',
            description: 'Sum of all maximum measures of the package.',
          }),
        },
        {
          example: { largestMeasure: 10, maxMeasureSum: 30 },
          title: 'maxDimension',
          description:
            'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
        },
      ),
      name: t.String({
        example: 'Correios PAC',
        title: 'name',
        description: 'Name of the shipping policy',
      }),
      shippingMethod: t.String({
        example: 'Normal',
        title: 'shippingMethod',
        description:
          'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation.',
      }),
    },
    { title: 'Request body' },
  ),
  deleteApiLogisticsPvtShippingPoliciesByIdParams: t.Object({ id: t.String({ example: 'id' }) }),
  deleteApiLogisticsPvtShippingPoliciesByIdHeaders: t.Object({
    accept: t.String({ default: 'application/json' }),
    'content-type': t.String({ default: 'application/json' }),
  }),
  CalculateSLAHeaders: t.Object({
    'content-type': t.String({ default: 'application/json; charset=utf-8' }),
    accept: t.String({ default: 'application/json' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
