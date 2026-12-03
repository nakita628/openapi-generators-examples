import { defineHandler } from 'hono/factory'
import { Effect, Schema } from 'effect'

export const AddressSchema = Schema.Struct({
  city: Schema.String,
  complement: Schema.String,
  coordinates: Schema.NullOr(Schema.String),
  country: Schema.Struct({ acronym: Schema.String, name: Schema.String }).annotate({
    jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }],
  }),
  neighborhood: Schema.String,
  number: Schema.String,
  postalCode: Schema.String,
  state: Schema.String,
  street: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const Address1Schema = Schema.Struct({
  city: Schema.String,
  complement: Schema.String,
  coordinates: Schema.Array(Schema.Array(Schema.Number)),
  country: Schema.Struct({ acronym: Schema.String, name: Schema.String }).annotate({
    jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }],
  }),
  neighborhood: Schema.String,
  number: Schema.String,
  postalCode: Schema.String,
  state: Schema.String,
  street: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type Address1 = Schema.Schema.Type<typeof Address1Schema>

export const Address2Schema = Schema.Struct({
  city: Schema.String,
  complement: Schema.String,
  country: Schema.Struct({ acronym: Schema.String, name: Schema.String }).annotate({
    jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }],
  }),
  location: Schema.Struct({ latitude: Schema.Number, longitude: Schema.Number }).annotate({
    jsonSchemaExamples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
  }),
  neighborhood: Schema.String,
  number: Schema.String,
  postalCode: Schema.String,
  reference: Schema.NullOr(Schema.String),
  state: Schema.String,
  street: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type Address2 = Schema.Schema.Type<typeof Address2Schema>

export const Address4Schema = Schema.Struct({
  city: Schema.String,
  complement: Schema.String,
  country: Schema.Struct({ acronym: Schema.String, name: Schema.String }).annotate({
    jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }],
  }),
  location: Schema.Struct({ latitude: Schema.Number, longitude: Schema.Number }).annotate({
    jsonSchemaExamples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
  }),
  neighborhood: Schema.String,
  number: Schema.String,
  postalCode: Schema.String,
  state: Schema.String,
  street: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type Address4 = Schema.Schema.Type<typeof Address4Schema>

export const BalanceSchema = Schema.Struct({
  hasUnlimitedQuantity: Schema.Boolean,
  reservedQuantity: Schema.Number.check(Schema.isInt32()),
  totalQuantity: Schema.Number.check(Schema.isInt32()),
  warehouseId: Schema.String,
  warehouseName: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      hasUnlimitedQuantity: false,
      reservedQuantity: 9,
      totalQuantity: 101,
      warehouseId: '1937054',
      warehouseName: 'Estoque A',
    },
  ],
})

export type Balance = Schema.Schema.Type<typeof BalanceSchema>

export const BusinessHourSchema = Schema.Struct({
  closingTime: Schema.String,
  dayOfWeek: Schema.Number.check(Schema.isInt32()),
  openingTime: Schema.String,
}).annotate({
  jsonSchemaExamples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }],
})

export type BusinessHour = Schema.Schema.Type<typeof BusinessHourSchema>

