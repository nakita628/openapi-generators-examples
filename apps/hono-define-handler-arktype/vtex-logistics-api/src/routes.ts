import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressSchema = type({
  city: 'string',
  complement: 'string',
  coordinates: 'string | null',
  country: type({ acronym: 'string', name: 'string' }),
  neighborhood: 'string',
  number: 'string',
  postalCode: 'string',
  state: 'string',
  street: 'string',
})

export type Address = typeof AddressSchema.infer

export const Address1Schema = type({
  city: 'string',
  complement: 'string',
  coordinates: 'number[][]',
  country: type({ acronym: 'string', name: 'string' }),
  neighborhood: 'string',
  number: 'string',
  postalCode: 'string',
  state: 'string',
  street: 'string',
})

export type Address1 = typeof Address1Schema.infer

export const Address2Schema = type({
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
})

export type Address2 = typeof Address2Schema.infer

export const Address4Schema = type({
  city: 'string',
  complement: 'string',
  country: type({ acronym: 'string', name: 'string' }),
  location: type({ latitude: 'number', longitude: 'number' }),
  neighborhood: 'string',
  number: 'string',
  postalCode: 'string',
  state: 'string',
  street: 'string',
})

export type Address4 = typeof Address4Schema.infer

export const BalanceSchema = type({
  hasUnlimitedQuantity: 'boolean',
  reservedQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  warehouseId: 'string',
  warehouseName: 'string',
})

export type Balance = typeof BalanceSchema.infer

export const BusinessHourSchema = type({
  closingTime: 'string',
  dayOfWeek: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  openingTime: 'string',
})

export type BusinessHour = typeof BusinessHourSchema.infer

export const CalculateSLARequestSchema = type({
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
  location: type({ country: 'string', point: type('number[]').describe(''), zipCode: 'string' }),
  salesChannel: 'string',
})

export type CalculateSLARequest = typeof CalculateSLARequestSchema.infer

export const CountrySchema = type({ acronym: 'string', name: 'string' })

export type Country = typeof CountrySchema.infer

export const CreateReservationSchema = type({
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
})

export type CreateReservation = typeof CreateReservationSchema.infer

export const CreateReservationRequestSchema = type({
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
})

export type CreateReservationRequest = typeof CreateReservationRequestSchema.infer

export const CreateUpdateSchema = type({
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
})

export type CreateUpdate = typeof CreateUpdateSchema.infer

export const CreateUpdateCarrierDeliveryWindowsRequestSchema = type({
  carrierSchedule: type('string[]').describe(''),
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
  deliveryOnWeekends: 'boolean',
  factorCubicWeight: 'string | null',
  id: 'string',
  maxDimension: type({
    height: 'string | null',
    length: 'string | null',
    maxSumDimension: 'string | null',
  }),
  maxRangeDelivery: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  minimunCubicWeight: 'string | null',
  modals: type('string[]').describe(''),
  name: 'string',
  numberOfItemsPerShipment: 'string | null',
  onlyItemsWithDefinedModal: 'boolean',
  scheduledDelivery: 'boolean',
  slaType: 'string',
})

export type CreateUpdateCarrierDeliveryWindowsRequest =
  typeof CreateUpdateCarrierDeliveryWindowsRequestSchema.infer

