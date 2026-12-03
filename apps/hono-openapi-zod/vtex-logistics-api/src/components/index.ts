import * as z from 'zod'

export const AddressSchema = z
  .object({
    city: z.string(),
    complement: z.string(),
    coordinates: z.string().nullable(),
    country: z
      .object({ acronym: z.string(), name: z.string() })
      .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
    neighborhood: z.string(),
    number: z.string(),
    postalCode: z.string(),
    state: z.string(),
    street: z.string(),
  })
  .meta({
    examples: [
      {
        city: 'Rio de Janeiro',
        complement: '',
        coordinates: null,
        country: { acronym: 'BRA', name: 'Brazil' },
        neighborhood: 'Catete',
        number: '100',
        postalCode: '22220070',
        state: 'RJ',
        street: 'Artur Bernardes Street',
      },
    ],
  })
  .meta({ ref: 'Address' })

export type Address = z.infer<typeof AddressSchema>

export const Address1Schema = z
  .object({
    city: z.string(),
    complement: z.string(),
    coordinates: z.array(z.array(z.number())),
    country: z
      .object({ acronym: z.string(), name: z.string() })
      .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
    neighborhood: z.string(),
    number: z.string(),
    postalCode: z.string(),
    state: z.string(),
    street: z.string(),
  })
  .meta({
    examples: [
      {
        city: 'Rio de Janeiro',
        complement: '',
        coordinates: [[-43.18228090000002, -22.9460398]],
        country: { acronym: 'BRA', name: 'Brazil' },
        neighborhood: 'Catete',
        number: '100',
        postalCode: '22220070',
        state: 'RJ',
        street: 'Artur Bernardes Street',
      },
    ],
  })
  .meta({ ref: 'Address1' })

export type Address1 = z.infer<typeof Address1Schema>

export const Address2Schema = z
  .object({
    city: z.string(),
    complement: z.string(),
    country: z
      .object({ acronym: z.string(), name: z.string() })
      .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
    location: z
      .object({ latitude: z.number(), longitude: z.number() })
      .meta({ examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }] }),
    neighborhood: z.string(),
    number: z.string(),
    postalCode: z.string(),
    reference: z.string().nullable(),
    state: z.string(),
    street: z.string(),
  })
  .meta({
    examples: [
      {
        city: 'Rio de Janeiro',
        complement: '',
        country: { acronym: 'BRA', name: 'Brazil' },
        location: { latitude: -22.974477767944336, longitude: -43.18672561645508 },
        neighborhood: 'Copacabana',
        number: '',
        postalCode: '22070002',
        reference: null,
        state: 'RJ',
        street: 'Avenida Atl├óntica',
      },
    ],
  })
  .meta({ ref: 'Address2' })

export type Address2 = z.infer<typeof Address2Schema>

export const Address4Schema = z
  .object({
    city: z.string(),
    complement: z.string(),
    country: z
      .object({ acronym: z.string(), name: z.string() })
      .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
    location: z
      .object({ latitude: z.number(), longitude: z.number() })
      .meta({ examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }] }),
    neighborhood: z.string(),
    number: z.string(),
    postalCode: z.string(),
    state: z.string(),
    street: z.string(),
  })
  .meta({
    examples: [
      {
        city: 'Rio de Janeiro',
        complement: '',
        country: { acronym: 'BRA', name: 'Brazil' },
        location: { latitude: -22.92860984802246, longitude: -22.92860984802246 },
        neighborhood: 'Catete',
        number: '',
        postalCode: '22220070',
        state: 'RJ',
        street: 'Rua Artur Bernardes',
      },
    ],
  })
  .meta({ ref: 'Address4' })

export type Address4 = z.infer<typeof Address4Schema>

export const BalanceSchema = z
  .object({
    hasUnlimitedQuantity: z.boolean(),
    reservedQuantity: z.int32(),
    totalQuantity: z.int32(),
    warehouseId: z.string(),
    warehouseName: z.string(),
  })
  .meta({
    examples: [
      {
        hasUnlimitedQuantity: false,
        reservedQuantity: 9,
        totalQuantity: 101,
        warehouseId: '1937054',
        warehouseName: 'Estoque A',
      },
    ],
  })
  .meta({ ref: 'Balance' })

export type Balance = z.infer<typeof BalanceSchema>

export const BusinessHourSchema = z
  .object({ closingTime: z.string(), dayOfWeek: z.int32(), openingTime: z.string() })
  .meta({ examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }] })
  .meta({ ref: 'BusinessHour' })

export type BusinessHour = z.infer<typeof BusinessHourSchema>