export const CalculateSLARequestSchema = Schema.Struct({
  items: Schema.Array(
    Schema.Struct({
      additionalHandlingTime: Schema.String,
      dimension: Schema.Struct({
        height: Schema.Number.check(Schema.isInt32()),
        length: Schema.Number.check(Schema.isInt32()),
        weight: Schema.Number.check(Schema.isInt32()),
        width: Schema.Number.check(Schema.isInt32()),
      }).annotate({ jsonSchemaExamples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
      groupItemId: Schema.NullOr(Schema.String),
      id: Schema.String,
      kitItem: Schema.Array(
        Schema.Struct({
          additionalHandlingTime: Schema.String,
          dimension: Schema.Struct({
            height: Schema.Number.check(Schema.isInt32()),
            length: Schema.Number.check(Schema.isInt32()),
            weight: Schema.Number.check(Schema.isInt32()),
            width: Schema.Number.check(Schema.isInt32()),
          }).annotate({ jsonSchemaExamples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
          groupItemId: Schema.NullOr(Schema.String),
          id: Schema.String,
          kitItem: Schema.Array(Schema.String).annotate({ description: '' }),
          price: Schema.Number.check(Schema.isInt32()),
          quantity: Schema.Number.check(Schema.isInt32()),
        }).annotate({
          jsonSchemaExamples: [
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
      ).annotate({ description: '' }),
      price: Schema.Number.check(Schema.isInt32()),
      quantity: Schema.Number.check(Schema.isInt32()),
    }).annotate({
      jsonSchemaExamples: [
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
  ).annotate({ description: '' }),
  location: Schema.Struct({
    country: Schema.String,
    point: Schema.Array(Schema.Number).annotate({ description: '' }),
    zipCode: Schema.String,
  }).annotate({
    jsonSchemaExamples: [
      { country: 'BRA', point: [-43.32475950000003, -22.9999575], zipCode: '22780084' },
    ],
  }),
  salesChannel: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type CalculateSLARequest = Schema.Schema.Type<typeof CalculateSLARequestSchema>

export const CountrySchema = Schema.Struct({
  acronym: Schema.String,
  name: Schema.String,
}).annotate({ jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }] })

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const CreateReservationSchema = Schema.Struct({
  AuthorizedDateUtc: Schema.String,
  CanceledDateUtc: Schema.String,
  ConfirmedDateUtc: Schema.String,
  Errors: Schema.Array(Schema.String).annotate({ description: '' }),
  IsSucess: Schema.Boolean,
  LastUpdateDateUtc: Schema.String,
  LockId: Schema.String,
  MaximumConfirmationDateUtc: Schema.String,
  PickupPointItemOptions: Schema.NullOr(Schema.String),
  ReservationDateUtc: Schema.String,
  SalesChannel: Schema.String,
  SlaRequest: Schema.Array(
    Schema.Struct({
      deliveryWindows: Schema.NullOr(Schema.String),
      dockId: Schema.String,
      dockTime: Schema.String,
      freightTableId: Schema.String,
      freightTableName: Schema.String,
      item: Schema.Struct({
        additionalHandlingTime: Schema.String,
        dimension: Schema.Struct({
          height: Schema.Number,
          length: Schema.Number,
          maxSumDimension: Schema.Number,
          weight: Schema.Number,
          width: Schema.Number,
        }).annotate({
          jsonSchemaExamples: [
            { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
          ],
        }),
        groupItemId: Schema.NullOr(Schema.String),
        id: Schema.String,
        kitItem: Schema.Array(Schema.String).annotate({ description: '' }),
        modal: Schema.NullOr(Schema.String),
        price: Schema.Number,
        quantity: Schema.Number.check(Schema.isInt32()),
        unlimitedQuantity: Schema.Boolean,
      }).annotate({
        jsonSchemaExamples: [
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
      listPrice: Schema.Number,
      location: Schema.Struct({
        country: Schema.String,
        deliveryPointId: Schema.NullOr(Schema.String),
        inStore: Schema.Struct({ IsCheckedIn: Schema.Boolean, StoreId: Schema.String }).annotate({
          jsonSchemaExamples: [{ IsCheckedIn: false, StoreId: '180082' }],
        }),
        point: Schema.NullOr(Schema.String),
        zipCode: Schema.String,
      }).annotate({
        jsonSchemaExamples: [
          {
            country: 'BRA',
            deliveryPointId: null,
            inStore: { IsCheckedIn: false, StoreId: '180082' },
            point: null,
            zipCode: '22220070',
          },
        ],
      }),
      pickupStoreInfo: Schema.NullOr(Schema.String),
      promotionalPrice: Schema.Number,
      slaType: Schema.String,
      slaTypeName: Schema.String,
      timeToDockPlusDockTime: Schema.String,
      totalTime: Schema.String,
      transitTime: Schema.String,
      wareHouseId: Schema.String,
      wmsEndPoint: Schema.String,
    }).annotate({
      jsonSchemaExamples: [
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
  ).annotate({ description: '' }),
  Status: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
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

export type CreateReservation = Schema.Schema.Type<typeof CreateReservationSchema>

export const CreateReservationRequestSchema = Schema.Struct({
  autorizationExpirationTTL: Schema.String,
  deliveryItemOptions: Schema.Array(
    Schema.Struct({
      aditionalTimeBlockedDays: Schema.String,
      deliveryWindows: Schema.Array(Schema.String).annotate({ description: '' }),
      dockId: Schema.String,
      dockTime: Schema.String,
      item: Schema.Struct({
        additionalHandlingTime: Schema.String,
        dimension: Schema.Struct({
          height: Schema.Number.check(Schema.isInt32()),
          length: Schema.Number.check(Schema.isInt32()),
          weight: Schema.Number.check(Schema.isInt32()),
          width: Schema.Number.check(Schema.isInt32()),
        }).annotate({ jsonSchemaExamples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
        groupItemId: Schema.NullOr(Schema.String),
        id: Schema.String,
        kitItem: Schema.Array(Schema.String).annotate({ description: '' }),
        price: Schema.Number.check(Schema.isInt32()),
        quantity: Schema.Number.check(Schema.isInt32()),
      }).annotate({
        jsonSchemaExamples: [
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
      listPrice: Schema.Number,
      location: Schema.Struct({
        country: Schema.String,
        inStore: Schema.Struct({
          IsCheckedIn: Schema.Boolean,
          StoreId: Schema.NullOr(Schema.String),
        }).annotate({ jsonSchemaExamples: [{ IsCheckedIn: false, StoreId: null }] }),
        zipCode: Schema.String,
      }).annotate({
        jsonSchemaExamples: [
          { country: 'BRA', inStore: { IsCheckedIn: false, StoreId: null }, zipCode: '22220070' },
        ],
      }),
      promotionalPrice: Schema.Number,
      slaType: Schema.String,
      slaTypeName: Schema.String,
      timeToDockPlusDockTime: Schema.String,
      totalTime: Schema.String,
      transitTime: Schema.String,
      wareHouseId: Schema.NullOr(Schema.String),
    }).annotate({
      jsonSchemaExamples: [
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
  ).annotate({ description: '' }),
  lockId: Schema.NullOr(Schema.String),
  salesChannel: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type CreateReservationRequest = Schema.Schema.Type<typeof CreateReservationRequestSchema>

export const CreateUpdateSchema = Schema.Struct({
  address: Schema.Struct({
    city: Schema.String,
    complement: Schema.String,
    country: Schema.Struct({ acronym: Schema.String, name: Schema.String }).annotate({
      jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }],
    }),
    location: Schema.Struct({ latitude: Schema.Number, longitude: Schema.Number }).annotate({
      jsonSchemaExamples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
    }),
    neighborhood: Schema.String,
    number: Schema.String,
    postalCode: Schema.String,
    reference: Schema.NullOr(Schema.String),
    state: Schema.String,
    street: Schema.String,
  }).annotate({
    jsonSchemaExamples: [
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
  businessHours: Schema.Array(
    Schema.Struct({
      closingTime: Schema.String,
      dayOfWeek: Schema.Number.check(Schema.isInt32()),
      openingTime: Schema.String,
    }).annotate({
      jsonSchemaExamples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }],
    }),
  ).annotate({ description: '' }),
  description: Schema.String,
  formatted_address: Schema.String,
  id: Schema.String,
  instructions: Schema.String,
  isActive: Schema.Boolean,
  name: Schema.String,
  pickupHolidays: Schema.Array(Schema.String).annotate({ description: '' }),
  tagsLabel: Schema.Array(Schema.String).annotate({ description: '' }),
}).annotate({
  jsonSchemaExamples: [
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

export type CreateUpdate = Schema.Schema.Type<typeof CreateUpdateSchema>

export const CreateUpdateCarrierDeliveryWindowsRequestSchema = Schema.Struct({
  carrierSchedule: Schema.Array(Schema.String).annotate({ description: '' }),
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
  deliveryOnWeekends: Schema.Boolean,
  factorCubicWeight: Schema.NullOr(Schema.String),
  id: Schema.String,
  maxDimension: Schema.Struct({
    height: Schema.NullOr(Schema.String),
    length: Schema.NullOr(Schema.String),
    maxSumDimension: Schema.NullOr(Schema.String),
  }).annotate({ jsonSchemaExamples: [{ height: null, length: null, maxSumDimension: null }] }),
  maxRangeDelivery: Schema.Number.check(Schema.isInt32()),
  minimunCubicWeight: Schema.NullOr(Schema.String),
  modals: Schema.Array(Schema.String).annotate({ description: '' }),
  name: Schema.String,
  numberOfItemsPerShipment: Schema.NullOr(Schema.String),
  onlyItemsWithDefinedModal: Schema.Boolean,
  scheduledDelivery: Schema.Boolean,
  slaType: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type CreateUpdateCarrierDeliveryWindowsRequest = Schema.Schema.Type<
  typeof CreateUpdateCarrierDeliveryWindowsRequestSchema
>

export const CreateUpdateCarrierRequestSchema = Schema.Struct({
  carrierSchedule: Schema.Array(Schema.String).annotate({ description: '' }),
  dayOfWeekBlockeds: Schema.Array(Schema.String).annotate({ description: '' }),
  dayOfWeekForDelivery: Schema.NullOr(
    Schema.Array(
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
    ),
  ).annotate({
    description:
      'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
  }),
  deliveryOnWeekends: Schema.Boolean,
  exclusiveToDeliveryPoints: Schema.Boolean,
  factorCubicWeight: Schema.NullOr(Schema.String),
  freightTableProcessStatus: Schema.Number.check(Schema.isInt32()),
  freightTableValueError: Schema.NullOr(Schema.String),
  freightValue: Schema.Array(Schema.String).annotate({ description: '' }),
  id: Schema.String,
  isPolygon: Schema.Boolean,
  maxDimension: Schema.Struct({
    height: Schema.Number.check(Schema.isInt32()),
    length: Schema.Number.check(Schema.isInt32()),
    maxSumDimension: Schema.Number.check(Schema.isInt32()),
    weight: Schema.Number.check(Schema.isInt32()),
    width: Schema.Number.check(Schema.isInt32()),
  }).annotate({
    jsonSchemaExamples: [{ height: 0, length: 0, maxSumDimension: 0, weight: 0, width: 0 }],
  }),
  maxRangeDelivery: Schema.Number.check(Schema.isInt32()),
  minimunCubicWeight: Schema.Number.check(Schema.isInt32()),
  modals: Schema.Array(Schema.String).annotate({ description: '' }),
  name: Schema.String,
  numberOfItemsPerShipment: Schema.NullOr(Schema.String),
  onlyItemsWithDefinedModal: Schema.Boolean,
  scheduledDelivery: Schema.Boolean,
  slaType: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type CreateUpdateCarrierRequest = Schema.Schema.Type<typeof CreateUpdateCarrierRequestSchema>

export const CreateUpdateDockRequestSchema = Schema.Struct({
  address: Schema.Struct({
    city: Schema.String,
    complement: Schema.String,
    coordinates: Schema.Array(Schema.Array(Schema.Number)),
    country: Schema.Struct({ acronym: Schema.String, name: Schema.String }).annotate({
      jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }],
    }),
    neighborhood: Schema.String,
    number: Schema.String,
    postalCode: Schema.String,
    state: Schema.String,
    street: Schema.String,
  }).annotate({
    jsonSchemaExamples: [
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
  dockTimeFake: Schema.String,
  freightTableIds: Schema.Array(Schema.String).annotate({ description: '' }),
  id: Schema.String,
  name: Schema.String,
  pickupStoreInfo: Schema.Struct({
    additionalInfo: Schema.NullOr(Schema.String),
    address: Schema.Struct({
      city: Schema.String,
      complement: Schema.String,
      coordinates: Schema.NullOr(Schema.String),
      country: Schema.Struct({ acronym: Schema.String, name: Schema.String }).annotate({
        jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }],
      }),
      neighborhood: Schema.String,
      number: Schema.String,
      postalCode: Schema.String,
      state: Schema.String,
      street: Schema.String,
    }).annotate({
      jsonSchemaExamples: [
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
    dockId: Schema.NullOr(Schema.String),
    friendlyName: Schema.NullOr(Schema.String),
    isPickupStore: Schema.Boolean,
    storeId: Schema.NullOr(Schema.String),
  }).annotate({
    jsonSchemaExamples: [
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
  priority: Schema.Number.check(Schema.isInt32()),
  salesChannel: Schema.NullOr(Schema.String),
  salesChannels: Schema.Array(Schema.String).annotate({ description: '' }),
  timeFakeOverhead: Schema.String,
  wmsEndPoint: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type CreateUpdateDockRequest = Schema.Schema.Type<typeof CreateUpdateDockRequestSchema>

export const CreateUpdateFreightValuesRequestSchema = Schema.Struct({
  absoluteMoneyCost: Schema.String,
  country: Schema.String,
  maxVolume: Schema.Number.check(Schema.isInt32()),
  operationType: Schema.Number.check(Schema.isInt32()),
  polygon: Schema.String,
  pricePercent: Schema.Number.check(Schema.isInt32()),
  pricePercentByWeight: Schema.Number.check(Schema.isInt32()),
  timeCost: Schema.String,
  weightEnd: Schema.Number.check(Schema.isInt32()),
  weightStart: Schema.Number.check(Schema.isInt32()),
  zipCodeEnd: Schema.String,
  zipCodeStart: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type CreateUpdateFreightValuesRequest = Schema.Schema.Type<
  typeof CreateUpdateFreightValuesRequestSchema
>

export const CreateUpdateHolidayRequestSchema = Schema.Struct({
  name: Schema.String,
  startDate: Schema.String,
}).annotate({ jsonSchemaExamples: [{ name: 'Natal', startDate: '2016-12-25' }] })

export type CreateUpdateHolidayRequest = Schema.Schema.Type<typeof CreateUpdateHolidayRequestSchema>

export const CreateUpdatePolygonRequestSchema = Schema.Struct({
  geoShape: Schema.Struct({ coordinates: Schema.Array(Schema.Array(Schema.Number)) }),
  name: Schema.String,
})

export type CreateUpdatePolygonRequest = Schema.Schema.Type<typeof CreateUpdatePolygonRequestSchema>

export const CreateUpdateRequestSchema = Schema.Struct({
  address: Schema.Struct({
    city: Schema.String,
    complement: Schema.String,
    country: Schema.Struct({ acronym: Schema.String, name: Schema.String }).annotate({
      jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }],
    }),
    location: Schema.Struct({ latitude: Schema.Number, longitude: Schema.Number }).annotate({
      jsonSchemaExamples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
    }),
    neighborhood: Schema.String,
    number: Schema.String,
    postalCode: Schema.String,
    reference: Schema.NullOr(Schema.String),
    state: Schema.String,
    street: Schema.String,
  }).annotate({
    jsonSchemaExamples: [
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
  businessHours: Schema.Array(
    Schema.Struct({
      closingTime: Schema.String,
      dayOfWeek: Schema.Number.check(Schema.isInt32()),
      openingTime: Schema.String,
    }).annotate({
      jsonSchemaExamples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }],
    }),
  ).annotate({ description: '' }),
  description: Schema.String,
  formatted_address: Schema.String,
  id: Schema.String,
  instructions: Schema.String,
  isActive: Schema.Boolean,
  name: Schema.String,
  tagsLabel: Schema.Array(Schema.String).annotate({ description: '' }),
}).annotate({
  jsonSchemaExamples: [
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

export type CreateUpdateRequest = Schema.Schema.Type<typeof CreateUpdateRequestSchema>

export const CreateUpdateWarehouseRequestSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  warehouseDocks: Schema.Array(
    Schema.Struct({
      cost: Schema.String,
      costToDisplay: Schema.String,
      dockId: Schema.String,
      name: Schema.String,
      time: Schema.String,
      translateDays: Schema.String,
    }).annotate({
      jsonSchemaExamples: [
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
  ).annotate({ description: '' }),
}).annotate({
  jsonSchemaExamples: [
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

export type CreateUpdateWarehouseRequest = Schema.Schema.Type<
  typeof CreateUpdateWarehouseRequestSchema
>

export const DayOfWeekForDeliverySchema = Schema.Struct({
  dayOfWeek: Schema.Number.check(Schema.isInt32()),
  deliveryRanges: Schema.Array(
    Schema.Struct({
      endTime: Schema.String,
      listPrice: Schema.Number.check(Schema.isInt32()),
      startTime: Schema.String,
    }).annotate({
      jsonSchemaExamples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }],
    }),
  ).annotate({ description: '' }),
}).annotate({
  jsonSchemaExamples: [
    {
      dayOfWeek: 0,
      deliveryRanges: [
        { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
        { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
      ],
    },
  ],
})

export type DayOfWeekForDelivery = Schema.Schema.Type<typeof DayOfWeekForDeliverySchema>

export const DayOfWeekForDelivery1Schema = Schema.Struct({
  dayOfWeek: Schema.Number.check(Schema.isInt32()),
  deliveryRanges: Schema.Array(
    Schema.Struct({
      endTime: Schema.String,
      listPrice: Schema.Number,
      startTime: Schema.String,
    }).annotate({
      jsonSchemaExamples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }],
    }),
  ).annotate({ description: '' }),
}).annotate({
  jsonSchemaExamples: [
    {
      dayOfWeek: 0,
      deliveryRanges: [
        { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
        { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
      ],
    },
  ],
})

export type DayOfWeekForDelivery1 = Schema.Schema.Type<typeof DayOfWeekForDelivery1Schema>

export const DeliveryItemOptionSchema = Schema.Struct({
  aditionalTimeBlockedDays: Schema.String,
  deliveryWindows: Schema.Array(Schema.String).annotate({ description: '' }),
  dockId: Schema.String,
  dockTime: Schema.String,
  item: Schema.Struct({
    additionalHandlingTime: Schema.String,
    dimension: Schema.Struct({
      height: Schema.Number.check(Schema.isInt32()),
      length: Schema.Number.check(Schema.isInt32()),
      weight: Schema.Number.check(Schema.isInt32()),
      width: Schema.Number.check(Schema.isInt32()),
    }).annotate({ jsonSchemaExamples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
    groupItemId: Schema.NullOr(Schema.String),
    id: Schema.String,
    kitItem: Schema.Array(Schema.String).annotate({ description: '' }),
    price: Schema.Number.check(Schema.isInt32()),
    quantity: Schema.Number.check(Schema.isInt32()),
  }).annotate({
    jsonSchemaExamples: [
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
  listPrice: Schema.Number,
  location: Schema.Struct({
    country: Schema.String,
    inStore: Schema.Struct({
      IsCheckedIn: Schema.Boolean,
      StoreId: Schema.NullOr(Schema.String),
    }).annotate({ jsonSchemaExamples: [{ IsCheckedIn: false, StoreId: null }] }),
    zipCode: Schema.String,
  }).annotate({
    jsonSchemaExamples: [
      { country: 'BRA', inStore: { IsCheckedIn: false, StoreId: null }, zipCode: '22220070' },
    ],
  }),
  promotionalPrice: Schema.Number,
  slaType: Schema.String,
  slaTypeName: Schema.String,
  timeToDockPlusDockTime: Schema.String,
  totalTime: Schema.String,
  transitTime: Schema.String,
  wareHouseId: Schema.NullOr(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type DeliveryItemOption = Schema.Schema.Type<typeof DeliveryItemOptionSchema>

export const DeliveryRangeSchema = Schema.Struct({
  endTime: Schema.String,
  listPrice: Schema.Number.check(Schema.isInt32()),
  startTime: Schema.String,
}).annotate({ jsonSchemaExamples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }] })

export type DeliveryRange = Schema.Schema.Type<typeof DeliveryRangeSchema>

export const DeliveryRange1Schema = Schema.Struct({
  endTime: Schema.String,
  listPrice: Schema.Number,
  startTime: Schema.String,
}).annotate({ jsonSchemaExamples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }] })

export type DeliveryRange1 = Schema.Schema.Type<typeof DeliveryRange1Schema>

export const DeliveryWindowSchema = Schema.Struct({
  endDateUtc: Schema.optionalKey(Schema.String),
  listPrice: Schema.optionalKey(Schema.Number),
  startDateUtc: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      endDateUtc: '2016-04-20T12:00:00+00:00',
      listPrice: 10,
      startDateUtc: '2016-04-20T08:00:00+00:00',
    },
  ],
})

export type DeliveryWindow = Schema.Schema.Type<typeof DeliveryWindowSchema>

export const DimensionSchema = Schema.Struct({
  height: Schema.Number.check(Schema.isInt32()),
  length: Schema.Number.check(Schema.isInt32()),
  weight: Schema.Number.check(Schema.isInt32()),
  width: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ height: 1, length: 1, weight: 150, width: 1 }] })

export type Dimension = Schema.Schema.Type<typeof DimensionSchema>

export const Dimension1Schema = Schema.Struct({
  height: Schema.Number,
  length: Schema.Number,
  maxSumDimension: Schema.Number,
  weight: Schema.Number,
  width: Schema.Number,
}).annotate({
  jsonSchemaExamples: [{ height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 }],
})

export type Dimension1 = Schema.Schema.Type<typeof Dimension1Schema>

export const ErrorSchema = Schema.Struct({ code: Schema.String, message: Schema.String }).annotate({
  jsonSchemaExamples: [{ code: '429', message: 'Too many active reservation!' }],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorbytoomanyactivereservationsSchema = Schema.Struct({
  error: Schema.Struct({ code: Schema.String, message: Schema.String }).annotate({
    jsonSchemaExamples: [{ code: '429', message: 'Too many active reservation!' }],
  }),
}).annotate({
  jsonSchemaExamples: [{ error: { code: '429', message: 'Too many active reservation!' } }],
})

export type Errorbytoomanyactivereservations = Schema.Schema.Type<
  typeof ErrorbytoomanyactivereservationsSchema
>

export const GeoShapeSchema = Schema.Struct({
  coordinates: Schema.Array(Schema.Array(Schema.Number)),
})

export type GeoShape = Schema.Schema.Type<typeof GeoShapeSchema>

export const GetByIdSchema = Schema.Struct({
  address: Schema.Struct({
    city: Schema.String,
    complement: Schema.String,
    country: Schema.Struct({ acronym: Schema.String, name: Schema.String }).annotate({
      jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }],
    }),
    location: Schema.Struct({ latitude: Schema.Number, longitude: Schema.Number }).annotate({
      jsonSchemaExamples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
    }),
    neighborhood: Schema.String,
    number: Schema.String,
    postalCode: Schema.String,
    state: Schema.String,
    street: Schema.String,
  }).annotate({
    jsonSchemaExamples: [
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
  businessHours: Schema.Array(
    Schema.Struct({
      closingTime: Schema.String,
      dayOfWeek: Schema.Number.check(Schema.isInt32()),
      openingTime: Schema.String,
    }).annotate({
      jsonSchemaExamples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }],
    }),
  ).annotate({ description: '' }),
  description: Schema.String,
  formatted_address: Schema.String,
  id: Schema.String,
  instructions: Schema.String,
  isActive: Schema.Boolean,
  name: Schema.String,
  warehouseId: Schema.NullOr(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type GetById = Schema.Schema.Type<typeof GetByIdSchema>

export const InStoreSchema = Schema.Struct({
  IsCheckedIn: Schema.Boolean,
  StoreId: Schema.NullOr(Schema.String),
}).annotate({ jsonSchemaExamples: [{ IsCheckedIn: false, StoreId: null }] })

export type InStore = Schema.Schema.Type<typeof InStoreSchema>

export const InStore1Schema = Schema.Struct({
  IsCheckedIn: Schema.Boolean,
  StoreId: Schema.String,
}).annotate({ jsonSchemaExamples: [{ IsCheckedIn: false, StoreId: '180082' }] })

export type InStore1 = Schema.Schema.Type<typeof InStore1Schema>

export const ItemSchema = Schema.Struct({
  additionalHandlingTime: Schema.String,
  dimension: Schema.Struct({
    height: Schema.Number.check(Schema.isInt32()),
    length: Schema.Number.check(Schema.isInt32()),
    weight: Schema.Number.check(Schema.isInt32()),
    width: Schema.Number.check(Schema.isInt32()),
  }).annotate({ jsonSchemaExamples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
  groupItemId: Schema.NullOr(Schema.String),
  id: Schema.String,
  kitItem: Schema.Array(Schema.String).annotate({ description: '' }),
  price: Schema.Number.check(Schema.isInt32()),
  quantity: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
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

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const Item1Schema = Schema.Struct({
  additionalHandlingTime: Schema.String,
  dimension: Schema.Struct({
    height: Schema.Number,
    length: Schema.Number,
    maxSumDimension: Schema.Number,
    weight: Schema.Number,
    width: Schema.Number,
  }).annotate({
    jsonSchemaExamples: [{ height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 }],
  }),
  groupItemId: Schema.NullOr(Schema.String),
  id: Schema.String,
  kitItem: Schema.Array(Schema.String).annotate({ description: '' }),
  modal: Schema.NullOr(Schema.String),
  price: Schema.Number,
  quantity: Schema.Number.check(Schema.isInt32()),
  unlimitedQuantity: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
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

export type Item1 = Schema.Schema.Type<typeof Item1Schema>

export const Item3Schema = Schema.Struct({
  additionalHandlingTime: Schema.String,
  dimension: Schema.Struct({
    height: Schema.Number.check(Schema.isInt32()),
    length: Schema.Number.check(Schema.isInt32()),
    weight: Schema.Number.check(Schema.isInt32()),
    width: Schema.Number.check(Schema.isInt32()),
  }).annotate({ jsonSchemaExamples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
  groupItemId: Schema.NullOr(Schema.String),
  id: Schema.String,
  kitItem: Schema.Array(
    Schema.Struct({
      additionalHandlingTime: Schema.String,
      dimension: Schema.Struct({
        height: Schema.Number.check(Schema.isInt32()),
        length: Schema.Number.check(Schema.isInt32()),
        weight: Schema.Number.check(Schema.isInt32()),
        width: Schema.Number.check(Schema.isInt32()),
      }).annotate({ jsonSchemaExamples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
      groupItemId: Schema.NullOr(Schema.String),
      id: Schema.String,
      kitItem: Schema.Array(Schema.String).annotate({ description: '' }),
      price: Schema.Number.check(Schema.isInt32()),
      quantity: Schema.Number.check(Schema.isInt32()),
    }).annotate({
      jsonSchemaExamples: [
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
  ).annotate({ description: '' }),
  price: Schema.Number.check(Schema.isInt32()),
  quantity: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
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

export type Item3 = Schema.Schema.Type<typeof Item3Schema>

export const KitItemSchema = Schema.Struct({
  additionalHandlingTime: Schema.String,
  dimension: Schema.Struct({
    height: Schema.Number.check(Schema.isInt32()),
    length: Schema.Number.check(Schema.isInt32()),
    weight: Schema.Number.check(Schema.isInt32()),
    width: Schema.Number.check(Schema.isInt32()),
  }).annotate({ jsonSchemaExamples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
  groupItemId: Schema.NullOr(Schema.String),
  id: Schema.String,
  kitItem: Schema.Array(Schema.String).annotate({ description: '' }),
  price: Schema.Number.check(Schema.isInt32()),
  quantity: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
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

export type KitItem = Schema.Schema.Type<typeof KitItemSchema>

export const ListAllAarehousesSchema = Schema.Struct({
  id: Schema.String,
  name: Schema.String,
  warehouseDocks: Schema.Array(
    Schema.Struct({ cost: Schema.Number, dockId: Schema.String, time: Schema.String }).annotate({
      jsonSchemaExamples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
    }),
  ).annotate({ description: '' }),
}).annotate({
  jsonSchemaExamples: [
    {
      id: '1937054',
      name: 'Estoque A',
      warehouseDocks: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
    },
  ],
})

export type ListAllAarehouses = Schema.Schema.Type<typeof ListAllAarehousesSchema>

export const ListAllDocksSchema = Schema.Struct({
  dockTimeFake: Schema.String,
  freightTableIds: Schema.Array(Schema.String).annotate({ description: '' }),
  id: Schema.String,
  name: Schema.String,
  pickupStoreInfo: Schema.Struct({
    additionalInfo: Schema.NullOr(Schema.String),
    address: Schema.NullOr(Schema.String),
    dockId: Schema.NullOr(Schema.String),
    friendlyName: Schema.NullOr(Schema.String),
    isPickupStore: Schema.Boolean,
    storeId: Schema.NullOr(Schema.String),
  }).annotate({
    jsonSchemaExamples: [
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
  priority: Schema.Number.check(Schema.isInt32()),
  salesChannel: Schema.NullOr(Schema.String),
  salesChannels: Schema.Array(Schema.String).annotate({ description: '' }),
  timeFakeOverhead: Schema.String,
  wmsEndPoint: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type ListAllDocks = Schema.Schema.Type<typeof ListAllDocksSchema>

export const ListFreightValuesSchema = Schema.Struct({
  absoluteMoneyCost: Schema.Number,
  country: Schema.String,
  maxVolume: Schema.Number,
  minimumValueInsurance: Schema.Number,
  operationType: Schema.Number.check(Schema.isInt32()),
  polygon: Schema.String,
  pricePercent: Schema.Number,
  pricePercentByWeight: Schema.Number,
  restrictedFreights: Schema.Array(Schema.String).annotate({ description: '' }),
  timeCost: Schema.String,
  weightEnd: Schema.Number,
  weightStart: Schema.Number,
  zipCodeEnd: Schema.String,
  zipCodeStart: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type ListFreightValues = Schema.Schema.Type<typeof ListFreightValuesSchema>

export const ListInventoryBySKUSchema = Schema.Struct({
  balance: Schema.Array(
    Schema.Struct({
      hasUnlimitedQuantity: Schema.Boolean,
      reservedQuantity: Schema.Number.check(Schema.isInt32()),
      totalQuantity: Schema.Number.check(Schema.isInt32()),
      warehouseId: Schema.String,
      warehouseName: Schema.String,
    }).annotate({
      jsonSchemaExamples: [
        {
          hasUnlimitedQuantity: false,
          reservedQuantity: 9,
          totalQuantity: 101,
          warehouseId: '1937054',
          warehouseName: 'Estoque A',
        },
      ],
    }),
  ).annotate({ description: '' }),
  skuId: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type ListInventoryBySKU = Schema.Schema.Type<typeof ListInventoryBySKUSchema>

export const ListReservationByWarehouseAndSKUSchema = Schema.Struct({
  aditionalTimeBlockedDays: Schema.String,
  availabilityQuantity: Schema.Number.check(Schema.isInt32()),
  carrierSchedule: Schema.Array(Schema.String).annotate({ description: '' }),
  coordinates: Schema.NullOr(Schema.String),
  deliveryOnWeekends: Schema.Boolean,
  deliveryWindows: Schema.Array(
    Schema.Struct({
      endDateUtc: Schema.optionalKey(Schema.String),
      listPrice: Schema.optionalKey(Schema.Number),
      startDateUtc: Schema.optionalKey(Schema.String),
    }).annotate({
      jsonSchemaExamples: [
        {
          endDateUtc: '2016-04-20T12:00:00+00:00',
          listPrice: 10,
          startDateUtc: '2016-04-20T08:00:00+00:00',
        },
      ],
    }),
  ).annotate({ description: '' }),
  dockId: Schema.String,
  dockTime: Schema.String,
  freightTableId: Schema.String,
  freightTableName: Schema.String,
  itemId: Schema.String,
  listPrice: Schema.Number,
  location: Schema.Struct({
    country: Schema.String,
    deliveryPointId: Schema.NullOr(Schema.String),
    inStore: Schema.Struct({ IsCheckedIn: Schema.Boolean, StoreId: Schema.String }).annotate({
      jsonSchemaExamples: [{ IsCheckedIn: false, StoreId: '180082' }],
    }),
    point: Schema.NullOr(Schema.String),
    zipCode: Schema.String,
  }).annotate({
    jsonSchemaExamples: [
      {
        country: 'BRA',
        deliveryPointId: null,
        inStore: { IsCheckedIn: false, StoreId: '180082' },
        point: null,
        zipCode: '22220070',
      },
    ],
  }),
  pickupStoreInfo: Schema.NullOr(Schema.String),
  quantity: Schema.Number.check(Schema.isInt32()),
  restrictedFreight: Schema.NullOr(Schema.String),
  salesChannel: Schema.String,
  slaType: Schema.String,
  slaTypeName: Schema.String,
  timeToDockPlusDockTime: Schema.String,
  totalTime: Schema.String,
  transitTime: Schema.String,
  wareHouseId: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type ListReservationByWarehouseAndSKU = Schema.Schema.Type<
  typeof ListReservationByWarehouseAndSKUSchema
>

export const LocationSchema = Schema.Struct({
  country: Schema.String,
  inStore: Schema.Struct({
    IsCheckedIn: Schema.Boolean,
    StoreId: Schema.NullOr(Schema.String),
  }).annotate({ jsonSchemaExamples: [{ IsCheckedIn: false, StoreId: null }] }),
  zipCode: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { country: 'BRA', inStore: { IsCheckedIn: false, StoreId: null }, zipCode: '22220070' },
  ],
})

export type Location = Schema.Schema.Type<typeof LocationSchema>

export const Location1Schema = Schema.Struct({
  country: Schema.String,
  deliveryPointId: Schema.NullOr(Schema.String),
  inStore: Schema.Struct({ IsCheckedIn: Schema.Boolean, StoreId: Schema.String }).annotate({
    jsonSchemaExamples: [{ IsCheckedIn: false, StoreId: '180082' }],
  }),
  point: Schema.NullOr(Schema.String),
  zipCode: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      country: 'BRA',
      deliveryPointId: null,
      inStore: { IsCheckedIn: false, StoreId: '180082' },
      point: null,
      zipCode: '22220070',
    },
  ],
})

export type Location1 = Schema.Schema.Type<typeof Location1Schema>

export const Location3Schema = Schema.Struct({
  country: Schema.String,
  point: Schema.Array(Schema.Number).annotate({ description: '' }),
  zipCode: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { country: 'BRA', point: [-43.32475950000003, -22.9999575], zipCode: '22780084' },
  ],
})

export type Location3 = Schema.Schema.Type<typeof Location3Schema>

export const Location5Schema = Schema.Struct({
  latitude: Schema.Number,
  longitude: Schema.Number,
}).annotate({
  jsonSchemaExamples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
})

export type Location5 = Schema.Schema.Type<typeof Location5Schema>

export const MaxDimensionSchema = Schema.Struct({
  height: Schema.Number.check(Schema.isInt32()),
  length: Schema.Number.check(Schema.isInt32()),
  maxSumDimension: Schema.Number.check(Schema.isInt32()),
  weight: Schema.Number.check(Schema.isInt32()),
  width: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [{ height: 0, length: 0, maxSumDimension: 0, weight: 0, width: 0 }],
})

export type MaxDimension = Schema.Schema.Type<typeof MaxDimensionSchema>

export const MaxDimension1Schema = Schema.Struct({
  height: Schema.NullOr(Schema.String),
  length: Schema.NullOr(Schema.String),
  maxSumDimension: Schema.NullOr(Schema.String),
}).annotate({ jsonSchemaExamples: [{ height: null, length: null, maxSumDimension: null }] })

export type MaxDimension1 = Schema.Schema.Type<typeof MaxDimension1Schema>

export const MaxDimension2Schema = Schema.Struct({
  height: Schema.Number,
  length: Schema.Number,
  maxSumDimension: Schema.Number,
  weight: Schema.Number,
  width: Schema.Number,
}).annotate({
  jsonSchemaExamples: [{ height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 }],
})

export type MaxDimension2 = Schema.Schema.Type<typeof MaxDimension2Schema>

export const PickupStoreInfoSchema = Schema.Struct({
  additionalInfo: Schema.NullOr(Schema.String),
  address: Schema.Struct({
    city: Schema.String,
    complement: Schema.String,
    coordinates: Schema.NullOr(Schema.String),
    country: Schema.Struct({ acronym: Schema.String, name: Schema.String }).annotate({
      jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }],
    }),
    neighborhood: Schema.String,
    number: Schema.String,
    postalCode: Schema.String,
    state: Schema.String,
    street: Schema.String,
  }).annotate({
    jsonSchemaExamples: [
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
  dockId: Schema.NullOr(Schema.String),
  friendlyName: Schema.NullOr(Schema.String),
  isPickupStore: Schema.Boolean,
  storeId: Schema.NullOr(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type PickupStoreInfo = Schema.Schema.Type<typeof PickupStoreInfoSchema>

export const PickupStoreInfo1Schema = Schema.Struct({
  additionalInfo: Schema.NullOr(Schema.String),
  address: Schema.NullOr(Schema.String),
  dockId: Schema.NullOr(Schema.String),
  friendlyName: Schema.NullOr(Schema.String),
  isPickupStore: Schema.Boolean,
  storeId: Schema.NullOr(Schema.String),
}).annotate({
  jsonSchemaExamples: [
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

export type PickupStoreInfo1 = Schema.Schema.Type<typeof PickupStoreInfo1Schema>

export const SlaRequestSchema = Schema.Struct({
  deliveryWindows: Schema.NullOr(Schema.String),
  dockId: Schema.String,
  dockTime: Schema.String,
  freightTableId: Schema.String,
  freightTableName: Schema.String,
  item: Schema.Struct({
    additionalHandlingTime: Schema.String,
    dimension: Schema.Struct({
      height: Schema.Number,
      length: Schema.Number,
      maxSumDimension: Schema.Number,
      weight: Schema.Number,
      width: Schema.Number,
    }).annotate({
      jsonSchemaExamples: [{ height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 }],
    }),
    groupItemId: Schema.NullOr(Schema.String),
    id: Schema.String,
    kitItem: Schema.Array(Schema.String).annotate({ description: '' }),
    modal: Schema.NullOr(Schema.String),
    price: Schema.Number,
    quantity: Schema.Number.check(Schema.isInt32()),
    unlimitedQuantity: Schema.Boolean,
  }).annotate({
    jsonSchemaExamples: [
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
  listPrice: Schema.Number,
  location: Schema.Struct({
    country: Schema.String,
    deliveryPointId: Schema.NullOr(Schema.String),
    inStore: Schema.Struct({ IsCheckedIn: Schema.Boolean, StoreId: Schema.String }).annotate({
      jsonSchemaExamples: [{ IsCheckedIn: false, StoreId: '180082' }],
    }),
    point: Schema.NullOr(Schema.String),
    zipCode: Schema.String,
  }).annotate({
    jsonSchemaExamples: [
      {
        country: 'BRA',
        deliveryPointId: null,
        inStore: { IsCheckedIn: false, StoreId: '180082' },
        point: null,
        zipCode: '22220070',
      },
    ],
  }),
  pickupStoreInfo: Schema.NullOr(Schema.String),
  promotionalPrice: Schema.Number,
  slaType: Schema.String,
  slaTypeName: Schema.String,
  timeToDockPlusDockTime: Schema.String,
  totalTime: Schema.String,
  transitTime: Schema.String,
  wareHouseId: Schema.String,
  wmsEndPoint: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type SlaRequest = Schema.Schema.Type<typeof SlaRequestSchema>

export const SuccessSchema = Schema.Struct({
  availableQuantity: Schema.Number.check(Schema.isInt32()),
  dispatchedReservationsQuantity: Schema.Number.check(Schema.isInt32()),
  isUnlimitedQuantity: Schema.Boolean,
  quantity: Schema.Number.check(Schema.isInt32()),
  skuId: Schema.String,
  totalReservedQuantity: Schema.Number.check(Schema.isInt32()),
  warehouseId: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type Success = Schema.Schema.Type<typeof SuccessSchema>

export const UpdateInventoryBySkuandWarehouseRequestSchema = Schema.Struct({
  dateUtcOnBalanceSystem: Schema.NullOr(Schema.String),
  quantity: Schema.Number.check(Schema.isInt32()),
  unlimitedQuantity: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [{ dateUtcOnBalanceSystem: null, quantity: 101, unlimitedQuantity: false }],
})

export type UpdateInventoryBySkuandWarehouseRequest = Schema.Schema.Type<
  typeof UpdateInventoryBySkuandWarehouseRequestSchema
>

export const WarehouseDockSchema = Schema.Struct({
  cost: Schema.String,
  costToDisplay: Schema.String,
  dockId: Schema.String,
  name: Schema.String,
  time: Schema.String,
  translateDays: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type WarehouseDock = Schema.Schema.Type<typeof WarehouseDockSchema>

export const WarehouseDock1Schema = Schema.Struct({
  cost: Schema.Number,
  dockId: Schema.String,
  time: Schema.String,
}).annotate({ jsonSchemaExamples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }] })

export type WarehouseDock1 = Schema.Schema.Type<typeof WarehouseDock1Schema>

export const AllcarrierSchema = Schema.Struct({
  carrierSchedule: Schema.Array(Schema.String).annotate({ description: '' }),
  dayOfWeekBlockeds: Schema.Array(Schema.String).annotate({ description: '' }),
  dayOfWeekForDelivery: Schema.NullOr(
    Schema.Array(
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
    ),
  ).annotate({
    description:
      'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
  }),
  deliveryOnWeekends: Schema.Boolean,
  exclusiveToDeliveryPoints: Schema.Boolean,
  factorCubicWeight: Schema.NullOr(Schema.Number),
  freightTableProcessStatus: Schema.Number.check(Schema.isInt32()),
  freightTableValueError: Schema.NullOr(Schema.String),
  freightValue: Schema.Array(Schema.String).annotate({ description: '' }),
  id: Schema.String,
  isPolygon: Schema.Boolean,
  maxDimension: Schema.Struct({
    height: Schema.Number,
    length: Schema.Number,
    maxSumDimension: Schema.Number,
    weight: Schema.Number,
    width: Schema.Number,
  }).annotate({
    jsonSchemaExamples: [{ height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 }],
  }),
  maxRangeDelivery: Schema.Number.check(Schema.isInt32()),
  minimunCubicWeight: Schema.Number,
  modals: Schema.Array(Schema.String).annotate({ description: '' }),
  name: Schema.String,
  numberOfItemsPerShipment: Schema.NullOr(Schema.String),
  onlyItemsWithDefinedModal: Schema.Boolean,
  scheduledDelivery: Schema.Boolean,
  slaType: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type Allcarrier = Schema.Schema.Type<typeof AllcarrierSchema>

export const CarrierbyidSchema = Schema.Struct({
  carrierSchedule: Schema.Array(Schema.String).annotate({ description: '' }),
  dayOfWeekBlockeds: Schema.Array(Schema.String).annotate({ description: '' }),
  dayOfWeekForDelivery: Schema.NullOr(
    Schema.Array(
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
    ),
  ).annotate({
    description:
      'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
  }),
  deliveryOnWeekends: Schema.Boolean,
  exclusiveToDeliveryPoints: Schema.Boolean,
  factorCubicWeight: Schema.Number,
  freightTableProcessStatus: Schema.Number.check(Schema.isInt32()),
  freightTableValueError: Schema.NullOr(Schema.String),
  freightValue: Schema.Array(Schema.String).annotate({ description: '' }),
  id: Schema.String,
  isPolygon: Schema.Boolean,
  maxDimension: Schema.Struct({
    height: Schema.Number,
    length: Schema.Number,
    maxSumDimension: Schema.Number,
    weight: Schema.Number,
    width: Schema.Number,
  }).annotate({
    jsonSchemaExamples: [{ height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 }],
  }),
  maxRangeDelivery: Schema.Number.check(Schema.isInt32()),
  minimunCubicWeight: Schema.Number,
  modals: Schema.Array(Schema.String).annotate({ description: '' }),
  name: Schema.String,
  numberOfItemsPerShipment: Schema.NullOr(Schema.String),
  onlyItemsWithDefinedModal: Schema.Boolean,
  scheduledDelivery: Schema.Boolean,
  slaType: Schema.String,
}).annotate({
  jsonSchemaExamples: [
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

export type Carrierbyid = Schema.Schema.Type<typeof CarrierbyidSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFramesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        capacityType: Schema.String.annotate({ jsonSchemaExamples: ['{{capacityType}}'] }),
        shippingPolicyId: Schema.String.annotate({ jsonSchemaExamples: ['{{shippingPolicyId}}'] }),
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        rangeStart: Schema.String.annotate({ jsonSchemaExamples: ['yyyy-mm-dd'] }),
        rangeEnd: Schema.String.annotate({ jsonSchemaExamples: ['yyyy-mm-dd'] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
        ),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/vnd.vtex.availability.v1+json'],
        }),
      }),
    ),
  })

export const getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFramesWindowDayFWindowStartTimeTWindowEndTimeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        capacityType: Schema.String.annotate({ jsonSchemaExamples: ['{{capacityType}}'] }),
        shippingPolicyId: Schema.String.annotate({ jsonSchemaExamples: ['{{shippingPolicyId}}'] }),
        windowDay: Schema.String.annotate({ jsonSchemaExamples: ['yyyy-mm-dd'] }),
        windowStartTime: Schema.String.annotate({ jsonSchemaExamples: ['hhmm'] }),
        windowEndTime: Schema.String.annotate({ jsonSchemaExamples: ['hhmm'] }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
        ),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/vnd.vtex.availability.v1+json'],
        }),
      }),
    ),
  })

export const postApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblockedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ carrierId: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  })

export const getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblockedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ carrierId: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  })

export const postApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblockedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ carrierId: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  })

export const getApiLogisticsPvtConfigurationDocksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiLogisticsPvtConfigurationDocksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtConfigurationDocksDockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dockId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const deleteApiLogisticsPvtConfigurationDocksDockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dockId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiLogisticsPvtConfigurationDocksDockIdActivationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dockId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiLogisticsPvtConfigurationDocksDockIdDeactivationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ dockId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ carrierId: Schema.String.annotate({ jsonSchemaExamples: ['carrier123'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtConfigurationFreightsCarrierIdCepValuesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      carrierId: Schema.String.annotate({ jsonSchemaExamples: ['carrier-123'] }),
      cep: Schema.String.annotate({ jsonSchemaExamples: ['12345000'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtConfigurationGeoshapeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.annotate({ jsonSchemaExamples: ['{{page}}'] }),
      perPage: Schema.String.annotate({ jsonSchemaExamples: ['{{perPage}}'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const putApiLogisticsPvtConfigurationGeoshapeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtConfigurationGeoshapePolygonNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ polygonName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const deleteApiLogisticsPvtConfigurationGeoshapePolygonNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ polygonName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtConfigurationHolidaysHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtConfigurationHolidaysHolidayIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ holidayId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const putApiLogisticsPvtConfigurationHolidaysHolidayIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ holidayId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
    }),
  ),
})

export const deleteApiLogisticsPvtConfigurationHolidaysHolidayIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ holidayId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtConfigurationPickuppointsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtConfigurationPickuppointsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.annotate({ jsonSchemaExamples: ['{{pageNumber}}'] }),
      pageSize: Schema.String.annotate({ jsonSchemaExamples: ['{{pageSize}}'] }),
      keyword: Schema.String.annotate({ jsonSchemaExamples: [''] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtConfigurationPickuppointsPickupPointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pickupPointId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const putApiLogisticsPvtConfigurationPickuppointsPickupPointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ pickupPointId: Schema.String.annotate({ jsonSchemaExamples: ['123456789'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const deleteApiLogisticsPvtConfigurationPickuppointsPickupPointIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ pickupPointId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtConfigurationWarehousesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiLogisticsPvtConfigurationWarehousesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtConfigurationWarehousesWarehouseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ warehouseId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const deleteApiLogisticsPvtConfigurationWarehousesWarehouseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ warehouseId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiLogisticsPvtConfigurationWarehousesWarehouseIdActivationHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(Schema.Struct({ warehouseId: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  },
)

export const postApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivationHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ warehouseId: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  })

export const getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatchedHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ itemId: Schema.String, warehouseId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Array(
        Schema.Struct({
          availableQuantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Available quantity.' }),
          ),
          dispatchedReservationsQuantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Dispatched reservations quantity.',
            }),
          ),
          isUnlimitedQuantity: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
            }),
          ),
          quantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'SKU quantity.' }),
          ),
          skuId: Schema.optionalKey(Schema.String.annotate({ description: 'SKU ID.' })),
          totalReservedQuantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total reserved quantity of the SKU.',
            }),
          ),
          warehouseId: Schema.optionalKey(Schema.String.annotate({ description: 'Warehouse ID.' })),
        }),
      ).annotate({
        jsonSchemaExamples: [
          [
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
        ],
      }),
    ),
  })

export const getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ skuId: Schema.String, dockId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        availableQuantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Amount of items available for sale. Difference between total quantity and reserved quantity.',
          }),
        ),
        dateOfSupplyUtc: Schema.optionalKey(
          Schema.String.annotate({ description: 'Date of supply lot in UTC.' }),
        ),
        deliveryChannel: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'List of delivery channels available.',
          }),
        ),
        dockId: Schema.optionalKey(Schema.String.annotate({ description: 'Dock ID.' })),
        isUnlimited: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
          }),
        ),
        keepSellingAfterExpiration: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
          }),
        ),
        reservedQuantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Reserved quantity of the SKU.',
          }),
        ),
        salesChannel: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'List of sales channels associated.',
          }),
        ),
        skuId: Schema.optionalKey(Schema.String.annotate({ description: 'SKU ID.' })),
        timeToRefill: Schema.optionalKey(
          Schema.String.annotate({ description: 'Time to refill (deprecated).' }),
        ),
        totalQuantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Total quantity of SKU.' }),
        ),
        transfer: Schema.optionalKey(Schema.String.annotate({ description: 'Transfer.' })),
        warehouseId: Schema.optionalKey(Schema.String.annotate({ description: 'Warehouse ID.' })),
      }),
    ).annotate({
      jsonSchemaExamples: [
        [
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
      ],
    }),
  ),
})

export const getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ skuId: Schema.String, dockId: Schema.String, warehouseId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(
      Schema.Array(
        Schema.Struct({
          availableQuantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Amount of items available for sale. Difference between total quantity and reserved quantity.',
            }),
          ),
          dateOfSupplyUtc: Schema.optionalKey(
            Schema.String.annotate({ description: 'Date of supply lot in UTC.' }),
          ),
          deliveryChannel: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of delivery channels available.',
            }),
          ),
          dockId: Schema.optionalKey(Schema.String.annotate({ description: 'Dock ID.' })),
          isUnlimited: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
            }),
          ),
          keepSellingAfterExpiration: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
            }),
          ),
          reservedQuantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Reserved quantity of the SKU.',
            }),
          ),
          salesChannel: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'List of sales channels associated.',
            }),
          ),
          skuId: Schema.optionalKey(Schema.String.annotate({ description: 'SKU ID.' })),
          timeToRefill: Schema.optionalKey(
            Schema.String.annotate({ description: 'Time to refill (deprecated).' }),
          ),
          totalQuantity: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Total quantity of SKU.' }),
          ),
          transfer: Schema.optionalKey(Schema.String.annotate({ description: 'Transfer.' })),
          warehouseId: Schema.optionalKey(Schema.String.annotate({ description: 'Warehouse ID.' })),
        }),
      ).annotate({
        jsonSchemaExamples: [
          [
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
        ],
      }),
    ),
  })

export const getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ skuId: Schema.String, warehouseId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        availableQuantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Amount of items available for sale. Difference between total quantity and reserved quantity.',
          }),
        ),
        dateOfSupplyUtc: Schema.optionalKey(
          Schema.String.annotate({ description: 'Date of supply lot in UTC.' }),
        ),
        deliveryChannel: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'List of delivery channels available.',
          }),
        ),
        dockId: Schema.optionalKey(Schema.String.annotate({ description: 'Dock ID.' })),
        isUnlimited: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
          }),
        ),
        keepSellingAfterExpiration: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
          }),
        ),
        reservedQuantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Reserved quantity of the SKU.',
          }),
        ),
        salesChannel: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'List of sales channels associated.',
          }),
        ),
        skuId: Schema.optionalKey(Schema.String.annotate({ description: 'SKU ID.' })),
        timeToRefill: Schema.optionalKey(
          Schema.String.annotate({ description: 'Time to refill (deprecated).' }),
        ),
        totalQuantity: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Total quantity of SKU.' }),
        ),
        transfer: Schema.optionalKey(Schema.String.annotate({ description: 'Transfer.' })),
        warehouseId: Schema.optionalKey(Schema.String.annotate({ description: 'Warehouse ID.' })),
      }),
    ).annotate({
      jsonSchemaExamples: [
        [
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
      ],
    }),
  ),
})

export const getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ skuId: Schema.String, warehouseId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        'content-type': Schema.String.annotate({
          jsonSchemaExamples: ['application/json; charset=utf-8'],
        }),
      }),
    ),
  })