export const CreateUpdateCarrierRequestSchema = type({
  carrierSchedule: type('string[]').describe(''),
  dayOfWeekBlockeds: type('string[]').describe(''),
  dayOfWeekForDelivery: type(
    type(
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
    ).array(),
  )
    .or('null')
    .describe(
      'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
    ),
  deliveryOnWeekends: 'boolean',
  exclusiveToDeliveryPoints: 'boolean',
  factorCubicWeight: 'string | null',
  freightTableProcessStatus: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  freightTableValueError: 'string | null',
  freightValue: type('string[]').describe(''),
  id: 'string',
  isPolygon: 'boolean',
  maxDimension: type({
    height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    maxSumDimension: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  maxRangeDelivery: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  minimunCubicWeight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  modals: type('string[]').describe(''),
  name: 'string',
  numberOfItemsPerShipment: 'string | null',
  onlyItemsWithDefinedModal: 'boolean',
  scheduledDelivery: 'boolean',
  slaType: 'string',
})

export type CreateUpdateCarrierRequest = typeof CreateUpdateCarrierRequestSchema.infer

export const CreateUpdateDockRequestSchema = type({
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
  pickupStoreInfo: type({
    additionalInfo: 'string | null',
    address: type({
      city: 'string',
      complement: 'string',
      coordinates: 'string | null',
      country: type({ acronym: 'string', name: 'string' }),
      neighborhood: 'string',
      number: 'string',
      postalCode: 'string',
      state: 'string',
      street: 'string',
    }),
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
})

export type CreateUpdateDockRequest = typeof CreateUpdateDockRequestSchema.infer

export const CreateUpdateFreightValuesRequestSchema = type({
  absoluteMoneyCost: 'string',
  country: 'string',
  maxVolume: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  operationType: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  polygon: 'string',
  pricePercent: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  pricePercentByWeight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  timeCost: 'string',
  weightEnd: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  weightStart: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  zipCodeEnd: 'string',
  zipCodeStart: 'string',
})

export type CreateUpdateFreightValuesRequest = typeof CreateUpdateFreightValuesRequestSchema.infer

export const CreateUpdateHolidayRequestSchema = type({ name: 'string', startDate: 'string' })

export type CreateUpdateHolidayRequest = typeof CreateUpdateHolidayRequestSchema.infer

export const CreateUpdatePolygonRequestSchema = type({
  geoShape: type({ coordinates: 'number[][]' }),
  name: 'string',
})

export type CreateUpdatePolygonRequest = typeof CreateUpdatePolygonRequestSchema.infer

export const CreateUpdateRequestSchema = type({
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
  tagsLabel: type('string[]').describe(''),
})

export type CreateUpdateRequest = typeof CreateUpdateRequestSchema.infer

export const CreateUpdateWarehouseRequestSchema = type({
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
})

export type CreateUpdateWarehouseRequest = typeof CreateUpdateWarehouseRequestSchema.infer

export const DayOfWeekForDeliverySchema = type({
  dayOfWeek: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  deliveryRanges: type(
    type({
      endTime: 'string',
      listPrice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      startTime: 'string',
    }),
  )
    .array()
    .describe(''),
})

export type DayOfWeekForDelivery = typeof DayOfWeekForDeliverySchema.infer

export const DayOfWeekForDelivery1Schema = type({
  dayOfWeek: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  deliveryRanges: type(type({ endTime: 'string', listPrice: 'number', startTime: 'string' }))
    .array()
    .describe(''),
})

export type DayOfWeekForDelivery1 = typeof DayOfWeekForDelivery1Schema.infer

export const DeliveryItemOptionSchema = type({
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
})

export type DeliveryItemOption = typeof DeliveryItemOptionSchema.infer

export const DeliveryRangeSchema = type({
  endTime: 'string',
  listPrice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  startTime: 'string',
})

export type DeliveryRange = typeof DeliveryRangeSchema.infer

export const DeliveryRange1Schema = type({
  endTime: 'string',
  listPrice: 'number',
  startTime: 'string',
})

export type DeliveryRange1 = typeof DeliveryRange1Schema.infer

export const DeliveryWindowSchema = type({
  'endDateUtc?': 'string',
  'listPrice?': 'number',
  'startDateUtc?': 'string',
})

export type DeliveryWindow = typeof DeliveryWindowSchema.infer

export const DimensionSchema = type({
  height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Dimension = typeof DimensionSchema.infer

export const Dimension1Schema = type({
  height: 'number',
  length: 'number',
  maxSumDimension: 'number',
  weight: 'number',
  width: 'number',
})

export type Dimension1 = typeof Dimension1Schema.infer

export const ErrorSchema = type({ code: 'string', message: 'string' })

export type Error = typeof ErrorSchema.infer

export const ErrorbytoomanyactivereservationsSchema = type({
  error: type({ code: 'string', message: 'string' }),
})

export type Errorbytoomanyactivereservations = typeof ErrorbytoomanyactivereservationsSchema.infer

export const GeoShapeSchema = type({ coordinates: 'number[][]' })

export type GeoShape = typeof GeoShapeSchema.infer

export const GetByIdSchema = type({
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
})

export type GetById = typeof GetByIdSchema.infer

export const InStoreSchema = type({ IsCheckedIn: 'boolean', StoreId: 'string | null' })

export type InStore = typeof InStoreSchema.infer

export const InStore1Schema = type({ IsCheckedIn: 'boolean', StoreId: 'string' })

export type InStore1 = typeof InStore1Schema.infer

export const ItemSchema = type({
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
})

export type Item = typeof ItemSchema.infer

export const Item1Schema = type({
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
})

export type Item1 = typeof Item1Schema.infer

export const Item3Schema = type({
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
})

export type Item3 = typeof Item3Schema.infer

export const KitItemSchema = type({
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
})

export type KitItem = typeof KitItemSchema.infer

export const ListAllAarehousesSchema = type({
  id: 'string',
  name: 'string',
  warehouseDocks: type(type({ cost: 'number', dockId: 'string', time: 'string' }))
    .array()
    .describe(''),
})

export type ListAllAarehouses = typeof ListAllAarehousesSchema.infer

export const ListAllDocksSchema = type({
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
})

export type ListAllDocks = typeof ListAllDocksSchema.infer

export const ListFreightValuesSchema = type({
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
})

export type ListFreightValues = typeof ListFreightValuesSchema.infer

export const ListInventoryBySKUSchema = type({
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
})

export type ListInventoryBySKU = typeof ListInventoryBySKUSchema.infer

export const ListReservationByWarehouseAndSKUSchema = type({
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
})

export type ListReservationByWarehouseAndSKU = typeof ListReservationByWarehouseAndSKUSchema.infer

export const LocationSchema = type({
  country: 'string',
  inStore: type({ IsCheckedIn: 'boolean', StoreId: 'string | null' }),
  zipCode: 'string',
})

export type Location = typeof LocationSchema.infer

export const Location1Schema = type({
  country: 'string',
  deliveryPointId: 'string | null',
  inStore: type({ IsCheckedIn: 'boolean', StoreId: 'string' }),
  point: 'string | null',
  zipCode: 'string',
})

export type Location1 = typeof Location1Schema.infer

export const Location3Schema = type({
  country: 'string',
  point: type('number[]').describe(''),
  zipCode: 'string',
})

export type Location3 = typeof Location3Schema.infer

export const Location5Schema = type({ latitude: 'number', longitude: 'number' })

export type Location5 = typeof Location5Schema.infer

export const MaxDimensionSchema = type({
  height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  maxSumDimension: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MaxDimension = typeof MaxDimensionSchema.infer

export const MaxDimension1Schema = type({
  height: 'string | null',
  length: 'string | null',
  maxSumDimension: 'string | null',
})

export type MaxDimension1 = typeof MaxDimension1Schema.infer

export const MaxDimension2Schema = type({
  height: 'number',
  length: 'number',
  maxSumDimension: 'number',
  weight: 'number',
  width: 'number',
})

export type MaxDimension2 = typeof MaxDimension2Schema.infer

export const PickupStoreInfoSchema = type({
  additionalInfo: 'string | null',
  address: type({
    city: 'string',
    complement: 'string',
    coordinates: 'string | null',
    country: type({ acronym: 'string', name: 'string' }),
    neighborhood: 'string',
    number: 'string',
    postalCode: 'string',
    state: 'string',
    street: 'string',
  }),
  dockId: 'string | null',
  friendlyName: 'string | null',
  isPickupStore: 'boolean',
  storeId: 'string | null',
})

export type PickupStoreInfo = typeof PickupStoreInfoSchema.infer

export const PickupStoreInfo1Schema = type({
  additionalInfo: 'string | null',
  address: 'string | null',
  dockId: 'string | null',
  friendlyName: 'string | null',
  isPickupStore: 'boolean',
  storeId: 'string | null',
})

export type PickupStoreInfo1 = typeof PickupStoreInfo1Schema.infer

export const SlaRequestSchema = type({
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
})

export type SlaRequest = typeof SlaRequestSchema.infer

export const SuccessSchema = type({
  availableQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  dispatchedReservationsQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  isUnlimitedQuantity: 'boolean',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  skuId: 'string',
  totalReservedQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  warehouseId: 'string',
})

export type Success = typeof SuccessSchema.infer

export const UpdateInventoryBySkuandWarehouseRequestSchema = type({
  dateUtcOnBalanceSystem: 'string | null',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  unlimitedQuantity: 'boolean',
})

export type UpdateInventoryBySkuandWarehouseRequest =
  typeof UpdateInventoryBySkuandWarehouseRequestSchema.infer

export const WarehouseDockSchema = type({
  cost: 'string',
  costToDisplay: 'string',
  dockId: 'string',
  name: 'string',
  time: 'string',
  translateDays: 'string',
})

export type WarehouseDock = typeof WarehouseDockSchema.infer

export const WarehouseDock1Schema = type({ cost: 'number', dockId: 'string', time: 'string' })

export type WarehouseDock1 = typeof WarehouseDock1Schema.infer

export const AllcarrierSchema = type({
  carrierSchedule: type('string[]').describe(''),
  dayOfWeekBlockeds: type('string[]').describe(''),
  dayOfWeekForDelivery: type(
    type(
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
    ).array(),
  )
    .or('null')
    .describe(
      'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
    ),
  deliveryOnWeekends: 'boolean',
  exclusiveToDeliveryPoints: 'boolean',
  factorCubicWeight: 'number | null',
  freightTableProcessStatus: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  freightTableValueError: 'string | null',
  freightValue: type('string[]').describe(''),
  id: 'string',
  isPolygon: 'boolean',
  maxDimension: type({
    height: 'number',
    length: 'number',
    maxSumDimension: 'number',
    weight: 'number',
    width: 'number',
  }),
  maxRangeDelivery: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  minimunCubicWeight: 'number',
  modals: type('string[]').describe(''),
  name: 'string',
  numberOfItemsPerShipment: 'string | null',
  onlyItemsWithDefinedModal: 'boolean',
  scheduledDelivery: 'boolean',
  slaType: 'string',
})

export type Allcarrier = typeof AllcarrierSchema.infer

export const CarrierbyidSchema = type({
  carrierSchedule: type('string[]').describe(''),
  dayOfWeekBlockeds: type('string[]').describe(''),
  dayOfWeekForDelivery: type(
    type(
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
    ).array(),
  )
    .or('null')
    .describe(
      'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
    ),
  deliveryOnWeekends: 'boolean',
  exclusiveToDeliveryPoints: 'boolean',
  factorCubicWeight: 'number',
  freightTableProcessStatus: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  freightTableValueError: 'string | null',
  freightValue: type('string[]').describe(''),
  id: 'string',
  isPolygon: 'boolean',
  maxDimension: type({
    height: 'number',
    length: 'number',
    maxSumDimension: 'number',
    weight: 'number',
    width: 'number',
  }),
  maxRangeDelivery: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  minimunCubicWeight: 'number',
  modals: type('string[]').describe(''),
  name: 'string',
  numberOfItemsPerShipment: 'string | null',
  onlyItemsWithDefinedModal: 'boolean',
  scheduledDelivery: 'boolean',
  slaType: 'string',
})

export type Carrierbyid = typeof CarrierbyidSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFramesHandler =
  defineHandler({
    param: {
      '~standard': type({ capacityType: 'string', shippingPolicyId: 'string' })['~standard'],
    },
    query: { '~standard': type({ rangeStart: 'string', rangeEnd: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFramesWindowDayFWindowStartTimeTWindowEndTimeHandler =
  defineHandler({
    param: {
      '~standard': type({
        capacityType: 'string',
        shippingPolicyId: 'string',
        windowDay: 'string',
        windowStartTime: 'string',
        windowEndTime: 'string',
      })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const postApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblockedHandler =
  defineHandler({
    param: { '~standard': type({ carrierId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedHandler =
  defineHandler({
    param: { '~standard': type({ carrierId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const postApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblockedHandler =
  defineHandler({
    param: { '~standard': type({ carrierId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const getApiLogisticsPvtConfigurationDocksHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiLogisticsPvtConfigurationDocksHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiLogisticsPvtConfigurationDocksDockIdHandler = defineHandler({
  param: { '~standard': type({ dockId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const deleteApiLogisticsPvtConfigurationDocksDockIdHandler = defineHandler({
  param: { '~standard': type({ dockId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiLogisticsPvtConfigurationDocksDockIdActivationHandler = defineHandler({
  param: { '~standard': type({ dockId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiLogisticsPvtConfigurationDocksDockIdDeactivationHandler = defineHandler({
  param: { '~standard': type({ dockId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdateHandler = defineHandler({
  param: { '~standard': type({ carrierId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesHandler = defineHandler({
  param: { '~standard': type({ carrierId: 'string', cep: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiLogisticsPvtConfigurationGeoshapeHandler = defineHandler({
  query: { '~standard': type({ page: 'string', perPage: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const putApiLogisticsPvtConfigurationGeoshapeHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiLogisticsPvtConfigurationGeoshapePolygonNameHandler = defineHandler({
  param: { '~standard': type({ polygonName: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const deleteApiLogisticsPvtConfigurationGeoshapePolygonNameHandler = defineHandler({
  param: { '~standard': type({ polygonName: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiLogisticsPvtConfigurationHolidaysHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiLogisticsPvtConfigurationHolidaysHolidayIdHandler = defineHandler({
  param: { '~standard': type({ holidayId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const putApiLogisticsPvtConfigurationHolidaysHolidayIdHandler = defineHandler({
  param: { '~standard': type({ holidayId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const deleteApiLogisticsPvtConfigurationHolidaysHolidayIdHandler = defineHandler({
  param: { '~standard': type({ holidayId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiLogisticsPvtConfigurationPickuppointsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiLogisticsPvtConfigurationPickuppointsSearchHandler = defineHandler({
  query: {
    '~standard': type({ page: 'string', pageSize: 'string', keyword: 'string' })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiLogisticsPvtConfigurationPickuppointsPickupPointIdHandler = defineHandler({
  param: { '~standard': type({ pickupPointId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const putApiLogisticsPvtConfigurationPickuppointsPickupPointIdHandler = defineHandler({
  param: { '~standard': type({ pickupPointId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const deleteApiLogisticsPvtConfigurationPickuppointsPickupPointIdHandler = defineHandler({
  param: { '~standard': type({ pickupPointId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiLogisticsPvtConfigurationWarehousesHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiLogisticsPvtConfigurationWarehousesHandler = defineHandler({
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getApiLogisticsPvtConfigurationWarehousesWarehouseIdHandler = defineHandler({
  param: { '~standard': type({ warehouseId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const deleteApiLogisticsPvtConfigurationWarehousesWarehouseIdHandler = defineHandler({
  param: { '~standard': type({ warehouseId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiLogisticsPvtConfigurationWarehousesWarehouseIdActivationHandler = defineHandler(
  {
    param: { '~standard': type({ warehouseId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  },
)

export const postApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivationHandler =
  defineHandler({
    param: { '~standard': type({ warehouseId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedHandler =
  defineHandler({
    param: { '~standard': type({ itemId: 'string', warehouseId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    response: {
      '~standard': type(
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
      ).array()['~standard'],
    },
  })

export const getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdHandler = defineHandler({
  param: { '~standard': type({ skuId: 'string', dockId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdHandler =
  defineHandler({
    param: {
      '~standard': type({ skuId: 'string', dockId: 'string', warehouseId: 'string' })['~standard'],
    },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
    response: {
      '~standard': type(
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
      ).array()['~standard'],
    },
  })

export const getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdHandler = defineHandler({
  param: { '~standard': type({ skuId: 'string', warehouseId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  response: {
    '~standard': type(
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
    ).array()['~standard'],
  },
})

export const getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsHandler =
  defineHandler({
    param: { '~standard': type({ skuId: 'string', warehouseId: 'string' })['~standard'] },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  })

export const putApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdHandler =
  defineHandler({
    param: {
      '~standard': type({ skuId: 'string', warehouseId: 'string', supplyLotId: 'string' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  })

export const postApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransferHandler =
  defineHandler({
    param: {
      '~standard': type({ skuId: 'string', warehouseId: 'string', supplyLotId: 'string' })[
        '~standard'
      ],
    },
    header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  })

export const postApiLogisticsPvtInventoryReservationsHandler = defineHandler({
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getApiLogisticsPvtInventoryReservationsReservationIdHandler = defineHandler({
  param: { '~standard': type({ reservationId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiLogisticsPvtInventoryReservationsReservationIdAcknowledgeHandler =
  defineHandler({
    param: { '~standard': type({ reservationId: 'string' })['~standard'] },
    header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
  })

export const postApiLogisticsPvtInventoryReservationsReservationIdCancelHandler = defineHandler({
  param: { '~standard': type({ reservationId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const postApiLogisticsPvtInventoryReservationsReservationIdConfirmHandler = defineHandler({
  param: { '~standard': type({ reservationId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdHandler = defineHandler({
  param: { '~standard': type({ warehouseId: 'string', skuId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const getApiLogisticsPvtInventorySkusSkuIdHandler = defineHandler({
  param: { '~standard': type({ skuId: 'string' })['~standard'] },
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})

export const putApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseIdHandler = defineHandler({
  param: { '~standard': type({ skuId: 'string', warehouseId: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const getApiLogisticsPvtShippingPoliciesHandler = defineHandler({
  query: { '~standard': type({ page: 'string', perPage: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const postApiLogisticsPvtShippingPoliciesHandler = defineHandler({
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: {
    '~standard': type({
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
        holiday: type('boolean').describe('Does the shipping policy allow deliveries onholidays?'),
        saturday: type('boolean').describe(
          'Does the shipping policy allow deliveries on saturdays?',
        ),
        sunday: type('boolean').describe('Does the shipping policy allow deliveries on sundays?'),
      }).describe('If the shipping policy includes deliveries on weekends and holidays.'),
    })['~standard'],
  },
})

export const getApiLogisticsPvtShippingPoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const putApiLogisticsPvtShippingPoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const deleteApiLogisticsPvtShippingPoliciesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ accept: 'string', 'content-type': 'string' })['~standard'] },
})

export const postApiLogisticsPvtShippingCalculateHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', accept: 'string' })['~standard'] },
})