export const CalculateSLARequestSchema = z
  .object({
    items: z
      .array(
        z
          .object({
            additionalHandlingTime: z.string(),
            dimension: z
              .object({ height: z.int32(), length: z.int32(), weight: z.int32(), width: z.int32() })
              .meta({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
            groupItemId: z.string().nullable(),
            id: z.string(),
            kitItem: z
              .array(
                z
                  .object({
                    additionalHandlingTime: z.string(),
                    dimension: z
                      .object({
                        height: z.int32(),
                        length: z.int32(),
                        weight: z.int32(),
                        width: z.int32(),
                      })
                      .meta({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
                    groupItemId: z.string().nullable(),
                    id: z.string(),
                    kitItem: z.array(z.string()).meta({ description: '' }),
                    price: z.int32(),
                    quantity: z.int32(),
                  })
                  .meta({
                    examples: [
                      {
                        additionalHandlingTime: '00:00:00',
                        dimension: { height: 5, length: 17, weight: 150, width: 17 },
                        groupItemId: null,
                        id: '2000042',
                        kitItem: [],
                        price: 0,
                        quantity: 1,
                      },
                    ],
                  }),
              )
              .meta({ description: '' }),
            price: z.int32(),
            quantity: z.int32(),
          })
          .meta({
            examples: [
              {
                additionalHandlingTime: '00:00:00',
                dimension: { height: 5, length: 17, weight: 150, width: 17 },
                groupItemId: null,
                id: '1',
                kitItem: [
                  {
                    additionalHandlingTime: '00:00:00',
                    dimension: { height: 5, length: 17, weight: 150, width: 17 },
                    groupItemId: null,
                    id: '2000042',
                    kitItem: [],
                    price: 0,
                    quantity: 1,
                  },
                  {
                    additionalHandlingTime: '00:00:00',
                    dimension: { height: 5, length: 17, weight: 150, width: 17 },
                    groupItemId: null,
                    id: '2390059',
                    kitItem: [],
                    price: 0,
                    quantity: 1,
                  },
                ],
                price: 0,
                quantity: 1,
              },
            ],
          }),
      )
      .meta({ description: '' }),
    location: z
      .object({
        country: z.string(),
        point: z.array(z.number()).meta({ description: '' }),
        zipCode: z.string(),
      })
      .meta({
        examples: [
          { country: 'BRA', point: [-43.32475950000003, -22.9999575], zipCode: '22780084' },
        ],
      }),
    salesChannel: z.string(),
  })
  .meta({
    examples: [
      {
        items: [
          {
            additionalHandlingTime: '00:00:00',
            dimension: { height: 5, length: 17, weight: 150, width: 17 },
            groupItemId: null,
            id: '1',
            kitItem: [
              {
                additionalHandlingTime: '00:00:00',
                dimension: { height: 5, length: 17, weight: 150, width: 17 },
                groupItemId: null,
                id: '2000042',
                kitItem: [],
                price: 0,
                quantity: 1,
              },
              {
                additionalHandlingTime: '00:00:00',
                dimension: { height: 5, length: 17, weight: 150, width: 17 },
                groupItemId: null,
                id: '2390059',
                kitItem: [],
                price: 0,
                quantity: 1,
              },
            ],
            price: 0,
            quantity: 1,
          },
        ],
        location: { country: 'BRA', point: [-43.32475950000003, -22.9999575], zipCode: '22780084' },
        salesChannel: '1',
      },
    ],
  })
  .meta({ ref: 'CalculateSLARequest' })

export type CalculateSLARequest = z.infer<typeof CalculateSLARequestSchema>

export const CountrySchema = z
  .object({ acronym: z.string(), name: z.string() })
  .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] })
  .meta({ ref: 'Country' })

export type Country = z.infer<typeof CountrySchema>

export const CreateReservationSchema = z
  .object({
    AuthorizedDateUtc: z.string(),
    CanceledDateUtc: z.string(),
    ConfirmedDateUtc: z.string(),
    Errors: z.array(z.string()).meta({ description: '' }),
    IsSucess: z.boolean(),
    LastUpdateDateUtc: z.string(),
    LockId: z.string(),
    MaximumConfirmationDateUtc: z.string(),
    PickupPointItemOptions: z.string().nullable(),
    ReservationDateUtc: z.string(),
    SalesChannel: z.string(),
    SlaRequest: z
      .array(
        z
          .object({
            deliveryWindows: z.string().nullable(),
            dockId: z.string(),
            dockTime: z.string(),
            freightTableId: z.string(),
            freightTableName: z.string(),
            item: z
              .object({
                additionalHandlingTime: z.string(),
                dimension: z
                  .object({
                    height: z.number(),
                    length: z.number(),
                    maxSumDimension: z.number(),
                    weight: z.number(),
                    width: z.number(),
                  })
                  .meta({
                    examples: [
                      { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
                    ],
                  }),
                groupItemId: z.string().nullable(),
                id: z.string(),
                kitItem: z.array(z.string()).meta({ description: '' }),
                modal: z.string().nullable(),
                price: z.number(),
                quantity: z.int32(),
                unlimitedQuantity: z.boolean(),
              })
              .meta({
                examples: [
                  {
                    additionalHandlingTime: '00:00:00',
                    dimension: {
                      height: 10,
                      length: 35,
                      maxSumDimension: 0,
                      weight: 800,
                      width: 12,
                    },
                    groupItemId: null,
                    id: '2390059',
                    kitItem: [],
                    modal: null,
                    price: 0,
                    quantity: 1,
                    unlimitedQuantity: false,
                  },
                ],
              }),
            listPrice: z.number(),
            location: z
              .object({
                country: z.string(),
                deliveryPointId: z.string().nullable(),
                inStore: z
                  .object({ IsCheckedIn: z.boolean(), StoreId: z.string() })
                  .meta({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
                point: z.string().nullable(),
                zipCode: z.string(),
              })
              .meta({
                examples: [
                  {
                    country: 'BRA',
                    deliveryPointId: null,
                    inStore: { IsCheckedIn: false, StoreId: '180082' },
                    point: null,
                    zipCode: '22220070',
                  },
                ],
              }),
            pickupStoreInfo: z.string().nullable(),
            promotionalPrice: z.number(),
            slaType: z.string(),
            slaTypeName: z.string(),
            timeToDockPlusDockTime: z.string(),
            totalTime: z.string(),
            transitTime: z.string(),
            wareHouseId: z.string(),
            wmsEndPoint: z.string(),
          })
          .meta({
            examples: [
              {
                deliveryWindows: null,
                dockId: '1_1_1',
                dockTime: '00:00:00',
                freightTableId: '11cc4b6',
                freightTableName: 'Correios PAC',
                item: {
                  additionalHandlingTime: '00:00:00',
                  dimension: { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
                  groupItemId: null,
                  id: '2390059',
                  kitItem: [],
                  modal: null,
                  price: 0,
                  quantity: 1,
                  unlimitedQuantity: false,
                },
                listPrice: 10.5,
                location: {
                  country: 'BRA',
                  deliveryPointId: null,
                  inStore: { IsCheckedIn: false, StoreId: '180082' },
                  point: null,
                  zipCode: '22220070',
                },
                pickupStoreInfo: null,
                promotionalPrice: 10.5,
                slaType: 'Normal',
                slaTypeName: 'Normal',
                timeToDockPlusDockTime: '1.00:00:00',
                totalTime: '3.00:00:00',
                transitTime: '2.00:00:00',
                wareHouseId: '1937054',
                wmsEndPoint: '',
              },
            ],
          }),
      )
      .meta({ description: '' }),
    Status: z.int32(),
  })
  .meta({
    examples: [
      {
        AuthorizedDateUtc: '2016-04-15T19:59:20.0397988+00:00',
        CanceledDateUtc: '0001-01-01T00:00:00+00:00',
        ConfirmedDateUtc: '0001-01-01T00:00:00+00:00',
        Errors: [],
        IsSucess: true,
        LastUpdateDateUtc: '2016-04-15T19:59:20.0397988+00:00',
        LockId: '3bfe679d-c0a8-475a-b315-706f84a9deb4',
        MaximumConfirmationDateUtc: '2016-04-15T20:09:20.0397988+00:00',
        PickupPointItemOptions: null,
        ReservationDateUtc: '2016-04-15T19:59:20.0397988+00:00',
        SalesChannel: '2',
        SlaRequest: [
          {
            deliveryWindows: null,
            dockId: '1_1_1',
            dockTime: '00:00:00',
            freightTableId: '11cc4b6',
            freightTableName: 'Correios PAC',
            item: {
              additionalHandlingTime: '00:00:00',
              dimension: { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
              groupItemId: null,
              id: '2390059',
              kitItem: [],
              modal: null,
              price: 0,
              quantity: 1,
              unlimitedQuantity: false,
            },
            listPrice: 10.5,
            location: {
              country: 'BRA',
              deliveryPointId: null,
              inStore: { IsCheckedIn: false, StoreId: '180082' },
              point: null,
              zipCode: '22220070',
            },
            pickupStoreInfo: null,
            promotionalPrice: 10.5,
            slaType: 'Normal',
            slaTypeName: 'Normal',
            timeToDockPlusDockTime: '1.00:00:00',
            totalTime: '3.00:00:00',
            transitTime: '2.00:00:00',
            wareHouseId: '1937054',
            wmsEndPoint: '',
          },
        ],
        Status: 1,
      },
    ],
  })
  .meta({ ref: 'CreateReservation' })

export type CreateReservation = z.infer<typeof CreateReservationSchema>

export const CreateReservationRequestSchema = z
  .object({
    autorizationExpirationTTL: z.string(),
    deliveryItemOptions: z
      .array(
        z
          .object({
            aditionalTimeBlockedDays: z.string(),
            deliveryWindows: z.array(z.string()).meta({ description: '' }),
            dockId: z.string(),
            dockTime: z.string(),
            item: z
              .object({
                additionalHandlingTime: z.string(),
                dimension: z
                  .object({
                    height: z.int32(),
                    length: z.int32(),
                    weight: z.int32(),
                    width: z.int32(),
                  })
                  .meta({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
                groupItemId: z.string().nullable(),
                id: z.string(),
                kitItem: z.array(z.string()).meta({ description: '' }),
                price: z.int32(),
                quantity: z.int32(),
              })
              .meta({
                examples: [
                  {
                    additionalHandlingTime: '00:00:00',
                    dimension: { height: 1, length: 1, weight: 150, width: 1 },
                    groupItemId: null,
                    id: '2390059',
                    kitItem: [],
                    price: 0,
                    quantity: 1,
                  },
                ],
              }),
            listPrice: z.number(),
            location: z
              .object({
                country: z.string(),
                inStore: z
                  .object({ IsCheckedIn: z.boolean(), StoreId: z.string().nullable() })
                  .meta({ examples: [{ IsCheckedIn: false, StoreId: null }] }),
                zipCode: z.string(),
              })
              .meta({
                examples: [
                  {
                    country: 'BRA',
                    inStore: { IsCheckedIn: false, StoreId: null },
                    zipCode: '22220070',
                  },
                ],
              }),
            promotionalPrice: z.number(),
            slaType: z.string(),
            slaTypeName: z.string(),
            timeToDockPlusDockTime: z.string(),
            totalTime: z.string(),
            transitTime: z.string(),
            wareHouseId: z.string().nullable(),
          })
          .meta({
            examples: [
              {
                aditionalTimeBlockedDays: '00:00:00',
                deliveryWindows: [],
                dockId: '1a8bce3',
                dockTime: '00:00:00',
                item: {
                  additionalHandlingTime: '00:00:00',
                  dimension: { height: 1, length: 1, weight: 150, width: 1 },
                  groupItemId: null,
                  id: '2390059',
                  kitItem: [],
                  price: 0,
                  quantity: 1,
                },
                listPrice: 10.5,
                location: {
                  country: 'BRA',
                  inStore: { IsCheckedIn: false, StoreId: null },
                  zipCode: '22220070',
                },
                promotionalPrice: 10.5,
                slaType: 'Expressa',
                slaTypeName: 'Expressa',
                timeToDockPlusDockTime: '1.00:00:00',
                totalTime: '3.00:00:00',
                transitTime: '2.00:00:00',
                wareHouseId: null,
              },
            ],
          }),
      )
      .meta({ description: '' }),
    lockId: z.string().nullable(),
    salesChannel: z.string(),
  })
  .meta({
    examples: [
      {
        autorizationExpirationTTL: '00:10:00',
        deliveryItemOptions: [
          {
            aditionalTimeBlockedDays: '00:00:00',
            deliveryWindows: [],
            dockId: '1a8bce3',
            dockTime: '00:00:00',
            item: {
              additionalHandlingTime: '00:00:00',
              dimension: { height: 1, length: 1, weight: 150, width: 1 },
              groupItemId: null,
              id: '2390059',
              kitItem: [],
              price: 0,
              quantity: 1,
            },
            listPrice: 10.5,
            location: {
              country: 'BRA',
              inStore: { IsCheckedIn: false, StoreId: null },
              zipCode: '22220070',
            },
            promotionalPrice: 10.5,
            slaType: 'Expressa',
            slaTypeName: 'Expressa',
            timeToDockPlusDockTime: '1.00:00:00',
            totalTime: '3.00:00:00',
            transitTime: '2.00:00:00',
            wareHouseId: null,
          },
        ],
        lockId: null,
        salesChannel: '1',
      },
    ],
  })
  .meta({ ref: 'CreateReservationRequest' })

export type CreateReservationRequest = z.infer<typeof CreateReservationRequestSchema>

export const CreateUpdateSchema = z
  .object({
    address: z
      .object({
        city: z.string(),
        complement: z.string(),
        country: z
          .object({ acronym: z.string(), name: z.string() })
          .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
        location: z
          .object({ latitude: z.number(), longitude: z.number() })
          .meta({ examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }] }),
        neighborhood: z.string(),
        number: z.string(),
        postalCode: z.string(),
        reference: z.string().nullable(),
        state: z.string(),
        street: z.string(),
      })
      .meta({
        examples: [
          {
            city: 'Rio de Janeiro',
            complement: '',
            country: { acronym: 'BRA', name: 'Brazil' },
            location: { latitude: -22.974477767944336, longitude: -43.18672561645508 },
            neighborhood: 'Copacabana',
            number: '',
            postalCode: '22070002',
            reference: null,
            state: 'RJ',
            street: 'Avenida Atl├óntica',
          },
        ],
      }),
    businessHours: z
      .array(
        z
          .object({ closingTime: z.string(), dayOfWeek: z.int32(), openingTime: z.string() })
          .meta({ examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }] }),
      )
      .meta({ description: '' }),
    description: z.string(),
    formatted_address: z.string(),
    id: z.string(),
    instructions: z.string(),
    isActive: z.boolean(),
    name: z.string(),
    pickupHolidays: z.array(z.string()).meta({ description: '' }),
    tagsLabel: z.array(z.string()).meta({ description: '' }),
  })
  .meta({
    examples: [
      {
        address: {
          city: 'Rio de Janeiro',
          complement: '',
          country: { acronym: 'BRA', name: 'Brazil' },
          location: { latitude: -22.974477767944336, longitude: -43.18672561645508 },
          neighborhood: 'Copacabana',
          number: '',
          postalCode: '22070002',
          reference: null,
          state: 'RJ',
          street: 'Avenida Atl├óntica',
        },
        businessHours: [
          { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
          { closingTime: '20:00:00', dayOfWeek: 2, openingTime: '08:00:00' },
          { closingTime: '20:00:00', dayOfWeek: 3, openingTime: '08:00:00' },
          { closingTime: '20:00:00', dayOfWeek: 4, openingTime: '08:00:00' },
          { closingTime: '20:00:00', dayOfWeek: 5, openingTime: '08:00:00' },
        ],
        description: '',
        formatted_address: 'undefined',
        id: 'rteste',
        instructions: 'Obrigat├│rio apresentar documento de identifica├º├úo',
        isActive: true,
        name: 'Loja Copacabana',
        pickupHolidays: [],
        tagsLabel: ['zonasul', 'rio de janeiro'],
      },
    ],
  })
  .meta({ ref: 'CreateUpdate' })

export type CreateUpdate = z.infer<typeof CreateUpdateSchema>

export const CreateUpdateCarrierDeliveryWindowsRequestSchema = z
  .object({
    carrierSchedule: z.array(z.string()).meta({ description: '' }),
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
                      .meta({ examples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }] }),
                  )
                  .meta({
                    description:
                      'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                  })
                  .exactOptional(),
                endTime: z
                  .string()
                  .meta({ description: 'End time for day of the week.', examples: ['12:30:00'] }),
                listPrice: z
                  .number()
                  .meta({ description: 'List price for day of the week.', examples: [0] }),
                startTime: z
                  .string()
                  .meta({ description: 'Start time for day of the week.', examples: ['11:00:00'] }),
              }),
            )
            .meta({ description: 'Reservation windows for scheduled delivery.' }),
        }),
      )
      .meta({
        description:
          'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
      }),
    deliveryOnWeekends: z.boolean(),
    factorCubicWeight: z.string().nullable(),
    id: z.string(),
    maxDimension: z
      .object({
        height: z.string().nullable(),
        length: z.string().nullable(),
        maxSumDimension: z.string().nullable(),
      })
      .meta({ examples: [{ height: null, length: null, maxSumDimension: null }] }),
    maxRangeDelivery: z.int32(),
    minimunCubicWeight: z.string().nullable(),
    modals: z.array(z.string()).meta({ description: '' }),
    name: z.string(),
    numberOfItemsPerShipment: z.string().nullable(),
    onlyItemsWithDefinedModal: z.boolean(),
    scheduledDelivery: z.boolean(),
    slaType: z.string(),
  })
  .meta({
    examples: [
      {
        carrierSchedule: [],
        dayOfWeekForDelivery: [
          {
            dayOfWeek: 0,
            deliveryRanges: [
              { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
              { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
            ],
          },
          {
            dayOfWeek: 1,
            deliveryRanges: [
              { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
              { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
            ],
          },
          {
            dayOfWeek: 2,
            deliveryRanges: [
              { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
              { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
            ],
          },
          {
            dayOfWeek: 3,
            deliveryRanges: [
              { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
              { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
            ],
          },
          {
            dayOfWeek: 4,
            deliveryRanges: [
              { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
              { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
            ],
          },
          {
            dayOfWeek: 5,
            deliveryRanges: [
              { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
              { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
            ],
          },
          {
            dayOfWeek: 6,
            deliveryRanges: [
              { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
              { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
            ],
          },
        ],
        deliveryOnWeekends: false,
        factorCubicWeight: null,
        id: '11cc4b5',
        maxDimension: { height: null, length: null, maxSumDimension: null },
        maxRangeDelivery: 7,
        minimunCubicWeight: null,
        modals: [],
        name: 'Entrega Agendada',
        numberOfItemsPerShipment: null,
        onlyItemsWithDefinedModal: false,
        scheduledDelivery: true,
        slaType: 'Entrega Agendada',
      },
    ],
  })
  .meta({ ref: 'CreateUpdateCarrierDeliveryWindowsRequest' })

export type CreateUpdateCarrierDeliveryWindowsRequest = z.infer<
  typeof CreateUpdateCarrierDeliveryWindowsRequestSchema
>

export const CreateUpdateCarrierRequestSchema = z
  .object({
    carrierSchedule: z.array(z.string()).meta({ description: '' }),
    dayOfWeekBlockeds: z.array(z.string()).meta({ description: '' }),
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
                      .meta({ examples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }] }),
                  )
                  .meta({
                    description:
                      'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                  })
                  .exactOptional(),
                endTime: z
                  .string()
                  .meta({ description: 'End time for day of the week.', examples: ['12:30:00'] }),
                listPrice: z
                  .number()
                  .meta({ description: 'List price for day of the week.', examples: [0] }),
                startTime: z
                  .string()
                  .meta({ description: 'Start time for day of the week.', examples: ['11:00:00'] }),
              }),
            )
            .meta({ description: 'Reservation windows for scheduled delivery.' }),
        }),
      )
      .nullable()
      .meta({
        description:
          'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
      }),
    deliveryOnWeekends: z.boolean(),
    exclusiveToDeliveryPoints: z.boolean(),
    factorCubicWeight: z.string().nullable(),
    freightTableProcessStatus: z.int32(),
    freightTableValueError: z.string().nullable(),
    freightValue: z.array(z.string()).meta({ description: '' }),
    id: z.string(),
    isPolygon: z.boolean(),
    maxDimension: z
      .object({
        height: z.int32(),
        length: z.int32(),
        maxSumDimension: z.int32(),
        weight: z.int32(),
        width: z.int32(),
      })
      .meta({ examples: [{ height: 0, length: 0, maxSumDimension: 0, weight: 0, width: 0 }] }),
    maxRangeDelivery: z.int32(),
    minimunCubicWeight: z.int32(),
    modals: z.array(z.string()).meta({ description: '' }),
    name: z.string(),
    numberOfItemsPerShipment: z.string().nullable(),
    onlyItemsWithDefinedModal: z.boolean(),
    scheduledDelivery: z.boolean(),
    slaType: z.string(),
  })
  .meta({
    examples: [
      {
        carrierSchedule: [],
        dayOfWeekBlockeds: [],
        dayOfWeekForDelivery: null,
        deliveryOnWeekends: false,
        exclusiveToDeliveryPoints: false,
        factorCubicWeight: null,
        freightTableProcessStatus: 1,
        freightTableValueError: null,
        freightValue: [],
        id: '13942e4',
        isPolygon: false,
        maxDimension: { height: 0, length: 0, maxSumDimension: 0, weight: 0, width: 0 },
        maxRangeDelivery: 0,
        minimunCubicWeight: 0,
        modals: [],
        name: 'Transportadora Expressa',
        numberOfItemsPerShipment: null,
        onlyItemsWithDefinedModal: false,
        scheduledDelivery: false,
        slaType: 'Expressa',
      },
    ],
  })
  .meta({ ref: 'CreateUpdateCarrierRequest' })

export type CreateUpdateCarrierRequest = z.infer<typeof CreateUpdateCarrierRequestSchema>

export const CreateUpdateDockRequestSchema = z
  .object({
    address: z
      .object({
        city: z.string(),
        complement: z.string(),
        coordinates: z.array(z.array(z.number())),
        country: z
          .object({ acronym: z.string(), name: z.string() })
          .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
        neighborhood: z.string(),
        number: z.string(),
        postalCode: z.string(),
        state: z.string(),
        street: z.string(),
      })
      .meta({
        examples: [
          {
            city: 'Rio de Janeiro',
            complement: '',
            coordinates: [[-43.18228090000002, -22.9460398]],
            country: { acronym: 'BRA', name: 'Brazil' },
            neighborhood: 'Catete',
            number: '100',
            postalCode: '22220070',
            state: 'RJ',
            street: 'Artur Bernardes Street',
          },
        ],
      }),
    dockTimeFake: z.string(),
    freightTableIds: z.array(z.string()).meta({ description: '' }),
    id: z.string(),
    name: z.string(),
    pickupStoreInfo: z
      .object({
        additionalInfo: z.string().nullable(),
        address: z
          .object({
            city: z.string(),
            complement: z.string(),
            coordinates: z.string().nullable(),
            country: z
              .object({ acronym: z.string(), name: z.string() })
              .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
            neighborhood: z.string(),
            number: z.string(),
            postalCode: z.string(),
            state: z.string(),
            street: z.string(),
          })
          .meta({
            examples: [
              {
                city: 'Rio de Janeiro',
                complement: '',
                coordinates: null,
                country: { acronym: 'BRA', name: 'Brazil' },
                neighborhood: 'Catete',
                number: '100',
                postalCode: '22220070',
                state: 'RJ',
                street: 'Artur Bernardes Street',
              },
            ],
          }),
        dockId: z.string().nullable(),
        friendlyName: z.string().nullable(),
        isPickupStore: z.boolean(),
        storeId: z.string().nullable(),
      })
      .meta({
        examples: [
          {
            additionalInfo: null,
            address: {
              city: 'Rio de Janeiro',
              complement: '',
              coordinates: null,
              country: { acronym: 'BRA', name: 'Brazil' },
              neighborhood: 'Catete',
              number: '100',
              postalCode: '22220070',
              state: 'RJ',
              street: 'Artur Bernardes Street',
            },
            dockId: null,
            friendlyName: null,
            isPickupStore: false,
            storeId: null,
          },
        ],
      }),
    priority: z.int32(),
    salesChannel: z.string().nullable(),
    salesChannels: z.array(z.string()).meta({ description: '' }),
    timeFakeOverhead: z.string(),
    wmsEndPoint: z.string(),
  })
  .meta({
    examples: [
      {
        address: {
          city: 'Rio de Janeiro',
          complement: '',
          coordinates: [[-43.18228090000002, -22.9460398]],
          country: { acronym: 'BRA', name: 'Brazil' },
          neighborhood: 'Catete',
          number: '100',
          postalCode: '22220070',
          state: 'RJ',
          street: 'Artur Bernardes Street',
        },
        dockTimeFake: '00:00:00',
        freightTableIds: [],
        id: 'catete',
        name: 'Loja Catete',
        pickupStoreInfo: {
          additionalInfo: null,
          address: {
            city: 'Rio de Janeiro',
            complement: '',
            coordinates: null,
            country: { acronym: 'BRA', name: 'Brazil' },
            neighborhood: 'Catete',
            number: '100',
            postalCode: '22220070',
            state: 'RJ',
            street: 'Artur Bernardes Street',
          },
          dockId: null,
          friendlyName: null,
          isPickupStore: false,
          storeId: null,
        },
        priority: 0,
        salesChannel: null,
        salesChannels: ['1'],
        timeFakeOverhead: '00:00:00',
        wmsEndPoint: '',
      },
    ],
  })
  .meta({ ref: 'CreateUpdateDockRequest' })

export type CreateUpdateDockRequest = z.infer<typeof CreateUpdateDockRequestSchema>

export const CreateUpdateFreightValuesRequestSchema = z
  .object({
    absoluteMoneyCost: z.string(),
    country: z.string(),
    maxVolume: z.int32(),
    operationType: z.int32(),
    polygon: z.string(),
    pricePercent: z.int32(),
    pricePercentByWeight: z.int32(),
    timeCost: z.string(),
    weightEnd: z.int32(),
    weightStart: z.int32(),
    zipCodeEnd: z.string(),
    zipCodeStart: z.string(),
  })
  .meta({
    examples: [
      {
        absoluteMoneyCost: '1.00',
        country: 'BRA',
        maxVolume: 1000000000,
        operationType: 1,
        polygon: '',
        pricePercent: 0,
        pricePercentByWeight: 0,
        timeCost: '2.00:00:00',
        weightEnd: 1000,
        weightStart: 1,
        zipCodeEnd: '99999999',
        zipCodeStart: '0',
      },
    ],
  })
  .meta({ ref: 'CreateUpdateFreightValuesRequest' })

export type CreateUpdateFreightValuesRequest = z.infer<
  typeof CreateUpdateFreightValuesRequestSchema
>

export const CreateUpdateHolidayRequestSchema = z
  .object({ name: z.string(), startDate: z.string() })
  .meta({ examples: [{ name: 'Natal', startDate: '2016-12-25' }] })
  .meta({ ref: 'CreateUpdateHolidayRequest' })

export type CreateUpdateHolidayRequest = z.infer<typeof CreateUpdateHolidayRequestSchema>

export const CreateUpdatePolygonRequestSchema = z
  .object({ geoShape: z.object({ coordinates: z.array(z.array(z.number())) }), name: z.string() })
  .meta({ ref: 'CreateUpdatePolygonRequest' })

export type CreateUpdatePolygonRequest = z.infer<typeof CreateUpdatePolygonRequestSchema>

export const CreateUpdateRequestSchema = z
  .object({
    address: z
      .object({
        city: z.string(),
        complement: z.string(),
        country: z
          .object({ acronym: z.string(), name: z.string() })
          .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
        location: z
          .object({ latitude: z.number(), longitude: z.number() })
          .meta({ examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }] }),
        neighborhood: z.string(),
        number: z.string(),
        postalCode: z.string(),
        reference: z.string().nullable(),
        state: z.string(),
        street: z.string(),
      })
      .meta({
        examples: [
          {
            city: 'Rio de Janeiro',
            complement: '',
            country: { acronym: 'BRA', name: 'Brazil' },
            location: { latitude: -22.974477767944336, longitude: -43.18672561645508 },
            neighborhood: 'Copacabana',
            number: '',
            postalCode: '22070002',
            reference: null,
            state: 'RJ',
            street: 'Avenida Atl├óntica',
          },
        ],
      }),
    businessHours: z
      .array(
        z
          .object({ closingTime: z.string(), dayOfWeek: z.int32(), openingTime: z.string() })
          .meta({ examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }] }),
      )
      .meta({ description: '' }),
    description: z.string(),
    formatted_address: z.string(),
    id: z.string(),
    instructions: z.string(),
    isActive: z.boolean(),
    name: z.string(),
    tagsLabel: z.array(z.string()).meta({ description: '' }),
  })
  .meta({
    examples: [
      {
        address: {
          city: 'Rio de Janeiro',
          complement: '',
          country: { acronym: 'BRA', name: 'Brazil' },
          location: { latitude: -22.974477767944336, longitude: -43.18672561645508 },
          neighborhood: 'Copacabana',
          number: '',
          postalCode: '22070002',
          reference: null,
          state: 'RJ',
          street: 'Avenida Atl├óntica',
        },
        businessHours: [
          { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
          { closingTime: '20:00:00', dayOfWeek: 2, openingTime: '08:00:00' },
          { closingTime: '20:00:00', dayOfWeek: 3, openingTime: '08:00:00' },
          { closingTime: '20:00:00', dayOfWeek: 4, openingTime: '08:00:00' },
          { closingTime: '20:00:00', dayOfWeek: 5, openingTime: '08:00:00' },
        ],
        description: '',
        formatted_address: 'undefined',
        id: '1a227d3',
        instructions: 'Obrigat├│rio apresentar documento de identifica├º├úo',
        isActive: true,
        name: 'Loja Copacabana',
        tagsLabel: ['zonasul', 'rio de janeiro'],
      },
    ],
  })
  .meta({ ref: 'CreateUpdateRequest' })

export type CreateUpdateRequest = z.infer<typeof CreateUpdateRequestSchema>

export const CreateUpdateWarehouseRequestSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    warehouseDocks: z
      .array(
        z
          .object({
            cost: z.string(),
            costToDisplay: z.string(),
            dockId: z.string(),
            name: z.string(),
            time: z.string(),
            translateDays: z.string(),
          })
          .meta({
            examples: [
              {
                cost: '5.00',
                costToDisplay: '5,00',
                dockId: '1a8bce3',
                name: 'Centro de Distribui├º├úo Principal',
                time: '3.00:00:00',
                translateDays: 'dias',
              },
            ],
          }),
      )
      .meta({ description: '' }),
  })
  .meta({
    examples: [
      {
        id: '15bfc76',
        name: 'Estoque Principal',
        warehouseDocks: [
          {
            cost: '5.00',
            costToDisplay: '5,00',
            dockId: '1a8bce3',
            name: 'Centro de Distribui├º├úo Principal',
            time: '3.00:00:00',
            translateDays: 'dias',
          },
        ],
      },
    ],
  })
  .meta({ ref: 'CreateUpdateWarehouseRequest' })

export type CreateUpdateWarehouseRequest = z.infer<typeof CreateUpdateWarehouseRequestSchema>

export const DayOfWeekForDeliverySchema = z
  .object({
    dayOfWeek: z.int32(),
    deliveryRanges: z
      .array(
        z
          .object({ endTime: z.string(), listPrice: z.int32(), startTime: z.string() })
          .meta({ examples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }] }),
      )
      .meta({ description: '' }),
  })
  .meta({
    examples: [
      {
        dayOfWeek: 0,
        deliveryRanges: [
          { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
          { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
        ],
      },
    ],
  })
  .meta({ ref: 'DayOfWeekForDelivery' })

export type DayOfWeekForDelivery = z.infer<typeof DayOfWeekForDeliverySchema>

export const DayOfWeekForDelivery1Schema = z
  .object({
    dayOfWeek: z.int32(),
    deliveryRanges: z
      .array(
        z
          .object({ endTime: z.string(), listPrice: z.number(), startTime: z.string() })
          .meta({ examples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }] }),
      )
      .meta({ description: '' }),
  })
  .meta({
    examples: [
      {
        dayOfWeek: 0,
        deliveryRanges: [
          { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
          { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
        ],
      },
    ],
  })
  .meta({ ref: 'DayOfWeekForDelivery1' })

export type DayOfWeekForDelivery1 = z.infer<typeof DayOfWeekForDelivery1Schema>

export const DeliveryItemOptionSchema = z
  .object({
    aditionalTimeBlockedDays: z.string(),
    deliveryWindows: z.array(z.string()).meta({ description: '' }),
    dockId: z.string(),
    dockTime: z.string(),
    item: z
      .object({
        additionalHandlingTime: z.string(),
        dimension: z
          .object({ height: z.int32(), length: z.int32(), weight: z.int32(), width: z.int32() })
          .meta({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
        groupItemId: z.string().nullable(),
        id: z.string(),
        kitItem: z.array(z.string()).meta({ description: '' }),
        price: z.int32(),
        quantity: z.int32(),
      })
      .meta({
        examples: [
          {
            additionalHandlingTime: '00:00:00',
            dimension: { height: 1, length: 1, weight: 150, width: 1 },
            groupItemId: null,
            id: '2390059',
            kitItem: [],
            price: 0,
            quantity: 1,
          },
        ],
      }),
    listPrice: z.number(),
    location: z
      .object({
        country: z.string(),
        inStore: z
          .object({ IsCheckedIn: z.boolean(), StoreId: z.string().nullable() })
          .meta({ examples: [{ IsCheckedIn: false, StoreId: null }] }),
        zipCode: z.string(),
      })
      .meta({
        examples: [
          { country: 'BRA', inStore: { IsCheckedIn: false, StoreId: null }, zipCode: '22220070' },
        ],
      }),
    promotionalPrice: z.number(),
    slaType: z.string(),
    slaTypeName: z.string(),
    timeToDockPlusDockTime: z.string(),
    totalTime: z.string(),
    transitTime: z.string(),
    wareHouseId: z.string().nullable(),
  })
  .meta({
    examples: [
      {
        aditionalTimeBlockedDays: '00:00:00',
        deliveryWindows: [],
        dockId: '1a8bce3',
        dockTime: '00:00:00',
        item: {
          additionalHandlingTime: '00:00:00',
          dimension: { height: 1, length: 1, weight: 150, width: 1 },
          groupItemId: null,
          id: '2390059',
          kitItem: [],
          price: 0,
          quantity: 1,
        },
        listPrice: 10.5,
        location: {
          country: 'BRA',
          inStore: { IsCheckedIn: false, StoreId: null },
          zipCode: '22220070',
        },
        promotionalPrice: 10.5,
        slaType: 'Expressa',
        slaTypeName: 'Expressa',
        timeToDockPlusDockTime: '1.00:00:00',
        totalTime: '3.00:00:00',
        transitTime: '2.00:00:00',
        wareHouseId: null,
      },
    ],
  })
  .meta({ ref: 'DeliveryItemOption' })

export type DeliveryItemOption = z.infer<typeof DeliveryItemOptionSchema>

export const DeliveryRangeSchema = z
  .object({ endTime: z.string(), listPrice: z.int32(), startTime: z.string() })
  .meta({ examples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }] })
  .meta({ ref: 'DeliveryRange' })

export type DeliveryRange = z.infer<typeof DeliveryRangeSchema>

export const DeliveryRange1Schema = z
  .object({ endTime: z.string(), listPrice: z.number(), startTime: z.string() })
  .meta({ examples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }] })
  .meta({ ref: 'DeliveryRange1' })