export const putApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        skuId: Schema.String,
        warehouseId: Schema.String,
        supplyLotId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
        ),
      }),
    ),
  })

export const postApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransferHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        skuId: Schema.String,
        warehouseId: Schema.String,
        supplyLotId: Schema.String,
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
        ),
      }),
    ),
  })

export const postApiLogisticsPvtInventoryReservationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtInventoryReservationsReservationIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ reservationId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiLogisticsPvtInventoryReservationsReservationIdAcknowledgeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(Schema.Struct({ reservationId: Schema.String })),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({
        'content-type': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
        ),
        accept: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('application/json')),
        ),
      }),
    ),
  })

export const postApiLogisticsPvtInventoryReservationsReservationIdCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ reservationId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiLogisticsPvtInventoryReservationsReservationIdConfirmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ reservationId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtInventoryReservationsWarehouseIdSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ warehouseId: Schema.String, skuId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtInventorySkusSkuIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ skuId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const putApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ skuId: Schema.String, warehouseId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
    }),
  ),
})

export const getApiLogisticsPvtShippingPoliciesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.annotate({ jsonSchemaExamples: ['page'] }),
      perPage: Schema.String.annotate({ jsonSchemaExamples: ['perPage'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiLogisticsPvtShippingPoliciesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
        ).annotate({ description: 'Array containing objects with business hour configurations.' }),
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
        ).annotate({ description: 'Schedule sent by the carrier, to configure Shipping policy' }),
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
})

export const getApiLogisticsPvtShippingPoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['id'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const putApiLogisticsPvtShippingPoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['shippingpolicyid1'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
})

export const deleteApiLogisticsPvtShippingPoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['id'] }) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postApiLogisticsPvtShippingCalculateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json; charset=utf-8')),
      ),
      accept: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})
