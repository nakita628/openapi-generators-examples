import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFrames: t.procedure
    .input(
      type({
        capacityType: 'string',
        shippingPolicyId: 'string',
        rangeStart: 'string',
        rangeEnd: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFramesWindowDayFWindowStartTimeTWindowEndTime:
    t.procedure
      .input(
        type({
          capacityType: 'string',
          shippingPolicyId: 'string',
          windowDay: 'string',
          windowStartTime: 'string',
          windowEndTime: 'string',
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblocked: t.procedure
    .input(type({ carrierId: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblocked: t.procedure
    .input(type({ carrierId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblocked: t.procedure
    .input(type({ carrierId: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationDocks: t.procedure
    .output(
      type(
        type({
          dockTimeFake: 'string',
          freightTableIds: type('string[]').describe(''),
          id: 'string',
          name: 'string',
          pickupStoreInfo: type({
            additionalInfo: 'string | null',
            address: 'string | null',
            dockId: 'string | null',
            friendlyName: 'string | null',
            isPickupStore: 'boolean',
            storeId: 'string | null',
          }),
          priority: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          salesChannel: 'string | null',
          salesChannels: type('string[]').describe(''),
          timeFakeOverhead: 'string',
          wmsEndPoint: 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationDocks: t.procedure
    .input(
      type({
        address: type({
          city: 'string',
          complement: 'string',
          coordinates: 'number[][]',
          country: type({ acronym: 'string', name: 'string' }),
          neighborhood: 'string',
          number: 'string',
          postalCode: 'string',
          state: 'string',
          street: 'string',
        }),
        dockTimeFake: 'string',
        freightTableIds: type('string[]').describe(''),
        id: 'string',
        name: 'string',
        priority: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        salesChannel: 'string | null',
        salesChannels: type('string[]').describe(''),
        timeFakeOverhead: 'string',
        wmsEndPoint: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationDocksDockId: t.procedure
    .input(type({ dockId: 'string' }))
    .output(
      type({
        dockTimeFake: 'string',
        freightTableIds: type('string[]').describe(''),
        id: 'string',
        name: 'string',
        pickupStoreInfo: type({
          additionalInfo: 'string | null',
          address: 'string | null',
          dockId: 'string | null',
          friendlyName: 'string | null',
          isPickupStore: 'boolean',
          storeId: 'string | null',
        }),
        priority: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        salesChannel: 'string | null',
        salesChannels: type('string[]').describe(''),
        timeFakeOverhead: 'string',
        wmsEndPoint: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationDocksDockId: t.procedure
    .input(type({ dockId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationDocksDockIdActivation: t.procedure
    .input(type({ dockId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationDocksDockIdDeactivation: t.procedure
    .input(type({ dockId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdate: t.procedure
    .input(
      type({
        carrierId: 'string',
        body: type(
          type({
            absoluteMoneyCost: type('string').describe(
              'Fixed shipping cost to be charged in a decimal number.',
            ),
            country: type('string').describe(
              'Three letter ISO code for the country where the delivery will take place.',
            ),
            maxVolume: type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('Maximum volume that can be transported by the carrier in cm³.'),
            operationType: type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              'Indicates desired action for the object. Possible values are `1` (Insert), `2` (Update) or `3`(Delete).',
            ),
            polygon: type('string').describe(
              'Polygon ID, according to the [geolocation](https://help.vtex.com/en/tutorial/registering-geolocation/) feature.',
            ),
            pricePercent: type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              '[Price-based additional shipping charge](https://help.vtex.com/en/tutorial/additional-shipping-costs--2vqGwMn0LabkOHY6zSHYNV), calculated based on the total price of the order, in decimal number. You must fill in this field with a percentage value. For example, for an additional charge of 10%, fill in the table with 10.',
            ),
            pricePercentByWeight: type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe(
              '[Weight-based additional shipping charge](https://help.vtex.com/en/tutorial/additional-shipping-costs--2vqGwMn0LabkOHY6zSHYNV), calculated based on the total weight of the order.',
            ),
            timeCost: type('string').describe(
              'Delivery time frame informed by the carrier, in the format DD.HH:MM:SS.',
            ),
            weightEnd: type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('Maximum weight allowed.'),
            weightStart: type(
              'number.integer >= -2147483648 & number.integer <= 2147483647',
            ).describe('Minimum weight allowed'),
            zipCodeEnd: type('string').describe('End of postal code interval.'),
            zipCodeStart: type('string').describe('Start of postal code interval.'),
          }),
        )
          .array()
          .describe(
            'Array of objects, each containing information on a specific freight interval.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationFreightsCarrierIdCepValues: t.procedure
    .input(type({ carrierId: 'string', cep: 'string' }))
    .output(
      type(
        type({
          absoluteMoneyCost: 'number',
          country: 'string',
          maxVolume: 'number',
          minimumValueInsurance: 'number',
          operationType: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          polygon: 'string',
          pricePercent: 'number',
          pricePercentByWeight: 'number',
          restrictedFreights: type('string[]').describe(''),
          timeCost: 'string',
          weightEnd: 'number',
          weightStart: 'number',
          zipCodeEnd: 'string',
          zipCodeStart: 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationGeoshape: t.procedure
    .input(type({ page: 'string', perPage: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtConfigurationGeoshape: t.procedure
    .input(type({ geoShape: type({ coordinates: 'number[][]' }), name: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationGeoshapePolygonName: t.procedure
    .input(type({ polygonName: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationGeoshapePolygonName: t.procedure
    .input(type({ polygonName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationHolidays: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLogisticsPvtConfigurationHolidaysHolidayId: t.procedure
    .input(type({ holidayId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtConfigurationHolidaysHolidayId: t.procedure
    .input(type({ holidayId: 'string', name: 'string', startDate: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationHolidaysHolidayId: t.procedure
    .input(type({ holidayId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationPickuppoints: t.procedure
    .output(
      type(
        type({
          'accountGroupId?': type('string').describe('Account group ID.'),
          'accountOwnerId?': type('string').describe('Account owner ID.'),
          'accountOwnerName?': type('string').describe('Account owner name.'),
          'address?': type({
            'city?': type('string').describe('City.'),
            'complement?': type('string').describe('Address complement.'),
            'country?': type({
              'acronym?': type('string').describe('Three letter ISO code.'),
              'name?': type('string').describe('Country name.'),
            }),
            'location?': type({
              'latitude?': type('number').describe('Latitude.'),
              'longitude?': type('number').describe('Longitude.'),
            }).describe('Geolocation properties.'),
            'neighborhood?': type('string').describe('Neighborhood.'),
            'number?': type('string').describe('Pickup point address number.'),
            'postalCode?': type('string').describe('Postal code.'),
            'state?': type('string').describe('State.'),
            'street?': type('string').describe('Street name.'),
          }),
          'businessHours?': type(
            type({
              'closingTime?': type('string').describe('Closing time in `hh:mm:ss`.'),
              'dayOfWeek?': type('number.integer').describe(
                'Day of the week, from `0` (sunday) to `6` (saturday).',
              ),
              'openingTime?': type('string').describe('Opening time in `hh:mm:ss`.'),
            }),
          )
            .array()
            .describe('Business hours information for each day of the week.'),
          'description?': type('string').describe('Pickup point description.'),
          'distance?': type('number').describe('Distance.'),
          'formatted_address?': type('string').describe('Formated address.'),
          'id?': type('string').describe('Pickup point ID.'),
          'instructions?': type('string').describe('Instructions.'),
          'isActive?': type('boolean').describe('Indicates whether pickup point is active.'),
          'isThirdPartyPickup?': type('boolean').describe(
            'Indicates whether pickup point is third party.',
          ),
          'name?': type('string').describe('Pickup point name.'),
          'originalId?': type('string').describe('Original ID.'),
          'parentAccountName?': type('string').describe('Parent account name.'),
          'pickupHolidays?': type(type('string').describe('Holliday date.'))
            .array()
            .describe('Holidays which apply for pickup point.'),
          'seller?': type('string').describe('Seller corresponding to pickup point.'),
          'tagsLabel?': type(type('string').describe('Tag')).array().describe('List of tags.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationPickuppointsSearch: t.procedure
    .input(type({ page: 'string', pageSize: 'string', keyword: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationPickuppointsPickupPointId: t.procedure
    .input(type({ pickupPointId: 'string' }))
    .output(
      type({
        address: type({
          city: 'string',
          complement: 'string',
          country: type({ acronym: 'string', name: 'string' }),
          location: type({ latitude: 'number', longitude: 'number' }),
          neighborhood: 'string',
          number: 'string',
          postalCode: 'string',
          state: 'string',
          street: 'string',
        }),
        businessHours: type(
          type({
            closingTime: 'string',
            dayOfWeek: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            openingTime: 'string',
          }),
        )
          .array()
          .describe(''),
        description: 'string',
        formatted_address: 'string',
        id: 'string',
        instructions: 'string',
        isActive: 'boolean',
        name: 'string',
        warehouseId: 'string | null',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtConfigurationPickuppointsPickupPointId: t.procedure
    .input(
      type({
        pickupPointId: 'string',
        address: type({
          city: type('string').describe('Address city.'),
          complement: type('string').describe('Address complement.'),
          country: type({
            acronym: type('string').describe('Three letter ISO code of the address country.'),
            name: type('string').describe('Address country name.'),
          }),
          location: type({
            latitude: type('number').describe('latitude'),
            longitude: type('number').describe('longitude'),
          }),
          neighborhood: type('string').describe('Address neighborhood.'),
          number: type('string').describe('Address street number.'),
          postalCode: type('string').describe('Postal code.'),
          reference: type('string').describe(
            'Complement that might help locate the shipping address more precisely in case of delivery.',
          ),
          state: type('string').describe('Address state.'),
          street: type('string').describe('Address street name.'),
        }),
        businessHours: type(
          type({
            closingTime: 'string',
            dayOfWeek: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            openingTime: 'string',
          }),
        )
          .array()
          .describe(''),
        description: type('string').describe('Pickup point description.'),
        formatted_address: type('string').describe('Formated address.'),
        id: type('string').describe('Pickup Point ID. Cannot contain spaces.'),
        instructions: type('string').describe('Pickup point instructions.'),
        isActive: 'boolean',
        'isThirdPartyPickup?': 'boolean',
        name: type('string').describe('Pickup point name.'),
        tagsLabel: type('string[]').describe(''),
      }),
    )
    .output(
      type({
        address: type({
          city: 'string',
          complement: 'string',
          country: type({ acronym: 'string', name: 'string' }),
          location: type({ latitude: 'number', longitude: 'number' }),
          neighborhood: 'string',
          number: 'string',
          postalCode: 'string',
          reference: 'string | null',
          state: 'string',
          street: 'string',
        }),
        businessHours: type(
          type({
            closingTime: 'string',
            dayOfWeek: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            openingTime: 'string',
          }),
        )
          .array()
          .describe(''),
        description: 'string',
        formatted_address: 'string',
        id: 'string',
        instructions: 'string',
        isActive: 'boolean',
        name: 'string',
        pickupHolidays: type('string[]').describe(''),
        tagsLabel: type('string[]').describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationPickuppointsPickupPointId: t.procedure
    .input(type({ pickupPointId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationWarehouses: t.procedure
    .output(
      type(
        type({
          id: type('string').describe('Code that identifies a warehouse.'),
          isActive: type('boolean').describe(
            'Shows if the warehouse is active (`true`) or inactive (`false`).',
          ),
          name: type('string').describe('Name of the warehouse.'),
          pickupPointIds: type('unknown[]').describe(
            "This field returns a list of the [pickup points' IDs](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) associated with the given warehouse.",
          ),
          priority: type('number.integer').describe(
            'If the warehouse was configured as a priority. When no priority was set, the value returns`0`.',
          ),
          warehouseDocks: type(
            type({
              cost: type('number').describe(
                'Extra charges added to the shipping rate when **Additional shipping costs** are configured.',
              ),
              dockId: type('string').describe('Code that identifies a dock.'),
              time: type('string').describe(
                "This field returns the dock's processing time in days and hours. If none is configured, the request returns `00:00:00`.",
              ),
            }).describe('Information related to the docks available for the given warehouse.'),
          )
            .array()
            .describe('Information related to the docks available for the warehouses.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationWarehouses: t.procedure
    .input(
      type({
        id: 'string',
        name: 'string',
        warehouseDocks: type(
          type({
            cost: 'string',
            costToDisplay: 'string',
            dockId: 'string',
            name: 'string',
            time: 'string',
            translateDays: 'string',
          }),
        )
          .array()
          .describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationWarehousesWarehouseId: t.procedure
    .input(type({ warehouseId: 'string' }))
    .output(
      type({
        'id?': 'string',
        'isActive?': type('boolean').describe(
          'Shows if the warehouse is active (`true`) or inactive (`false`).',
        ),
        'name?': 'string',
        'pickupPointIds?': type('unknown[]').describe(
          "This field returns a list of the [pickup points' IDs](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) associated with the given warehouse.",
        ),
        'priority?': type('number.integer').describe(
          'If the warehouse was configured as a priority. When no priority was set, the value returns`0`.',
        ),
        'warehouseDocks?': type(type({ cost: 'number', dockId: 'string', time: 'string' }))
          .array()
          .describe(''),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationWarehousesWarehouseId: t.procedure
    .input(type({ warehouseId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationWarehousesWarehouseIdActivation: t.procedure
    .input(type({ warehouseId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivation: t.procedure
    .input(type({ warehouseId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatched: t.procedure
    .input(type({ itemId: 'string', warehouseId: 'string' }))
    .output(
      type(
        type({
          'availableQuantity?': type('number.integer').describe('Available quantity.'),
          'dispatchedReservationsQuantity?': type('number.integer').describe(
            'Dispatched reservations quantity.',
          ),
          'isUnlimitedQuantity?': type('boolean').describe(
            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
          ),
          'quantity?': type('number.integer').describe('SKU quantity.'),
          'skuId?': type('string').describe('SKU ID.'),
          'totalReservedQuantity?': type('number.integer').describe(
            'Total reserved quantity of the SKU.',
          ),
          'warehouseId?': type('string').describe('Warehouse ID.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdDocksDockId: t.procedure
    .input(type({ skuId: 'string', dockId: 'string' }))
    .output(
      type(
        type({
          'availableQuantity?': type('number.integer').describe(
            'Amount of items available for sale. Difference between total quantity and reserved quantity.',
          ),
          'dateOfSupplyUtc?': type('string').describe('Date of supply lot in UTC.'),
          'deliveryChannel?': type('string[]').describe('List of delivery channels available.'),
          'dockId?': type('string').describe('Dock ID.'),
          'isUnlimited?': type('boolean').describe(
            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
          ),
          'keepSellingAfterExpiration?': type('boolean').describe(
            'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
          ),
          'reservedQuantity?': type('number.integer').describe('Reserved quantity of the SKU.'),
          'salesChannel?': type('string[]').describe('List of sales channels associated.'),
          'skuId?': type('string').describe('SKU ID.'),
          'timeToRefill?': type('string').describe('Time to refill (deprecated).'),
          'totalQuantity?': type('number.integer').describe('Total quantity of SKU.'),
          'transfer?': type('string').describe('Transfer.'),
          'warehouseId?': type('string').describe('Warehouse ID.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseId: t.procedure
    .input(type({ skuId: 'string', dockId: 'string', warehouseId: 'string' }))
    .output(
      type(
        type({
          'availableQuantity?': type('number.integer').describe(
            'Amount of items available for sale. Difference between total quantity and reserved quantity.',
          ),
          'dateOfSupplyUtc?': type('string').describe('Date of supply lot in UTC.'),
          'deliveryChannel?': type('string[]').describe('List of delivery channels available.'),
          'dockId?': type('string').describe('Dock ID.'),
          'isUnlimited?': type('boolean').describe(
            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
          ),
          'keepSellingAfterExpiration?': type('boolean').describe(
            'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
          ),
          'reservedQuantity?': type('number.integer').describe('Reserved quantity of the SKU.'),
          'salesChannel?': type('string[]').describe('List of sales channels associated.'),
          'skuId?': type('string').describe('SKU ID.'),
          'timeToRefill?': type('string').describe('Time to refill (deprecated).'),
          'totalQuantity?': type('number.integer').describe('Total quantity of SKU.'),
          'transfer?': type('string').describe('Transfer.'),
          'warehouseId?': type('string').describe('Warehouse ID.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseId: t.procedure
    .input(type({ skuId: 'string', warehouseId: 'string' }))
    .output(
      type(
        type({
          'availableQuantity?': type('number.integer').describe(
            'Amount of items available for sale. Difference between total quantity and reserved quantity.',
          ),
          'dateOfSupplyUtc?': type('string').describe('Date of supply lot in UTC.'),
          'deliveryChannel?': type('string[]').describe('List of delivery channels available.'),
          'dockId?': type('string').describe('Dock ID.'),
          'isUnlimited?': type('boolean').describe(
            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
          ),
          'keepSellingAfterExpiration?': type('boolean').describe(
            'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
          ),
          'reservedQuantity?': type('number.integer').describe('Reserved quantity of the SKU.'),
          'salesChannel?': type('string[]').describe('List of sales channels associated.'),
          'skuId?': type('string').describe('SKU ID.'),
          'timeToRefill?': type('string').describe('Time to refill (deprecated).'),
          'totalQuantity?': type('number.integer').describe('Total quantity of SKU.'),
          'transfer?': type('string').describe('Transfer.'),
          'warehouseId?': type('string').describe('Warehouse ID.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLots: t.procedure
    .input(type({ skuId: 'string', warehouseId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotId: t.procedure
    .input(
      type({
        skuId: 'string',
        warehouseId: 'string',
        supplyLotId: 'string',
        dateOfSupplyUtc: 'string',
        keepSellingAfterExpiration: 'boolean',
        quantity: 'number',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransfer:
    t.procedure
      .input(type({ skuId: 'string', warehouseId: 'string', supplyLotId: 'string' }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiLogisticsPvtInventoryReservations: t.procedure
    .input(
      type({
        autorizationExpirationTTL: 'string',
        deliveryItemOptions: type(
          type({
            aditionalTimeBlockedDays: 'string',
            deliveryWindows: type('string[]').describe(''),
            dockId: 'string',
            dockTime: 'string',
            item: type({
              additionalHandlingTime: 'string',
              dimension: type({
                height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
              }),
              groupItemId: 'string | null',
              id: 'string',
              kitItem: type('string[]').describe(''),
              price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
              quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            }),
            listPrice: 'number',
            location: type({
              country: 'string',
              inStore: type({ IsCheckedIn: 'boolean', StoreId: 'string | null' }),
              zipCode: 'string',
            }),
            promotionalPrice: 'number',
            slaType: 'string',
            slaTypeName: 'string',
            timeToDockPlusDockTime: 'string',
            totalTime: 'string',
            transitTime: 'string',
            wareHouseId: 'string | null',
          }),
        )
          .array()
          .describe(''),
        lockId: 'string | null',
        salesChannel: 'string',
      }),
    )
    .output(
      type({
        AuthorizedDateUtc: 'string',
        CanceledDateUtc: 'string',
        ConfirmedDateUtc: 'string',
        Errors: type('string[]').describe(''),
        IsSucess: 'boolean',
        LastUpdateDateUtc: 'string',
        LockId: 'string',
        MaximumConfirmationDateUtc: 'string',
        PickupPointItemOptions: 'string | null',
        ReservationDateUtc: 'string',
        SalesChannel: 'string',
        SlaRequest: type(
          type({
            deliveryWindows: 'string | null',
            dockId: 'string',
            dockTime: 'string',
            freightTableId: 'string',
            freightTableName: 'string',
            item: type({
              additionalHandlingTime: 'string',
              dimension: type({
                height: 'number',
                length: 'number',
                maxSumDimension: 'number',
                weight: 'number',
                width: 'number',
              }),
              groupItemId: 'string | null',
              id: 'string',
              kitItem: type('string[]').describe(''),
              modal: 'string | null',
              price: 'number',
              quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
              unlimitedQuantity: 'boolean',
            }),
            listPrice: 'number',
            location: type({
              country: 'string',
              deliveryPointId: 'string | null',
              inStore: type({ IsCheckedIn: 'boolean', StoreId: 'string' }),
              point: 'string | null',
              zipCode: 'string',
            }),
            pickupStoreInfo: 'string | null',
            promotionalPrice: 'number',
            slaType: 'string',
            slaTypeName: 'string',
            timeToDockPlusDockTime: 'string',
            totalTime: 'string',
            transitTime: 'string',
            wareHouseId: 'string',
            wmsEndPoint: 'string',
          }),
        )
          .array()
          .describe(''),
        Status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryReservationsReservationId: t.procedure
    .input(type({ reservationId: 'string' }))
    .output(
      type({
        'AuthorizedDateUtc?': type('string').describe('Authorized date in UTC.'),
        'CanceledDateUtc?': type('string').describe('Canceled date in UTC.'),
        'ConfirmedDateUtc?': type('string').describe('Confirmed date in UTC.'),
        'Errors?': type('string[]').describe('Information on errors, if there are any.'),
        'IsSucess?': 'boolean',
        'LastUpdateDateUtc?': type('string').describe('Date of the last update in UTC.'),
        'LockId?': type('string').describe('Lock ID.'),
        'MaximumConfirmationDateUtc?': type('string').describe('Maximum confirmation date in UTC.'),
        'PickupPointItemOptions?': type('string').describe('Pickup point item options.'),
        'ReservationDateUtc?': type('string').describe('Reservation date in UTC.'),
        'SalesChannel?': type('string').describe('Sales channel.'),
        'SlaRequest?': type(
          type({
            'deliveryWindows?': 'string | null',
            'dockId?': 'string',
            'dockTime?': 'string',
            'freightTableId?': 'string',
            'freightTableName?': 'string',
            'item?': type({
              additionalHandlingTime: 'string',
              dimension: type({
                height: 'number',
                length: 'number',
                maxSumDimension: 'number',
                weight: 'number',
                width: 'number',
              }),
              groupItemId: 'string | null',
              id: 'string',
              kitItem: type('string[]').describe(''),
              modal: 'string | null',
              price: 'number',
              quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
              unlimitedQuantity: 'boolean',
            }),
            'listPrice?': 'number',
            'location?': type({
              country: 'string',
              deliveryPointId: 'string | null',
              inStore: type({ IsCheckedIn: 'boolean', StoreId: 'string' }),
              point: 'string | null',
              zipCode: 'string',
            }),
            'pickupStoreInfo?': 'string | null',
            'promotionalPrice?': 'number',
            'slaType?': 'string',
            'slaTypeName?': 'string',
            'timeToDockPlusDockTime?': 'string',
            'totalTime?': 'string',
            'transitTime?': 'string',
            'wareHouseId?': 'string',
            'wmsEndPoint?': 'string',
          }),
        )
          .array()
          .describe('Information on SLA request.'),
        'Status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Reservation status, being:\n\r`0`: `NotCommitted`\n\r`1`: `Authorized`\n\r`2`: `Confirmed`\n\r`3`: `Canceled_AbortedCommitted`\n\r`4`: `Canceled_AuthorizationExpired`\n\r`5`: `Canceled_Manually`',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryReservationsReservationIdAcknowledge: t.procedure
    .input(type({ reservationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryReservationsReservationIdCancel: t.procedure
    .input(type({ reservationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryReservationsReservationIdConfirm: t.procedure
    .input(type({ reservationId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryReservationsWarehouseIdSkuId: t.procedure
    .input(type({ warehouseId: 'string', skuId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventorySkusSkuId: t.procedure
    .input(type({ skuId: 'string' }))
    .output(
      type({
        balance: type(
          type({
            hasUnlimitedQuantity: 'boolean',
            reservedQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            totalQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            warehouseId: 'string',
            warehouseName: 'string',
          }),
        )
          .array()
          .describe(''),
        skuId: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseId: t.procedure
    .input(
      type({
        skuId: 'string',
        warehouseId: 'string',
        'dateUtcOnBalanceSystem?': type('string').describe(
          'Defines the corresponding moment to the informed warehouse. It is useful due to the liberation of handling order reservations. \r\n\r\nWhen requested as `null`, this value will be the date/time of the request. Its format is `DateTimeOffset`, as in `yyyy-mm-dd-Thh:mm:ss`. For example: `2022-03-15T00:52:16`.',
        ),
        quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'timeToRefill (deprecated)': 'string',
        unlimitedQuantity: 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtShippingPolicies: t.procedure
    .input(type({ page: 'string', perPage: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtShippingPolicies: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtShippingPoliciesId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiLogisticsPvtShippingPoliciesId: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtShippingPoliciesId: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtShippingCalculate: t.procedure
    .input(
      type(
        type({
          items: type(
            type({
              additionalHandlingTime: 'string',
              dimension: type({
                height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
              }),
              groupItemId: 'string | null',
              id: 'string',
              kitItem: type(
                type({
                  additionalHandlingTime: 'string',
                  dimension: type({
                    height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                    width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  }),
                  groupItemId: 'string | null',
                  id: 'string',
                  kitItem: type('string[]').describe(''),
                  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
                }),
              )
                .array()
                .describe(''),
              price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
              quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            }),
          )
            .array()
            .describe(''),
          location: type({
            country: 'string',
            point: type('number[]').describe(''),
            zipCode: 'string',
          }),
          salesChannel: 'string',
        }),
      )
        .array()
        .describe(''),
    )
    .output(
      type(
        type(
          type({
            aditionalTimeBlockedDays: 'string',
            availabilityQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            carrierSchedule: type('string[]').describe(''),
            coordinates: 'string | null',
            deliveryOnWeekends: 'boolean',
            deliveryWindows: type(
              type({ 'endDateUtc?': 'string', 'listPrice?': 'number', 'startDateUtc?': 'string' }),
            )
              .array()
              .describe(''),
            dockId: 'string',
            dockTime: 'string',
            freightTableId: 'string',
            freightTableName: 'string',
            itemId: 'string',
            listPrice: 'number',
            location: type({
              country: 'string',
              deliveryPointId: 'string | null',
              inStore: type({ IsCheckedIn: 'boolean', StoreId: 'string' }),
              point: 'string | null',
              zipCode: 'string',
            }),
            pickupStoreInfo: 'string | null',
            quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            restrictedFreight: 'string | null',
            salesChannel: 'string',
            slaType: 'string',
            slaTypeName: 'string',
            timeToDockPlusDockTime: 'string',
            totalTime: 'string',
            transitTime: 'string',
            wareHouseId: 'string',
          }),
        ).array(),
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