export type DeliveryRange1 = z.infer<typeof DeliveryRange1Schema>

export const DeliveryWindowSchema = z
  .object({
    endDateUtc: z.string().exactOptional(),
    listPrice: z.number().exactOptional(),
    startDateUtc: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        endDateUtc: '2016-04-20T12:00:00+00:00',
        listPrice: 10,
        startDateUtc: '2016-04-20T08:00:00+00:00',
      },
    ],
  })
  .meta({ ref: 'DeliveryWindow' })

export type DeliveryWindow = z.infer<typeof DeliveryWindowSchema>

export const DimensionSchema = z
  .object({ height: z.int32(), length: z.int32(), weight: z.int32(), width: z.int32() })
  .meta({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] })
  .meta({ ref: 'Dimension' })

export type Dimension = z.infer<typeof DimensionSchema>

export const Dimension1Schema = z
  .object({
    height: z.number(),
    length: z.number(),
    maxSumDimension: z.number(),
    weight: z.number(),
    width: z.number(),
  })
  .meta({ examples: [{ height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 }] })
  .meta({ ref: 'Dimension1' })

export type Dimension1 = z.infer<typeof Dimension1Schema>

export const ErrorSchema = z
  .object({ code: z.string(), message: z.string() })
  .meta({ examples: [{ code: '429', message: 'Too many active reservation!' }] })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorbytoomanyactivereservationsSchema = z
  .object({
    error: z
      .object({ code: z.string(), message: z.string() })
      .meta({ examples: [{ code: '429', message: 'Too many active reservation!' }] }),
  })
  .meta({ examples: [{ error: { code: '429', message: 'Too many active reservation!' } }] })
  .meta({ ref: 'Errorbytoomanyactivereservations' })

export type Errorbytoomanyactivereservations = z.infer<
  typeof ErrorbytoomanyactivereservationsSchema
>

export const GeoShapeSchema = z
  .object({ coordinates: z.array(z.array(z.number())) })
  .meta({ ref: 'GeoShape' })

export type GeoShape = z.infer<typeof GeoShapeSchema>

export const GetByIdSchema = z
  .object({
    address: z
      .object({
        city: z.string(),
        complement: z.string(),
        country: z
          .object({ acronym: z.string(), name: z.string() })
          .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
        location: z
          .object({ latitude: z.number(), longitude: z.number() })
          .meta({ examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }] }),
        neighborhood: z.string(),
        number: z.string(),
        postalCode: z.string(),
        state: z.string(),
        street: z.string(),
      })
      .meta({
        examples: [
          {
            city: 'Rio de Janeiro',
            complement: '',
            country: { acronym: 'BRA', name: 'Brazil' },
            location: { latitude: -22.92860984802246, longitude: -22.92860984802246 },
            neighborhood: 'Catete',
            number: '',
            postalCode: '22220070',
            state: 'RJ',
            street: 'Rua Artur Bernardes',
          },
        ],
      }),
    businessHours: z
      .array(
        z
          .object({ closingTime: z.string(), dayOfWeek: z.int32(), openingTime: z.string() })
          .meta({ examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }] }),
      )
      .meta({ description: '' }),
    description: z.string(),
    formatted_address: z.string(),
    id: z.string(),
    instructions: z.string(),
    isActive: z.boolean(),
    name: z.string(),
    warehouseId: z.string().nullable(),
  })
  .meta({
    examples: [
      {
        address: {
          city: 'Rio de Janeiro',
          complement: '',
          country: { acronym: 'BRA', name: 'Brazil' },
          location: { latitude: -22.92860984802246, longitude: -22.92860984802246 },
          neighborhood: 'Catete',
          number: '',
          postalCode: '22220070',
          state: 'RJ',
          street: 'Rua Artur Bernardes',
        },
        businessHours: [{ closingTime: '21:00:00', dayOfWeek: 0, openingTime: '11:00:00' }],
        description: 'Loja Barra da Tijuca',
        formatted_address: 'undefined',
        id: '12345',
        instructions: 'Loja Barra da Tijuca',
        isActive: true,
        name: 'Loja Barra da Tijuca',
        warehouseId: null,
      },
    ],
  })
  .meta({ ref: 'GetById' })

export type GetById = z.infer<typeof GetByIdSchema>

export const InStoreSchema = z
  .object({ IsCheckedIn: z.boolean(), StoreId: z.string().nullable() })
  .meta({ examples: [{ IsCheckedIn: false, StoreId: null }] })
  .meta({ ref: 'InStore' })

export type InStore = z.infer<typeof InStoreSchema>

export const InStore1Schema = z
  .object({ IsCheckedIn: z.boolean(), StoreId: z.string() })
  .meta({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] })
  .meta({ ref: 'InStore1' })

export type InStore1 = z.infer<typeof InStore1Schema>

export const ItemSchema = z
  .object({
    additionalHandlingTime: z.string(),
    dimension: z
      .object({ height: z.int32(), length: z.int32(), weight: z.int32(), width: z.int32() })
      .meta({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
    groupItemId: z.string().nullable(),
    id: z.string(),
    kitItem: z.array(z.string()).meta({ description: '' }),
    price: z.int32(),
    quantity: z.int32(),
  })
  .meta({
    examples: [
      {
        additionalHandlingTime: '00:00:00',
        dimension: { height: 1, length: 1, weight: 150, width: 1 },
        groupItemId: null,
        id: '2390059',
        kitItem: [],
        price: 0,
        quantity: 1,
      },
    ],
  })
  .meta({ ref: 'Item' })

export type Item = z.infer<typeof ItemSchema>

export const Item1Schema = z
  .object({
    additionalHandlingTime: z.string(),
    dimension: z
      .object({
        height: z.number(),
        length: z.number(),
        maxSumDimension: z.number(),
        weight: z.number(),
        width: z.number(),
      })
      .meta({ examples: [{ height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 }] }),
    groupItemId: z.string().nullable(),
    id: z.string(),
    kitItem: z.array(z.string()).meta({ description: '' }),
    modal: z.string().nullable(),
    price: z.number(),
    quantity: z.int32(),
    unlimitedQuantity: z.boolean(),
  })
  .meta({
    examples: [
      {
        additionalHandlingTime: '00:00:00',
        dimension: { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
        groupItemId: null,
        id: '2390059',
        kitItem: [],
        modal: null,
        price: 0,
        quantity: 1,
        unlimitedQuantity: false,
      },
    ],
  })
  .meta({ ref: 'Item1' })

export type Item1 = z.infer<typeof Item1Schema>

export const Item3Schema = z
  .object({
    additionalHandlingTime: z.string(),
    dimension: z
      .object({ height: z.int32(), length: z.int32(), weight: z.int32(), width: z.int32() })
      .meta({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
    groupItemId: z.string().nullable(),
    id: z.string(),
    kitItem: z
      .array(
        z
          .object({
            additionalHandlingTime: z.string(),
            dimension: z
              .object({ height: z.int32(), length: z.int32(), weight: z.int32(), width: z.int32() })
              .meta({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
            groupItemId: z.string().nullable(),
            id: z.string(),
            kitItem: z.array(z.string()).meta({ description: '' }),
            price: z.int32(),
            quantity: z.int32(),
          })
          .meta({
            examples: [
              {
                additionalHandlingTime: '00:00:00',
                dimension: { height: 5, length: 17, weight: 150, width: 17 },
                groupItemId: null,
                id: '2000042',
                kitItem: [],
                price: 0,
                quantity: 1,
              },
            ],
          }),
      )
      .meta({ description: '' }),
    price: z.int32(),
    quantity: z.int32(),
  })
  .meta({
    examples: [
      {
        additionalHandlingTime: '00:00:00',
        dimension: { height: 5, length: 17, weight: 150, width: 17 },
        groupItemId: null,
        id: '1',
        kitItem: [
          {
            additionalHandlingTime: '00:00:00',
            dimension: { height: 5, length: 17, weight: 150, width: 17 },
            groupItemId: null,
            id: '2000042',
            kitItem: [],
            price: 0,
            quantity: 1,
          },
          {
            additionalHandlingTime: '00:00:00',
            dimension: { height: 5, length: 17, weight: 150, width: 17 },
            groupItemId: null,
            id: '2390059',
            kitItem: [],
            price: 0,
            quantity: 1,
          },
        ],
        price: 0,
        quantity: 1,
      },
    ],
  })
  .meta({ ref: 'Item3' })

export type Item3 = z.infer<typeof Item3Schema>

export const KitItemSchema = z
  .object({
    additionalHandlingTime: z.string(),
    dimension: z
      .object({ height: z.int32(), length: z.int32(), weight: z.int32(), width: z.int32() })
      .meta({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
    groupItemId: z.string().nullable(),
    id: z.string(),
    kitItem: z.array(z.string()).meta({ description: '' }),
    price: z.int32(),
    quantity: z.int32(),
  })
  .meta({
    examples: [
      {
        additionalHandlingTime: '00:00:00',
        dimension: { height: 5, length: 17, weight: 150, width: 17 },
        groupItemId: null,
        id: '2000042',
        kitItem: [],
        price: 0,
        quantity: 1,
      },
    ],
  })
  .meta({ ref: 'KitItem' })

export type KitItem = z.infer<typeof KitItemSchema>

export const ListAllAarehousesSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    warehouseDocks: z
      .array(
        z
          .object({ cost: z.number(), dockId: z.string(), time: z.string() })
          .meta({ examples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }] }),
      )
      .meta({ description: '' }),
  })
  .meta({
    examples: [
      {
        id: '1937054',
        name: 'Estoque A',
        warehouseDocks: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
      },
    ],
  })
  .meta({ ref: 'ListAllAarehouses' })

export type ListAllAarehouses = z.infer<typeof ListAllAarehousesSchema>

export const ListAllDocksSchema = z
  .object({
    dockTimeFake: z.string(),
    freightTableIds: z.array(z.string()).meta({ description: '' }),
    id: z.string(),
    name: z.string(),
    pickupStoreInfo: z
      .object({
        additionalInfo: z.string().nullable(),
        address: z.string().nullable(),
        dockId: z.string().nullable(),
        friendlyName: z.string().nullable(),
        isPickupStore: z.boolean(),
        storeId: z.string().nullable(),
      })
      .meta({
        examples: [
          {
            additionalInfo: null,
            address: null,
            dockId: null,
            friendlyName: null,
            isPickupStore: false,
            storeId: null,
          },
        ],
      }),
    priority: z.int32(),
    salesChannel: z.string().nullable(),
    salesChannels: z.array(z.string()).meta({ description: '' }),
    timeFakeOverhead: z.string(),
    wmsEndPoint: z.string(),
  })
  .meta({
    examples: [
      {
        dockTimeFake: '1.00:00:00',
        freightTableIds: ['11cc4b6', 'teste1', '186a2a6', '1962962', '173a63f'],
        id: '1a8bce3',
        name: 'Centro de Distribui├º├úo Principal',
        pickupStoreInfo: {
          additionalInfo: null,
          address: null,
          dockId: null,
          friendlyName: null,
          isPickupStore: false,
          storeId: null,
        },
        priority: 0,
        salesChannel: null,
        salesChannels: ['1', '2'],
        timeFakeOverhead: '00:00:00',
        wmsEndPoint: '',
      },
    ],
  })
  .meta({ ref: 'ListAllDocks' })

export type ListAllDocks = z.infer<typeof ListAllDocksSchema>

export const ListFreightValuesSchema = z
  .object({
    absoluteMoneyCost: z.number(),
    country: z.string(),
    maxVolume: z.number(),
    minimumValueInsurance: z.number(),
    operationType: z.int32(),
    polygon: z.string(),
    pricePercent: z.number(),
    pricePercentByWeight: z.number(),
    restrictedFreights: z.array(z.string()).meta({ description: '' }),
    timeCost: z.string(),
    weightEnd: z.number(),
    weightStart: z.number(),
    zipCodeEnd: z.string(),
    zipCodeStart: z.string(),
  })
  .meta({
    examples: [
      {
        absoluteMoneyCost: 1,
        country: 'BRA',
        maxVolume: 1000000000,
        minimumValueInsurance: 0,
        operationType: 0,
        polygon: '',
        pricePercent: 0,
        pricePercentByWeight: 0,
        restrictedFreights: [],
        timeCost: '2.00:00:00',
        weightEnd: 1000,
        weightStart: 1,
        zipCodeEnd: '99999999',
        zipCodeStart: '0',
      },
    ],
  })
  .meta({ ref: 'ListFreightValues' })

export type ListFreightValues = z.infer<typeof ListFreightValuesSchema>

export const ListInventoryBySKUSchema = z
  .object({
    balance: z
      .array(
        z
          .object({
            hasUnlimitedQuantity: z.boolean(),
            reservedQuantity: z.int32(),
            totalQuantity: z.int32(),
            warehouseId: z.string(),
            warehouseName: z.string(),
          })
          .meta({
            examples: [
              {
                hasUnlimitedQuantity: false,
                reservedQuantity: 9,
                totalQuantity: 101,
                warehouseId: '1937054',
                warehouseName: 'Estoque A',
              },
            ],
          }),
      )
      .meta({ description: '' }),
    skuId: z.string(),
  })
  .meta({
    examples: [
      {
        balance: [
          {
            hasUnlimitedQuantity: false,
            reservedQuantity: 9,
            totalQuantity: 101,
            warehouseId: '1937054',
            warehouseName: 'Estoque A',
          },
          {
            hasUnlimitedQuantity: false,
            reservedQuantity: 0,
            totalQuantity: 100,
            warehouseId: 'avl',
            warehouseName: 'Estoque InStore',
          },
          {
            hasUnlimitedQuantity: false,
            reservedQuantity: 0,
            totalQuantity: 100,
            warehouseId: '1448dc2',
            warehouseName: 'Estoque C',
          },
          {
            hasUnlimitedQuantity: false,
            reservedQuantity: 0,
            totalQuantity: 100,
            warehouseId: '140ac66',
            warehouseName: 'Estoque B',
          },
          {
            hasUnlimitedQuantity: false,
            reservedQuantity: 0,
            totalQuantity: 100,
            warehouseId: 'pickuppoint',
            warehouseName: 'PickupPoint',
          },
          {
            hasUnlimitedQuantity: false,
            reservedQuantity: 0,
            totalQuantity: 200,
            warehouseId: 'pickuppoint_2',
            warehouseName: 'PickupPoint 2',
          },
          {
            hasUnlimitedQuantity: false,
            reservedQuantity: 0,
            totalQuantity: 1011,
            warehouseId: '15bfc76',
            warehouseName: 'Estoque Principal',
          },
        ],
        skuId: '2390059',
      },
    ],
  })
  .meta({ ref: 'ListInventoryBySKU' })

export type ListInventoryBySKU = z.infer<typeof ListInventoryBySKUSchema>

export const ListReservationByWarehouseAndSKUSchema = z
  .object({
    aditionalTimeBlockedDays: z.string(),
    availabilityQuantity: z.int32(),
    carrierSchedule: z.array(z.string()).meta({ description: '' }),
    coordinates: z.string().nullable(),
    deliveryOnWeekends: z.boolean(),
    deliveryWindows: z
      .array(
        z
          .object({
            endDateUtc: z.string().exactOptional(),
            listPrice: z.number().exactOptional(),
            startDateUtc: z.string().exactOptional(),
          })
          .meta({
            examples: [
              {
                endDateUtc: '2016-04-20T12:00:00+00:00',
                listPrice: 10,
                startDateUtc: '2016-04-20T08:00:00+00:00',
              },
            ],
          }),
      )
      .meta({ description: '' }),
    dockId: z.string(),
    dockTime: z.string(),
    freightTableId: z.string(),
    freightTableName: z.string(),
    itemId: z.string(),
    listPrice: z.number(),
    location: z
      .object({
        country: z.string(),
        deliveryPointId: z.string().nullable(),
        inStore: z
          .object({ IsCheckedIn: z.boolean(), StoreId: z.string() })
          .meta({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
        point: z.string().nullable(),
        zipCode: z.string(),
      })
      .meta({
        examples: [
          {
            country: 'BRA',
            deliveryPointId: null,
            inStore: { IsCheckedIn: false, StoreId: '180082' },
            point: null,
            zipCode: '22220070',
          },
        ],
      }),
    pickupStoreInfo: z.string().nullable(),
    quantity: z.int32(),
    restrictedFreight: z.string().nullable(),
    salesChannel: z.string(),
    slaType: z.string(),
    slaTypeName: z.string(),
    timeToDockPlusDockTime: z.string(),
    totalTime: z.string(),
    transitTime: z.string(),
    wareHouseId: z.string(),
  })
  .meta({
    examples: [
      {
        aditionalTimeBlockedDays: '00:00:00',
        availabilityQuantity: 500,
        carrierSchedule: [],
        coordinates: null,
        deliveryOnWeekends: false,
        deliveryWindows: [
          {
            endDateUtc: '2016-04-20T12:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-20T08:00:00+00:00',
          },
          {
            endDateUtc: '2016-04-20T18:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-20T12:01:00+00:00',
          },
          {
            endDateUtc: '2016-04-21T12:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-21T08:00:00+00:00',
          },
          {
            endDateUtc: '2016-04-21T18:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-21T12:01:00+00:00',
          },
          {
            endDateUtc: '2016-04-22T12:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-22T08:00:00+00:00',
          },
          {
            endDateUtc: '2016-04-22T18:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-22T12:01:00+00:00',
          },
          {
            endDateUtc: '2016-04-23T12:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-23T08:00:00+00:00',
          },
          {
            endDateUtc: '2016-04-23T18:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-23T12:01:00+00:00',
          },
          {
            endDateUtc: '2016-04-24T12:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-24T08:00:00+00:00',
          },
          {
            endDateUtc: '2016-04-24T18:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-24T12:01:00+00:00',
          },
          {
            endDateUtc: '2016-04-25T12:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-25T08:00:00+00:00',
          },
          {
            endDateUtc: '2016-04-25T18:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-25T12:01:00+00:00',
          },
          {
            endDateUtc: '2016-04-26T12:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-26T08:00:00+00:00',
          },
          {
            endDateUtc: '2016-04-26T18:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-26T12:01:00+00:00',
          },
        ],
        dockId: '1_1_1',
        dockTime: '00:00:00',
        freightTableId: 'teste1',
        freightTableName: 'Entrega Agendada',
        itemId: '2389945',
        listPrice: 5.25,
        location: {
          country: 'BRA',
          deliveryPointId: null,
          inStore: { IsCheckedIn: false, StoreId: '180082' },
          point: null,
          zipCode: '22220070',
        },
        pickupStoreInfo: null,
        quantity: 1,
        restrictedFreight: null,
        salesChannel: '1',
        slaType: 'Entrega Agendada',
        slaTypeName: 'Entrega Agendada',
        timeToDockPlusDockTime: '1.00:00:00',
        totalTime: '3.00:00:00',
        transitTime: '2.00:00:00',
        wareHouseId: '1937054',
      },
    ],
  })
  .meta({ ref: 'ListReservationByWarehouseAndSKU' })

export type ListReservationByWarehouseAndSKU = z.infer<
  typeof ListReservationByWarehouseAndSKUSchema
>

export const LocationSchema = z
  .object({
    country: z.string(),
    inStore: z
      .object({ IsCheckedIn: z.boolean(), StoreId: z.string().nullable() })
      .meta({ examples: [{ IsCheckedIn: false, StoreId: null }] }),
    zipCode: z.string(),
  })
  .meta({
    examples: [
      { country: 'BRA', inStore: { IsCheckedIn: false, StoreId: null }, zipCode: '22220070' },
    ],
  })
  .meta({ ref: 'Location' })

export type Location = z.infer<typeof LocationSchema>

export const Location1Schema = z
  .object({
    country: z.string(),
    deliveryPointId: z.string().nullable(),
    inStore: z
      .object({ IsCheckedIn: z.boolean(), StoreId: z.string() })
      .meta({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
    point: z.string().nullable(),
    zipCode: z.string(),
  })
  .meta({
    examples: [
      {
        country: 'BRA',
        deliveryPointId: null,
        inStore: { IsCheckedIn: false, StoreId: '180082' },
        point: null,
        zipCode: '22220070',
      },
    ],
  })
  .meta({ ref: 'Location1' })

export type Location1 = z.infer<typeof Location1Schema>

export const Location3Schema = z
  .object({
    country: z.string(),
    point: z.array(z.number()).meta({ description: '' }),
    zipCode: z.string(),
  })
  .meta({
    examples: [{ country: 'BRA', point: [-43.32475950000003, -22.9999575], zipCode: '22780084' }],
  })
  .meta({ ref: 'Location3' })

export type Location3 = z.infer<typeof Location3Schema>

export const Location5Schema = z
  .object({ latitude: z.number(), longitude: z.number() })
  .meta({ examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }] })
  .meta({ ref: 'Location5' })

export type Location5 = z.infer<typeof Location5Schema>

export const MaxDimensionSchema = z
  .object({
    height: z.int32(),
    length: z.int32(),
    maxSumDimension: z.int32(),
    weight: z.int32(),
    width: z.int32(),
  })
  .meta({ examples: [{ height: 0, length: 0, maxSumDimension: 0, weight: 0, width: 0 }] })
  .meta({ ref: 'MaxDimension' })

export type MaxDimension = z.infer<typeof MaxDimensionSchema>

export const MaxDimension1Schema = z
  .object({
    height: z.string().nullable(),
    length: z.string().nullable(),
    maxSumDimension: z.string().nullable(),
  })
  .meta({ examples: [{ height: null, length: null, maxSumDimension: null }] })
  .meta({ ref: 'MaxDimension1' })

export type MaxDimension1 = z.infer<typeof MaxDimension1Schema>

export const MaxDimension2Schema = z
  .object({
    height: z.number(),
    length: z.number(),
    maxSumDimension: z.number(),
    weight: z.number(),
    width: z.number(),
  })
  .meta({ examples: [{ height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 }] })
  .meta({ ref: 'MaxDimension2' })

export type MaxDimension2 = z.infer<typeof MaxDimension2Schema>

export const PickupStoreInfoSchema = z
  .object({
    additionalInfo: z.string().nullable(),
    address: z
      .object({
        city: z.string(),
        complement: z.string(),
        coordinates: z.string().nullable(),
        country: z
          .object({ acronym: z.string(), name: z.string() })
          .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
        neighborhood: z.string(),
        number: z.string(),
        postalCode: z.string(),
        state: z.string(),
        street: z.string(),
      })
      .meta({
        examples: [
          {
            city: 'Rio de Janeiro',
            complement: '',
            coordinates: null,
            country: { acronym: 'BRA', name: 'Brazil' },
            neighborhood: 'Catete',
            number: '100',
            postalCode: '22220070',
            state: 'RJ',
            street: 'Artur Bernardes Street',
          },
        ],
      }),
    dockId: z.string().nullable(),
    friendlyName: z.string().nullable(),
    isPickupStore: z.boolean(),
    storeId: z.string().nullable(),
  })
  .meta({
    examples: [
      {
        additionalInfo: null,
        address: {
          city: 'Rio de Janeiro',
          complement: '',
          coordinates: null,
          country: { acronym: 'BRA', name: 'Brazil' },
          neighborhood: 'Catete',
          number: '100',
          postalCode: '22220070',
          state: 'RJ',
          street: 'Artur Bernardes Street',
        },
        dockId: null,
        friendlyName: null,
        isPickupStore: false,
        storeId: null,
      },
    ],
  })
  .meta({ ref: 'PickupStoreInfo' })

export type PickupStoreInfo = z.infer<typeof PickupStoreInfoSchema>

export const PickupStoreInfo1Schema = z
  .object({
    additionalInfo: z.string().nullable(),
    address: z.string().nullable(),
    dockId: z.string().nullable(),
    friendlyName: z.string().nullable(),
    isPickupStore: z.boolean(),
    storeId: z.string().nullable(),
  })
  .meta({
    examples: [
      {
        additionalInfo: null,
        address: null,
        dockId: null,
        friendlyName: null,
        isPickupStore: false,
        storeId: null,
      },
    ],
  })
  .meta({ ref: 'PickupStoreInfo1' })

export type PickupStoreInfo1 = z.infer<typeof PickupStoreInfo1Schema>

export const SlaRequestSchema = z
  .object({
    deliveryWindows: z.string().nullable(),
    dockId: z.string(),
    dockTime: z.string(),
    freightTableId: z.string(),
    freightTableName: z.string(),
    item: z
      .object({
        additionalHandlingTime: z.string(),
        dimension: z
          .object({
            height: z.number(),
            length: z.number(),
            maxSumDimension: z.number(),
            weight: z.number(),
            width: z.number(),
          })
          .meta({
            examples: [{ height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 }],
          }),
        groupItemId: z.string().nullable(),
        id: z.string(),
        kitItem: z.array(z.string()).meta({ description: '' }),
        modal: z.string().nullable(),
        price: z.number(),
        quantity: z.int32(),
        unlimitedQuantity: z.boolean(),
      })
      .meta({
        examples: [
          {
            additionalHandlingTime: '00:00:00',
            dimension: { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
            groupItemId: null,
            id: '2390059',
            kitItem: [],
            modal: null,
            price: 0,
            quantity: 1,
            unlimitedQuantity: false,
          },
        ],
      }),
    listPrice: z.number(),
    location: z
      .object({
        country: z.string(),
        deliveryPointId: z.string().nullable(),
        inStore: z
          .object({ IsCheckedIn: z.boolean(), StoreId: z.string() })
          .meta({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
        point: z.string().nullable(),
        zipCode: z.string(),
      })
      .meta({
        examples: [
          {
            country: 'BRA',
            deliveryPointId: null,
            inStore: { IsCheckedIn: false, StoreId: '180082' },
            point: null,
            zipCode: '22220070',
          },
        ],
      }),
    pickupStoreInfo: z.string().nullable(),
    promotionalPrice: z.number(),
    slaType: z.string(),
    slaTypeName: z.string(),
    timeToDockPlusDockTime: z.string(),
    totalTime: z.string(),
    transitTime: z.string(),
    wareHouseId: z.string(),
    wmsEndPoint: z.string(),
  })
  .meta({
    examples: [
      {
        deliveryWindows: null,
        dockId: '1_1_1',
        dockTime: '00:00:00',
        freightTableId: '11cc4b6',
        freightTableName: 'Correios PAC',
        item: {
          additionalHandlingTime: '00:00:00',
          dimension: { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
          groupItemId: null,
          id: '2390059',
          kitItem: [],
          modal: null,
          price: 0,
          quantity: 1,
          unlimitedQuantity: false,
        },
        listPrice: 10.5,
        location: {
          country: 'BRA',
          deliveryPointId: null,
          inStore: { IsCheckedIn: false, StoreId: '180082' },
          point: null,
          zipCode: '22220070',
        },
        pickupStoreInfo: null,
        promotionalPrice: 10.5,
        slaType: 'Normal',
        slaTypeName: 'Normal',
        timeToDockPlusDockTime: '1.00:00:00',
        totalTime: '3.00:00:00',
        transitTime: '2.00:00:00',
        wareHouseId: '1937054',
        wmsEndPoint: '',
      },
    ],
  })
  .meta({ ref: 'SlaRequest' })

export type SlaRequest = z.infer<typeof SlaRequestSchema>

export const SuccessSchema = z
  .object({
    availableQuantity: z.int32(),
    dispatchedReservationsQuantity: z.int32(),
    isUnlimitedQuantity: z.boolean(),
    quantity: z.int32(),
    skuId: z.string(),
    totalReservedQuantity: z.int32(),
    warehouseId: z.string(),
  })
  .meta({
    examples: [
      {
        availableQuantity: 2147483634,
        dispatchedReservationsQuantity: 0,
        isUnlimitedQuantity: true,
        quantity: 2147483647,
        skuId: '19',
        totalReservedQuantity: 13,
        warehouseId: '1_1',
      },
    ],
  })
  .meta({ ref: 'Success' })

export type Success = z.infer<typeof SuccessSchema>

export const UpdateInventoryBySkuandWarehouseRequestSchema = z
  .object({
    dateUtcOnBalanceSystem: z.string().nullable(),
    quantity: z.int32(),
    unlimitedQuantity: z.boolean(),
  })
  .meta({ examples: [{ dateUtcOnBalanceSystem: null, quantity: 101, unlimitedQuantity: false }] })
  .meta({ ref: 'UpdateInventoryBySkuandWarehouseRequest' })

export type UpdateInventoryBySkuandWarehouseRequest = z.infer<
  typeof UpdateInventoryBySkuandWarehouseRequestSchema
>

export const WarehouseDockSchema = z
  .object({
    cost: z.string(),
    costToDisplay: z.string(),
    dockId: z.string(),
    name: z.string(),
    time: z.string(),
    translateDays: z.string(),
  })
  .meta({
    examples: [
      {
        cost: '5.00',
        costToDisplay: '5,00',
        dockId: '1a8bce3',
        name: 'Centro de Distribui├º├úo Principal',
        time: '3.00:00:00',
        translateDays: 'dias',
      },
    ],
  })
  .meta({ ref: 'WarehouseDock' })

export type WarehouseDock = z.infer<typeof WarehouseDockSchema>

export const WarehouseDock1Schema = z
  .object({ cost: z.number(), dockId: z.string(), time: z.string() })
  .meta({ examples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }] })
  .meta({ ref: 'WarehouseDock1' })

export type WarehouseDock1 = z.infer<typeof WarehouseDock1Schema>

export const AllcarrierSchema = z
  .object({
    carrierSchedule: z.array(z.string()).meta({ description: '' }),
    dayOfWeekBlockeds: z.array(z.string()).meta({ description: '' }),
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
                      .meta({ examples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }] }),
                  )
                  .meta({
                    description:
                      'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                  })
                  .exactOptional(),
                endTime: z
                  .string()
                  .meta({ description: 'End time for day of the week.', examples: ['12:30:00'] }),
                listPrice: z
                  .number()
                  .meta({ description: 'List price for day of the week.', examples: [0] }),
                startTime: z
                  .string()
                  .meta({ description: 'Start time for day of the week.', examples: ['11:00:00'] }),
              }),
            )
            .meta({ description: 'Reservation windows for scheduled delivery.' }),
        }),
      )
      .nullable()
      .meta({
        description:
          'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
      }),
    deliveryOnWeekends: z.boolean(),
    exclusiveToDeliveryPoints: z.boolean(),
    factorCubicWeight: z.number().nullable(),
    freightTableProcessStatus: z.int32(),
    freightTableValueError: z.string().nullable(),
    freightValue: z.array(z.string()).meta({ description: '' }),
    id: z.string(),
    isPolygon: z.boolean(),
    maxDimension: z
      .object({
        height: z.number(),
        length: z.number(),
        maxSumDimension: z.number(),
        weight: z.number(),
        width: z.number(),
      })
      .meta({
        examples: [{ height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 }],
      }),
    maxRangeDelivery: z.int32(),
    minimunCubicWeight: z.number(),
    modals: z.array(z.string()).meta({ description: '' }),
    name: z.string(),
    numberOfItemsPerShipment: z.string().nullable(),
    onlyItemsWithDefinedModal: z.boolean(),
    scheduledDelivery: z.boolean(),
    slaType: z.string(),
  })
  .meta({
    examples: [
      {
        carrierSchedule: [],
        dayOfWeekBlockeds: [],
        dayOfWeekForDelivery: null,
        deliveryOnWeekends: true,
        exclusiveToDeliveryPoints: false,
        factorCubicWeight: 0.0167,
        freightTableProcessStatus: 1,
        freightTableValueError: null,
        freightValue: [],
        id: '11cc4b6',
        isPolygon: false,
        maxDimension: { height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 },
        maxRangeDelivery: 0,
        minimunCubicWeight: 10000,
        modals: [],
        name: 'Correios PAC',
        numberOfItemsPerShipment: null,
        onlyItemsWithDefinedModal: false,
        scheduledDelivery: false,
        slaType: 'Normal',
      },
    ],
  })
  .meta({ ref: 'allcarrier' })

export type Allcarrier = z.infer<typeof AllcarrierSchema>

export const CarrierbyidSchema = z
  .object({
    carrierSchedule: z.array(z.string()).meta({ description: '' }),
    dayOfWeekBlockeds: z.array(z.string()).meta({ description: '' }),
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
                      .meta({ examples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }] }),
                  )
                  .meta({
                    description:
                      'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                  })
                  .exactOptional(),
                endTime: z
                  .string()
                  .meta({ description: 'End time for day of the week.', examples: ['12:30:00'] }),
                listPrice: z
                  .number()
                  .meta({ description: 'List price for day of the week.', examples: [0] }),
                startTime: z
                  .string()
                  .meta({ description: 'Start time for day of the week.', examples: ['11:00:00'] }),
              }),
            )
            .meta({ description: 'Reservation windows for scheduled delivery.' }),
        }),
      )
      .nullable()
      .meta({
        description:
          'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
      }),
    deliveryOnWeekends: z.boolean(),
    exclusiveToDeliveryPoints: z.boolean(),
    factorCubicWeight: z.number(),
    freightTableProcessStatus: z.int32(),
    freightTableValueError: z.string().nullable(),
    freightValue: z.array(z.string()).meta({ description: '' }),
    id: z.string(),
    isPolygon: z.boolean(),
    maxDimension: z
      .object({
        height: z.number(),
        length: z.number(),
        maxSumDimension: z.number(),
        weight: z.number(),
        width: z.number(),
      })
      .meta({
        examples: [{ height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 }],
      }),
    maxRangeDelivery: z.int32(),
    minimunCubicWeight: z.number(),
    modals: z.array(z.string()).meta({ description: '' }),
    name: z.string(),
    numberOfItemsPerShipment: z.string().nullable(),
    onlyItemsWithDefinedModal: z.boolean(),
    scheduledDelivery: z.boolean(),
    slaType: z.string(),
  })
  .meta({
    examples: [
      {
        carrierSchedule: [],
        dayOfWeekBlockeds: [],
        dayOfWeekForDelivery: null,
        deliveryOnWeekends: true,
        exclusiveToDeliveryPoints: false,
        factorCubicWeight: 0.0167,
        freightTableProcessStatus: 1,
        freightTableValueError: null,
        freightValue: [],
        id: '11cc4b6',
        isPolygon: false,
        maxDimension: { height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 },
        maxRangeDelivery: 0,
        minimunCubicWeight: 10000,
        modals: [],
        name: 'Correios PAC',
        numberOfItemsPerShipment: null,
        onlyItemsWithDefinedModal: false,
        scheduledDelivery: false,
        slaType: 'Normal',
      },
    ],
  })
  .meta({ ref: 'carrierbyid' })

export type Carrierbyid = z.infer<typeof CarrierbyidSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
