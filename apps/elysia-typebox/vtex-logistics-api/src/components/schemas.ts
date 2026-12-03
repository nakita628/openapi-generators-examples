import { t } from 'elysia'

export const AddressSchema = t.Object(
  {
    city: t.String(),
    complement: t.String(),
    coordinates: t.Union([t.String(), t.Null()]),
    country: t.Object(
      { acronym: t.String(), name: t.String() },
      { example: { acronym: 'BRA', name: 'Brazil' }, title: 'Country' },
    ),
    neighborhood: t.String(),
    number: t.String(),
    postalCode: t.String(),
    state: t.String(),
    street: t.String(),
  },
  {
    example: {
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
    title: 'Address',
  },
)

export const Address1Schema = t.Object(
  {
    city: t.String(),
    complement: t.String(),
    coordinates: t.Array(t.Array(t.Number())),
    country: t.Object(
      { acronym: t.String(), name: t.String() },
      { example: { acronym: 'BRA', name: 'Brazil' }, title: 'Country' },
    ),
    neighborhood: t.String(),
    number: t.String(),
    postalCode: t.String(),
    state: t.String(),
    street: t.String(),
  },
  {
    example: {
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
    title: 'Address1',
  },
)

export const Address2Schema = t.Object(
  {
    city: t.String(),
    complement: t.String(),
    country: t.Object(
      { acronym: t.String(), name: t.String() },
      { example: { acronym: 'BRA', name: 'Brazil' }, title: 'Country' },
    ),
    location: t.Object(
      { latitude: t.Number(), longitude: t.Number() },
      {
        example: { latitude: -22.974477767944336, longitude: -43.18672561645508 },
        title: 'Location5',
      },
    ),
    neighborhood: t.String(),
    number: t.String(),
    postalCode: t.String(),
    reference: t.Union([t.String(), t.Null()]),
    state: t.String(),
    street: t.String(),
  },
  {
    example: {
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
    title: 'Address2',
  },
)

export const Address4Schema = t.Object(
  {
    city: t.String(),
    complement: t.String(),
    country: t.Object(
      { acronym: t.String(), name: t.String() },
      { example: { acronym: 'BRA', name: 'Brazil' }, title: 'Country' },
    ),
    location: t.Object(
      { latitude: t.Number(), longitude: t.Number() },
      {
        example: { latitude: -22.974477767944336, longitude: -43.18672561645508 },
        title: 'Location5',
      },
    ),
    neighborhood: t.String(),
    number: t.String(),
    postalCode: t.String(),
    state: t.String(),
    street: t.String(),
  },
  {
    example: {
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
    title: 'Address4',
  },
)

export const BalanceSchema = t.Object(
  {
    hasUnlimitedQuantity: t.Boolean(),
    reservedQuantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    totalQuantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    warehouseId: t.String(),
    warehouseName: t.String(),
  },
  {
    example: {
      hasUnlimitedQuantity: false,
      reservedQuantity: 9,
      totalQuantity: 101,
      warehouseId: '1937054',
      warehouseName: 'Estoque A',
    },
    title: 'Balance',
  },
)

export const BusinessHourSchema = t.Object(
  {
    closingTime: t.String(),
    dayOfWeek: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    openingTime: t.String(),
  },
  {
    example: { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
    title: 'BusinessHour',
  },
)

export const CalculateSLARequestSchema = t.Object(
  {
    items: t.Array(
      t.Object(
        {
          additionalHandlingTime: t.String(),
          dimension: t.Object(
            {
              height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              length: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              weight: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            },
            { example: { height: 1, length: 1, weight: 150, width: 1 }, title: 'Dimension' },
          ),
          groupItemId: t.Union([t.String(), t.Null()]),
          id: t.String(),
          kitItem: t.Array(
            t.Object(
              {
                additionalHandlingTime: t.String(),
                dimension: t.Object(
                  {
                    height: t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                    }),
                    length: t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                    }),
                    weight: t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                    }),
                    width: t.Integer({
                      format: 'int32',
                      minimum: -2147483648,
                      maximum: 2147483647,
                    }),
                  },
                  { example: { height: 1, length: 1, weight: 150, width: 1 }, title: 'Dimension' },
                ),
                groupItemId: t.Union([t.String(), t.Null()]),
                id: t.String(),
                kitItem: t.Array(t.String(), { description: '' }),
                price: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              },
              {
                example: {
                  additionalHandlingTime: '00:00:00',
                  dimension: { height: 5, length: 17, weight: 150, width: 17 },
                  groupItemId: null,
                  id: '2000042',
                  kitItem: [],
                  price: 0,
                  quantity: 1,
                },
                title: 'KitItem',
              },
            ),
            { description: '' },
          ),
          price: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        },
        {
          example: {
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
          title: 'Item3',
        },
      ),
      { description: '' },
    ),
    location: t.Object(
      { country: t.String(), point: t.Array(t.Number(), { description: '' }), zipCode: t.String() },
      {
        example: { country: 'BRA', point: [-43.32475950000003, -22.9999575], zipCode: '22780084' },
        title: 'Location3',
      },
    ),
    salesChannel: t.String(),
  },
  {
    example: {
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
    title: 'CalculateSLARequest',
  },
)

export const CountrySchema = t.Object(
  { acronym: t.String(), name: t.String() },
  { example: { acronym: 'BRA', name: 'Brazil' }, title: 'Country' },
)

export const CreateReservationSchema = t.Object(
  {
    AuthorizedDateUtc: t.String(),
    CanceledDateUtc: t.String(),
    ConfirmedDateUtc: t.String(),
    Errors: t.Array(t.String(), { description: '' }),
    IsSucess: t.Boolean(),
    LastUpdateDateUtc: t.String(),
    LockId: t.String(),
    MaximumConfirmationDateUtc: t.String(),
    PickupPointItemOptions: t.Union([t.String(), t.Null()]),
    ReservationDateUtc: t.String(),
    SalesChannel: t.String(),
    SlaRequest: t.Array(
      t.Object(
        {
          deliveryWindows: t.Union([t.String(), t.Null()]),
          dockId: t.String(),
          dockTime: t.String(),
          freightTableId: t.String(),
          freightTableName: t.String(),
          item: t.Object(
            {
              additionalHandlingTime: t.String(),
              dimension: t.Object(
                {
                  height: t.Number(),
                  length: t.Number(),
                  maxSumDimension: t.Number(),
                  weight: t.Number(),
                  width: t.Number(),
                },
                {
                  example: { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
                  title: 'Dimension1',
                },
              ),
              groupItemId: t.Union([t.String(), t.Null()]),
              id: t.String(),
              kitItem: t.Array(t.String(), { description: '' }),
              modal: t.Union([t.String(), t.Null()]),
              price: t.Number(),
              quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              unlimitedQuantity: t.Boolean(),
            },
            {
              example: {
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
              title: 'Item1',
            },
          ),
          listPrice: t.Number(),
          location: t.Object(
            {
              country: t.String(),
              deliveryPointId: t.Union([t.String(), t.Null()]),
              inStore: t.Object(
                { IsCheckedIn: t.Boolean(), StoreId: t.String() },
                { example: { IsCheckedIn: false, StoreId: '180082' }, title: 'InStore1' },
              ),
              point: t.Union([t.String(), t.Null()]),
              zipCode: t.String(),
            },
            {
              example: {
                country: 'BRA',
                deliveryPointId: null,
                inStore: { IsCheckedIn: false, StoreId: '180082' },
                point: null,
                zipCode: '22220070',
              },
              title: 'Location1',
            },
          ),
          pickupStoreInfo: t.Union([t.String(), t.Null()]),
          promotionalPrice: t.Number(),
          slaType: t.String(),
          slaTypeName: t.String(),
          timeToDockPlusDockTime: t.String(),
          totalTime: t.String(),
          transitTime: t.String(),
          wareHouseId: t.String(),
          wmsEndPoint: t.String(),
        },
        {
          example: {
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
          title: 'SlaRequest',
        },
      ),
      { description: '' },
    ),
    Status: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: '',
  },
)

export const CreateReservationRequestSchema = t.Object(
  {
    autorizationExpirationTTL: t.String(),
    deliveryItemOptions: t.Array(
      t.Object(
        {
          aditionalTimeBlockedDays: t.String(),
          deliveryWindows: t.Array(t.String(), { description: '' }),
          dockId: t.String(),
          dockTime: t.String(),
          item: t.Object(
            {
              additionalHandlingTime: t.String(),
              dimension: t.Object(
                {
                  height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                  length: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                  weight: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                  width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
                },
                { example: { height: 1, length: 1, weight: 150, width: 1 }, title: 'Dimension' },
              ),
              groupItemId: t.Union([t.String(), t.Null()]),
              id: t.String(),
              kitItem: t.Array(t.String(), { description: '' }),
              price: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            },
            {
              example: {
                additionalHandlingTime: '00:00:00',
                dimension: { height: 1, length: 1, weight: 150, width: 1 },
                groupItemId: null,
                id: '2390059',
                kitItem: [],
                price: 0,
                quantity: 1,
              },
              title: 'Item',
            },
          ),
          listPrice: t.Number(),
          location: t.Object(
            {
              country: t.String(),
              inStore: t.Object(
                { IsCheckedIn: t.Boolean(), StoreId: t.Union([t.String(), t.Null()]) },
                { example: { IsCheckedIn: false, StoreId: null }, title: 'InStore' },
              ),
              zipCode: t.String(),
            },
            {
              example: {
                country: 'BRA',
                inStore: { IsCheckedIn: false, StoreId: null },
                zipCode: '22220070',
              },
              title: 'Location',
            },
          ),
          promotionalPrice: t.Number(),
          slaType: t.String(),
          slaTypeName: t.String(),
          timeToDockPlusDockTime: t.String(),
          totalTime: t.String(),
          transitTime: t.String(),
          wareHouseId: t.Union([t.String(), t.Null()]),
        },
        {
          example: {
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
          title: 'DeliveryItemOption',
        },
      ),
      { description: '' },
    ),
    lockId: t.Union([t.String(), t.Null()]),
    salesChannel: t.String(),
  },
  {
    example: {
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
    title: 'CreateReservationRequest',
  },
)

export const CreateUpdateSchema = t.Object(
  {
    address: t.Object(
      {
        city: t.String(),
        complement: t.String(),
        country: t.Object(
          { acronym: t.String(), name: t.String() },
          { example: { acronym: 'BRA', name: 'Brazil' }, title: 'Country' },
        ),
        location: t.Object(
          { latitude: t.Number(), longitude: t.Number() },
          {
            example: { latitude: -22.974477767944336, longitude: -43.18672561645508 },
            title: 'Location5',
          },
        ),
        neighborhood: t.String(),
        number: t.String(),
        postalCode: t.String(),
        reference: t.Union([t.String(), t.Null()]),
        state: t.String(),
        street: t.String(),
      },
      {
        example: {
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
        title: 'Address2',
      },
    ),
    businessHours: t.Array(
      t.Object(
        {
          closingTime: t.String(),
          dayOfWeek: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          openingTime: t.String(),
        },
        {
          example: { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
          title: 'BusinessHour',
        },
      ),
      { description: '' },
    ),
    description: t.String(),
    formatted_address: t.String(),
    id: t.String(),
    instructions: t.String(),
    isActive: t.Boolean(),
    name: t.String(),
    pickupHolidays: t.Array(t.String(), { description: '' }),
    tagsLabel: t.Array(t.String(), { description: '' }),
  },
  {
    example: {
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
    title: 'Create/Update',
  },
)

export const CreateUpdateCarrierDeliveryWindowsRequestSchema = t.Object(
  {
    carrierSchedule: t.Array(t.String(), { description: '' }),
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
            listPrice: t.Number({ example: 0, description: 'List price for day of the week.' }),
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
    deliveryOnWeekends: t.Boolean(),
    factorCubicWeight: t.Union([t.String(), t.Null()]),
    id: t.String(),
    maxDimension: t.Object(
      {
        height: t.Union([t.String(), t.Null()]),
        length: t.Union([t.String(), t.Null()]),
        maxSumDimension: t.Union([t.String(), t.Null()]),
      },
      { example: { height: null, length: null, maxSumDimension: null }, title: 'MaxDimension1' },
    ),
    maxRangeDelivery: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    minimunCubicWeight: t.Union([t.String(), t.Null()]),
    modals: t.Array(t.String(), { description: '' }),
    name: t.String(),
    numberOfItemsPerShipment: t.Union([t.String(), t.Null()]),
    onlyItemsWithDefinedModal: t.Boolean(),
    scheduledDelivery: t.Boolean(),
    slaType: t.String(),
  },
  {
    example: {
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
    title: 'Create/UpdateCarrier(DeliveryWindows)Request',
  },
)

export const CreateUpdateCarrierRequestSchema = t.Object(
  {
    carrierSchedule: t.Array(t.String(), { description: '' }),
    dayOfWeekBlockeds: t.Array(t.String(), { description: '' }),
    dayOfWeekForDelivery: t.Union([
      t.Array(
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
              listPrice: t.Number({ example: 0, description: 'List price for day of the week.' }),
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
      t.Null(),
    ]),
    deliveryOnWeekends: t.Boolean(),
    exclusiveToDeliveryPoints: t.Boolean(),
    factorCubicWeight: t.Union([t.String(), t.Null()]),
    freightTableProcessStatus: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    freightTableValueError: t.Union([t.String(), t.Null()]),
    freightValue: t.Array(t.String(), { description: '' }),
    id: t.String(),
    isPolygon: t.Boolean(),
    maxDimension: t.Object(
      {
        height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        length: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        maxSumDimension: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        weight: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      },
      {
        example: { height: 0, length: 0, maxSumDimension: 0, weight: 0, width: 0 },
        title: 'MaxDimension',
      },
    ),
    maxRangeDelivery: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    minimunCubicWeight: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    modals: t.Array(t.String(), { description: '' }),
    name: t.String(),
    numberOfItemsPerShipment: t.Union([t.String(), t.Null()]),
    onlyItemsWithDefinedModal: t.Boolean(),
    scheduledDelivery: t.Boolean(),
    slaType: t.String(),
  },
  {
    example: {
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
    title: 'Create/UpdateCarrierRequest',
  },
)

export const CreateUpdateDockRequestSchema = t.Object(
  {
    address: t.Object(
      {
        city: t.String(),
        complement: t.String(),
        coordinates: t.Array(t.Array(t.Number())),
        country: t.Object(
          { acronym: t.String(), name: t.String() },
          { example: { acronym: 'BRA', name: 'Brazil' }, title: 'Country' },
        ),
        neighborhood: t.String(),
        number: t.String(),
        postalCode: t.String(),
        state: t.String(),
        street: t.String(),
      },
      {
        example: {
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
        title: 'Address1',
      },
    ),
    dockTimeFake: t.String(),
    freightTableIds: t.Array(t.String(), { description: '' }),
    id: t.String(),
    name: t.String(),
    pickupStoreInfo: t.Object(
      {
        additionalInfo: t.Union([t.String(), t.Null()]),
        address: t.Object(
          {
            city: t.String(),
            complement: t.String(),
            coordinates: t.Union([t.String(), t.Null()]),
            country: t.Object(
              { acronym: t.String(), name: t.String() },
              { example: { acronym: 'BRA', name: 'Brazil' }, title: 'Country' },
            ),
            neighborhood: t.String(),
            number: t.String(),
            postalCode: t.String(),
            state: t.String(),
            street: t.String(),
          },
          {
            example: {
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
            title: 'Address',
          },
        ),
        dockId: t.Union([t.String(), t.Null()]),
        friendlyName: t.Union([t.String(), t.Null()]),
        isPickupStore: t.Boolean(),
        storeId: t.Union([t.String(), t.Null()]),
      },
      {
        example: {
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
        title: 'PickupStoreInfo',
      },
    ),
    priority: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    salesChannel: t.Union([t.String(), t.Null()]),
    salesChannels: t.Array(t.String(), { description: '' }),
    timeFakeOverhead: t.String(),
    wmsEndPoint: t.String(),
  },
  {
    example: {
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
    title: 'Create/UpdateDockRequest',
  },
)

export const CreateUpdateFreightValuesRequestSchema = t.Object(
  {
    absoluteMoneyCost: t.String(),
    country: t.String(),
    maxVolume: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    operationType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    polygon: t.String(),
    pricePercent: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    pricePercentByWeight: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    timeCost: t.String(),
    weightEnd: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    weightStart: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    zipCodeEnd: t.String(),
    zipCodeStart: t.String(),
  },
  {
    example: {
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
    title: 'Create/UpdateFreightValuesRequest',
  },
)

export const CreateUpdateHolidayRequestSchema = t.Object(
  { name: t.String(), startDate: t.String() },
  { example: { name: 'Natal', startDate: '2016-12-25' }, title: 'Create/UpdateHolidayRequest' },
)

export const CreateUpdatePolygonRequestSchema = t.Object(
  {
    geoShape: t.Object({ coordinates: t.Array(t.Array(t.Number())) }, { title: 'GeoShape' }),
    name: t.String(),
  },
  { title: 'Create/UpdatePolygonRequest' },
)

export const CreateUpdateRequestSchema = t.Object(
  {
    address: t.Object(
      {
        city: t.String(),
        complement: t.String(),
        country: t.Object(
          { acronym: t.String(), name: t.String() },
          { example: { acronym: 'BRA', name: 'Brazil' }, title: 'Country' },
        ),
        location: t.Object(
          { latitude: t.Number(), longitude: t.Number() },
          {
            example: { latitude: -22.974477767944336, longitude: -43.18672561645508 },
            title: 'Location5',
          },
        ),
        neighborhood: t.String(),
        number: t.String(),
        postalCode: t.String(),
        reference: t.Union([t.String(), t.Null()]),
        state: t.String(),
        street: t.String(),
      },
      {
        example: {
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
        title: 'Address2',
      },
    ),
    businessHours: t.Array(
      t.Object(
        {
          closingTime: t.String(),
          dayOfWeek: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          openingTime: t.String(),
        },
        {
          example: { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
          title: 'BusinessHour',
        },
      ),
      { description: '' },
    ),
    description: t.String(),
    formatted_address: t.String(),
    id: t.String(),
    instructions: t.String(),
    isActive: t.Boolean(),
    name: t.String(),
    tagsLabel: t.Array(t.String(), { description: '' }),
  },
  {
    example: {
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
    title: 'Create/UpdateRequest',
  },
)

export const CreateUpdateWarehouseRequestSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    warehouseDocks: t.Array(
      t.Object(
        {
          cost: t.String(),
          costToDisplay: t.String(),
          dockId: t.String(),
          name: t.String(),
          time: t.String(),
          translateDays: t.String(),
        },
        {
          example: {
            cost: '5.00',
            costToDisplay: '5,00',
            dockId: '1a8bce3',
            name: 'Centro de Distribui├º├úo Principal',
            time: '3.00:00:00',
            translateDays: 'dias',
          },
          title: 'WarehouseDock',
        },
      ),
      { description: '' },
    ),
  },
  {
    example: {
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
    title: 'Create/UpdateWarehouseRequest',
  },
)

export const DayOfWeekForDeliverySchema = t.Object(
  {
    dayOfWeek: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    deliveryRanges: t.Array(
      t.Object(
        {
          endTime: t.String(),
          listPrice: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          startTime: t.String(),
        },
        {
          example: { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
          title: 'DeliveryRange',
        },
      ),
      { description: '' },
    ),
  },
  {
    example: {
      dayOfWeek: 0,
      deliveryRanges: [
        { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
        { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
      ],
    },
    title: 'DayOfWeekForDelivery',
  },
)

export const DayOfWeekForDelivery1Schema = t.Object(
  {
    dayOfWeek: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    deliveryRanges: t.Array(
      t.Object(
        { endTime: t.String(), listPrice: t.Number(), startTime: t.String() },
        {
          example: { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
          title: 'DeliveryRange1',
        },
      ),
      { description: '' },
    ),
  },
  {
    example: {
      dayOfWeek: 0,
      deliveryRanges: [
        { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
        { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
      ],
    },
    title: 'DayOfWeekForDelivery1',
  },
)

export const DeliveryItemOptionSchema = t.Object(
  {
    aditionalTimeBlockedDays: t.String(),
    deliveryWindows: t.Array(t.String(), { description: '' }),
    dockId: t.String(),
    dockTime: t.String(),
    item: t.Object(
      {
        additionalHandlingTime: t.String(),
        dimension: t.Object(
          {
            height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            length: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            weight: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          },
          { example: { height: 1, length: 1, weight: 150, width: 1 }, title: 'Dimension' },
        ),
        groupItemId: t.Union([t.String(), t.Null()]),
        id: t.String(),
        kitItem: t.Array(t.String(), { description: '' }),
        price: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      },
      {
        example: {
          additionalHandlingTime: '00:00:00',
          dimension: { height: 1, length: 1, weight: 150, width: 1 },
          groupItemId: null,
          id: '2390059',
          kitItem: [],
          price: 0,
          quantity: 1,
        },
        title: 'Item',
      },
    ),
    listPrice: t.Number(),
    location: t.Object(
      {
        country: t.String(),
        inStore: t.Object(
          { IsCheckedIn: t.Boolean(), StoreId: t.Union([t.String(), t.Null()]) },
          { example: { IsCheckedIn: false, StoreId: null }, title: 'InStore' },
        ),
        zipCode: t.String(),
      },
      {
        example: {
          country: 'BRA',
          inStore: { IsCheckedIn: false, StoreId: null },
          zipCode: '22220070',
        },
        title: 'Location',
      },
    ),
    promotionalPrice: t.Number(),
    slaType: t.String(),
    slaTypeName: t.String(),
    timeToDockPlusDockTime: t.String(),
    totalTime: t.String(),
    transitTime: t.String(),
    wareHouseId: t.Union([t.String(), t.Null()]),
  },
  {
    example: {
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
    title: 'DeliveryItemOption',
  },
)

export const DeliveryRangeSchema = t.Object(
  {
    endTime: t.String(),
    listPrice: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    startTime: t.String(),
  },
  {
    example: { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
    title: 'DeliveryRange',
  },
)

export const DeliveryRange1Schema = t.Object(
  { endTime: t.String(), listPrice: t.Number(), startTime: t.String() },
  {
    example: { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
    title: 'DeliveryRange1',
  },
)

export const DeliveryWindowSchema = t.Object(
  {
    endDateUtc: t.Optional(t.String()),
    listPrice: t.Optional(t.Number()),
    startDateUtc: t.Optional(t.String()),
  },
  {
    example: {
      endDateUtc: '2016-04-20T12:00:00+00:00',
      listPrice: 10,
      startDateUtc: '2016-04-20T08:00:00+00:00',
    },
    title: 'DeliveryWindow',
  },
)

export const DimensionSchema = t.Object(
  {
    height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    length: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    weight: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { example: { height: 1, length: 1, weight: 150, width: 1 }, title: 'Dimension' },
)

export const Dimension1Schema = t.Object(
  {
    height: t.Number(),
    length: t.Number(),
    maxSumDimension: t.Number(),
    weight: t.Number(),
    width: t.Number(),
  },
  {
    example: { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
    title: 'Dimension1',
  },
)

export const ErrorSchema = t.Object(
  { code: t.String(), message: t.String() },
  { example: { code: '429', message: 'Too many active reservation!' }, title: 'Error' },
)

export const ErrorbytoomanyactivereservationsSchema = t.Object(
  {
    error: t.Object(
      { code: t.String(), message: t.String() },
      { example: { code: '429', message: 'Too many active reservation!' }, title: 'Error' },
    ),
  },
  {
    example: { error: { code: '429', message: 'Too many active reservation!' } },
    title: 'Errorbytoomanyactivereservations',
  },
)

export const GeoShapeSchema = t.Object(
  { coordinates: t.Array(t.Array(t.Number())) },
  { title: 'GeoShape' },
)

export const GetByIdSchema = t.Object(
  {
    address: t.Object(
      {
        city: t.String(),
        complement: t.String(),
        country: t.Object(
          { acronym: t.String(), name: t.String() },
          { example: { acronym: 'BRA', name: 'Brazil' }, title: 'Country' },
        ),
        location: t.Object(
          { latitude: t.Number(), longitude: t.Number() },
          {
            example: { latitude: -22.974477767944336, longitude: -43.18672561645508 },
            title: 'Location5',
          },
        ),
        neighborhood: t.String(),
        number: t.String(),
        postalCode: t.String(),
        state: t.String(),
        street: t.String(),
      },
      {
        example: {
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
        title: 'Address4',
      },
    ),
    businessHours: t.Array(
      t.Object(
        {
          closingTime: t.String(),
          dayOfWeek: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          openingTime: t.String(),
        },
        {
          example: { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
          title: 'BusinessHour',
        },
      ),
      { description: '' },
    ),
    description: t.String(),
    formatted_address: t.String(),
    id: t.String(),
    instructions: t.String(),
    isActive: t.Boolean(),
    name: t.String(),
    warehouseId: t.Union([t.String(), t.Null()]),
  },
  {
    example: {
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
    title: 'GetById',
  },
)

export const InStoreSchema = t.Object(
  { IsCheckedIn: t.Boolean(), StoreId: t.Union([t.String(), t.Null()]) },
  { example: { IsCheckedIn: false, StoreId: null }, title: 'InStore' },
)

export const InStore1Schema = t.Object(
  { IsCheckedIn: t.Boolean(), StoreId: t.String() },
  { example: { IsCheckedIn: false, StoreId: '180082' }, title: 'InStore1' },
)

export const ItemSchema = t.Object(
  {
    additionalHandlingTime: t.String(),
    dimension: t.Object(
      {
        height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        length: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        weight: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      },
      { example: { height: 1, length: 1, weight: 150, width: 1 }, title: 'Dimension' },
    ),
    groupItemId: t.Union([t.String(), t.Null()]),
    id: t.String(),
    kitItem: t.Array(t.String(), { description: '' }),
    price: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      additionalHandlingTime: '00:00:00',
      dimension: { height: 1, length: 1, weight: 150, width: 1 },
      groupItemId: null,
      id: '2390059',
      kitItem: [],
      price: 0,
      quantity: 1,
    },
    title: 'Item',
  },
)

export const Item1Schema = t.Object(
  {
    additionalHandlingTime: t.String(),
    dimension: t.Object(
      {
        height: t.Number(),
        length: t.Number(),
        maxSumDimension: t.Number(),
        weight: t.Number(),
        width: t.Number(),
      },
      {
        example: { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
        title: 'Dimension1',
      },
    ),
    groupItemId: t.Union([t.String(), t.Null()]),
    id: t.String(),
    kitItem: t.Array(t.String(), { description: '' }),
    modal: t.Union([t.String(), t.Null()]),
    price: t.Number(),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    unlimitedQuantity: t.Boolean(),
  },
  {
    example: {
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
    title: 'Item1',
  },
)

export const Item3Schema = t.Object(
  {
    additionalHandlingTime: t.String(),
    dimension: t.Object(
      {
        height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        length: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        weight: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      },
      { example: { height: 1, length: 1, weight: 150, width: 1 }, title: 'Dimension' },
    ),
    groupItemId: t.Union([t.String(), t.Null()]),
    id: t.String(),
    kitItem: t.Array(
      t.Object(
        {
          additionalHandlingTime: t.String(),
          dimension: t.Object(
            {
              height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              length: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              weight: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
              width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
            },
            { example: { height: 1, length: 1, weight: 150, width: 1 }, title: 'Dimension' },
          ),
          groupItemId: t.Union([t.String(), t.Null()]),
          id: t.String(),
          kitItem: t.Array(t.String(), { description: '' }),
          price: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        },
        {
          example: {
            additionalHandlingTime: '00:00:00',
            dimension: { height: 5, length: 17, weight: 150, width: 17 },
            groupItemId: null,
            id: '2000042',
            kitItem: [],
            price: 0,
            quantity: 1,
          },
          title: 'KitItem',
        },
      ),
      { description: '' },
    ),
    price: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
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
    title: 'Item3',
  },
)

export const KitItemSchema = t.Object(
  {
    additionalHandlingTime: t.String(),
    dimension: t.Object(
      {
        height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        length: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        weight: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
      },
      { example: { height: 1, length: 1, weight: 150, width: 1 }, title: 'Dimension' },
    ),
    groupItemId: t.Union([t.String(), t.Null()]),
    id: t.String(),
    kitItem: t.Array(t.String(), { description: '' }),
    price: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: {
      additionalHandlingTime: '00:00:00',
      dimension: { height: 5, length: 17, weight: 150, width: 17 },
      groupItemId: null,
      id: '2000042',
      kitItem: [],
      price: 0,
      quantity: 1,
    },
    title: 'KitItem',
  },
)

export const ListAllAarehousesSchema = t.Object(
  {
    id: t.String(),
    name: t.String(),
    warehouseDocks: t.Array(
      t.Object(
        { cost: t.Number(), dockId: t.String(), time: t.String() },
        { example: { cost: 0, dockId: '1_1_1', time: '1.00:00:00' }, title: 'WarehouseDock1' },
      ),
      { description: '' },
    ),
  },
  {
    example: {
      id: '1937054',
      name: 'Estoque A',
      warehouseDocks: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
    },
    title: '',
  },
)

export const ListAllDocksSchema = t.Object(
  {
    dockTimeFake: t.String(),
    freightTableIds: t.Array(t.String(), { description: '' }),
    id: t.String(),
    name: t.String(),
    pickupStoreInfo: t.Object(
      {
        additionalInfo: t.Union([t.String(), t.Null()]),
        address: t.Union([t.String(), t.Null()]),
        dockId: t.Union([t.String(), t.Null()]),
        friendlyName: t.Union([t.String(), t.Null()]),
        isPickupStore: t.Boolean(),
        storeId: t.Union([t.String(), t.Null()]),
      },
      {
        example: {
          additionalInfo: null,
          address: null,
          dockId: null,
          friendlyName: null,
          isPickupStore: false,
          storeId: null,
        },
        title: 'PickupStoreInfo1',
      },
    ),
    priority: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    salesChannel: t.Union([t.String(), t.Null()]),
    salesChannels: t.Array(t.String(), { description: '' }),
    timeFakeOverhead: t.String(),
    wmsEndPoint: t.String(),
  },
  {
    example: {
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
    title: '',
  },
)

export const ListFreightValuesSchema = t.Object(
  {
    absoluteMoneyCost: t.Number(),
    country: t.String(),
    maxVolume: t.Number(),
    minimumValueInsurance: t.Number(),
    operationType: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    polygon: t.String(),
    pricePercent: t.Number(),
    pricePercentByWeight: t.Number(),
    restrictedFreights: t.Array(t.String(), { description: '' }),
    timeCost: t.String(),
    weightEnd: t.Number(),
    weightStart: t.Number(),
    zipCodeEnd: t.String(),
    zipCodeStart: t.String(),
  },
  {
    example: {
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
    title: '',
  },
)

export const ListInventoryBySKUSchema = t.Object(
  {
    balance: t.Array(
      t.Object(
        {
          hasUnlimitedQuantity: t.Boolean(),
          reservedQuantity: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          totalQuantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
          warehouseId: t.String(),
          warehouseName: t.String(),
        },
        {
          example: {
            hasUnlimitedQuantity: false,
            reservedQuantity: 9,
            totalQuantity: 101,
            warehouseId: '1937054',
            warehouseName: 'Estoque A',
          },
          title: 'Balance',
        },
      ),
      { description: '' },
    ),
    skuId: t.String(),
  },
  {
    example: {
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
    title: '',
  },
)

export const ListReservationByWarehouseAndSKUSchema = t.Object(
  {
    aditionalTimeBlockedDays: t.String(),
    availabilityQuantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    carrierSchedule: t.Array(t.String(), { description: '' }),
    coordinates: t.Union([t.String(), t.Null()]),
    deliveryOnWeekends: t.Boolean(),
    deliveryWindows: t.Array(
      t.Object(
        {
          endDateUtc: t.Optional(t.String()),
          listPrice: t.Optional(t.Number()),
          startDateUtc: t.Optional(t.String()),
        },
        {
          example: {
            endDateUtc: '2016-04-20T12:00:00+00:00',
            listPrice: 10,
            startDateUtc: '2016-04-20T08:00:00+00:00',
          },
          title: 'DeliveryWindow',
        },
      ),
      { description: '' },
    ),
    dockId: t.String(),
    dockTime: t.String(),
    freightTableId: t.String(),
    freightTableName: t.String(),
    itemId: t.String(),
    listPrice: t.Number(),
    location: t.Object(
      {
        country: t.String(),
        deliveryPointId: t.Union([t.String(), t.Null()]),
        inStore: t.Object(
          { IsCheckedIn: t.Boolean(), StoreId: t.String() },
          { example: { IsCheckedIn: false, StoreId: '180082' }, title: 'InStore1' },
        ),
        point: t.Union([t.String(), t.Null()]),
        zipCode: t.String(),
      },
      {
        example: {
          country: 'BRA',
          deliveryPointId: null,
          inStore: { IsCheckedIn: false, StoreId: '180082' },
          point: null,
          zipCode: '22220070',
        },
        title: 'Location1',
      },
    ),
    pickupStoreInfo: t.Union([t.String(), t.Null()]),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    restrictedFreight: t.Union([t.String(), t.Null()]),
    salesChannel: t.String(),
    slaType: t.String(),
    slaTypeName: t.String(),
    timeToDockPlusDockTime: t.String(),
    totalTime: t.String(),
    transitTime: t.String(),
    wareHouseId: t.String(),
  },
  {
    example: {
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
    title: '',
  },
)

export const LocationSchema = t.Object(
  {
    country: t.String(),
    inStore: t.Object(
      { IsCheckedIn: t.Boolean(), StoreId: t.Union([t.String(), t.Null()]) },
      { example: { IsCheckedIn: false, StoreId: null }, title: 'InStore' },
    ),
    zipCode: t.String(),
  },
  {
    example: {
      country: 'BRA',
      inStore: { IsCheckedIn: false, StoreId: null },
      zipCode: '22220070',
    },
    title: 'Location',
  },
)

export const Location1Schema = t.Object(
  {
    country: t.String(),
    deliveryPointId: t.Union([t.String(), t.Null()]),
    inStore: t.Object(
      { IsCheckedIn: t.Boolean(), StoreId: t.String() },
      { example: { IsCheckedIn: false, StoreId: '180082' }, title: 'InStore1' },
    ),
    point: t.Union([t.String(), t.Null()]),
    zipCode: t.String(),
  },
  {
    example: {
      country: 'BRA',
      deliveryPointId: null,
      inStore: { IsCheckedIn: false, StoreId: '180082' },
      point: null,
      zipCode: '22220070',
    },
    title: 'Location1',
  },
)

export const Location3Schema = t.Object(
  { country: t.String(), point: t.Array(t.Number(), { description: '' }), zipCode: t.String() },
  {
    example: { country: 'BRA', point: [-43.32475950000003, -22.9999575], zipCode: '22780084' },
    title: 'Location3',
  },
)

export const Location5Schema = t.Object(
  { latitude: t.Number(), longitude: t.Number() },
  { example: { latitude: -22.974477767944336, longitude: -43.18672561645508 }, title: 'Location5' },
)

export const MaxDimensionSchema = t.Object(
  {
    height: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    length: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    maxSumDimension: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    weight: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    width: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  {
    example: { height: 0, length: 0, maxSumDimension: 0, weight: 0, width: 0 },
    title: 'MaxDimension',
  },
)

export const MaxDimension1Schema = t.Object(
  {
    height: t.Union([t.String(), t.Null()]),
    length: t.Union([t.String(), t.Null()]),
    maxSumDimension: t.Union([t.String(), t.Null()]),
  },
  { example: { height: null, length: null, maxSumDimension: null }, title: 'MaxDimension1' },
)

export const MaxDimension2Schema = t.Object(
  {
    height: t.Number(),
    length: t.Number(),
    maxSumDimension: t.Number(),
    weight: t.Number(),
    width: t.Number(),
  },
  {
    example: { height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 },
    title: 'MaxDimension2',
  },
)

export const PickupStoreInfoSchema = t.Object(
  {
    additionalInfo: t.Union([t.String(), t.Null()]),
    address: t.Object(
      {
        city: t.String(),
        complement: t.String(),
        coordinates: t.Union([t.String(), t.Null()]),
        country: t.Object(
          { acronym: t.String(), name: t.String() },
          { example: { acronym: 'BRA', name: 'Brazil' }, title: 'Country' },
        ),
        neighborhood: t.String(),
        number: t.String(),
        postalCode: t.String(),
        state: t.String(),
        street: t.String(),
      },
      {
        example: {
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
        title: 'Address',
      },
    ),
    dockId: t.Union([t.String(), t.Null()]),
    friendlyName: t.Union([t.String(), t.Null()]),
    isPickupStore: t.Boolean(),
    storeId: t.Union([t.String(), t.Null()]),
  },
  {
    example: {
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
    title: 'PickupStoreInfo',
  },
)

export const PickupStoreInfo1Schema = t.Object(
  {
    additionalInfo: t.Union([t.String(), t.Null()]),
    address: t.Union([t.String(), t.Null()]),
    dockId: t.Union([t.String(), t.Null()]),
    friendlyName: t.Union([t.String(), t.Null()]),
    isPickupStore: t.Boolean(),
    storeId: t.Union([t.String(), t.Null()]),
  },
  {
    example: {
      additionalInfo: null,
      address: null,
      dockId: null,
      friendlyName: null,
      isPickupStore: false,
      storeId: null,
    },
    title: 'PickupStoreInfo1',
  },
)

export const SlaRequestSchema = t.Object(
  {
    deliveryWindows: t.Union([t.String(), t.Null()]),
    dockId: t.String(),
    dockTime: t.String(),
    freightTableId: t.String(),
    freightTableName: t.String(),
    item: t.Object(
      {
        additionalHandlingTime: t.String(),
        dimension: t.Object(
          {
            height: t.Number(),
            length: t.Number(),
            maxSumDimension: t.Number(),
            weight: t.Number(),
            width: t.Number(),
          },
          {
            example: { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
            title: 'Dimension1',
          },
        ),
        groupItemId: t.Union([t.String(), t.Null()]),
        id: t.String(),
        kitItem: t.Array(t.String(), { description: '' }),
        modal: t.Union([t.String(), t.Null()]),
        price: t.Number(),
        quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
        unlimitedQuantity: t.Boolean(),
      },
      {
        example: {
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
        title: 'Item1',
      },
    ),
    listPrice: t.Number(),
    location: t.Object(
      {
        country: t.String(),
        deliveryPointId: t.Union([t.String(), t.Null()]),
        inStore: t.Object(
          { IsCheckedIn: t.Boolean(), StoreId: t.String() },
          { example: { IsCheckedIn: false, StoreId: '180082' }, title: 'InStore1' },
        ),
        point: t.Union([t.String(), t.Null()]),
        zipCode: t.String(),
      },
      {
        example: {
          country: 'BRA',
          deliveryPointId: null,
          inStore: { IsCheckedIn: false, StoreId: '180082' },
          point: null,
          zipCode: '22220070',
        },
        title: 'Location1',
      },
    ),
    pickupStoreInfo: t.Union([t.String(), t.Null()]),
    promotionalPrice: t.Number(),
    slaType: t.String(),
    slaTypeName: t.String(),
    timeToDockPlusDockTime: t.String(),
    totalTime: t.String(),
    transitTime: t.String(),
    wareHouseId: t.String(),
    wmsEndPoint: t.String(),
  },
  {
    example: {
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
    title: 'SlaRequest',
  },
)

export const SuccessSchema = t.Object(
  {
    availableQuantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    dispatchedReservationsQuantity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    isUnlimitedQuantity: t.Boolean(),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    skuId: t.String(),
    totalReservedQuantity: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    warehouseId: t.String(),
  },
  {
    example: {
      availableQuantity: 2147483634,
      dispatchedReservationsQuantity: 0,
      isUnlimitedQuantity: true,
      quantity: 2147483647,
      skuId: '19',
      totalReservedQuantity: 13,
      warehouseId: '1_1',
    },
    title: 'Success',
  },
)

export const UpdateInventoryBySkuandWarehouseRequestSchema = t.Object(
  {
    dateUtcOnBalanceSystem: t.Union([t.String(), t.Null()]),
    quantity: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    unlimitedQuantity: t.Boolean(),
  },
  {
    example: { dateUtcOnBalanceSystem: null, quantity: 101, unlimitedQuantity: false },
    title: 'UpdateInventoryBySkuandWarehouseRequest',
  },
)

export const WarehouseDockSchema = t.Object(
  {
    cost: t.String(),
    costToDisplay: t.String(),
    dockId: t.String(),
    name: t.String(),
    time: t.String(),
    translateDays: t.String(),
  },
  {
    example: {
      cost: '5.00',
      costToDisplay: '5,00',
      dockId: '1a8bce3',
      name: 'Centro de Distribui├º├úo Principal',
      time: '3.00:00:00',
      translateDays: 'dias',
    },
    title: 'WarehouseDock',
  },
)

export const WarehouseDock1Schema = t.Object(
  { cost: t.Number(), dockId: t.String(), time: t.String() },
  { example: { cost: 0, dockId: '1_1_1', time: '1.00:00:00' }, title: 'WarehouseDock1' },
)

export const AllcarrierSchema = t.Object(
  {
    carrierSchedule: t.Array(t.String(), { description: '' }),
    dayOfWeekBlockeds: t.Array(t.String(), { description: '' }),
    dayOfWeekForDelivery: t.Union([
      t.Array(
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
              listPrice: t.Number({ example: 0, description: 'List price for day of the week.' }),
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
      t.Null(),
    ]),
    deliveryOnWeekends: t.Boolean(),
    exclusiveToDeliveryPoints: t.Boolean(),
    factorCubicWeight: t.Union([t.Number(), t.Null()]),
    freightTableProcessStatus: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    freightTableValueError: t.Union([t.String(), t.Null()]),
    freightValue: t.Array(t.String(), { description: '' }),
    id: t.String(),
    isPolygon: t.Boolean(),
    maxDimension: t.Object(
      {
        height: t.Number(),
        length: t.Number(),
        maxSumDimension: t.Number(),
        weight: t.Number(),
        width: t.Number(),
      },
      {
        example: { height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 },
        title: 'MaxDimension2',
      },
    ),
    maxRangeDelivery: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    minimunCubicWeight: t.Number(),
    modals: t.Array(t.String(), { description: '' }),
    name: t.String(),
    numberOfItemsPerShipment: t.Union([t.String(), t.Null()]),
    onlyItemsWithDefinedModal: t.Boolean(),
    scheduledDelivery: t.Boolean(),
    slaType: t.String(),
  },
  {
    example: {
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
    title: 'allcarrier',
  },
)

export const CarrierbyidSchema = t.Object(
  {
    carrierSchedule: t.Array(t.String(), { description: '' }),
    dayOfWeekBlockeds: t.Array(t.String(), { description: '' }),
    dayOfWeekForDelivery: t.Union([
      t.Array(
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
              listPrice: t.Number({ example: 0, description: 'List price for day of the week.' }),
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
      t.Null(),
    ]),
    deliveryOnWeekends: t.Boolean(),
    exclusiveToDeliveryPoints: t.Boolean(),
    factorCubicWeight: t.Number(),
    freightTableProcessStatus: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
    }),
    freightTableValueError: t.Union([t.String(), t.Null()]),
    freightValue: t.Array(t.String(), { description: '' }),
    id: t.String(),
    isPolygon: t.Boolean(),
    maxDimension: t.Object(
      {
        height: t.Number(),
        length: t.Number(),
        maxSumDimension: t.Number(),
        weight: t.Number(),
        width: t.Number(),
      },
      {
        example: { height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 },
        title: 'MaxDimension2',
      },
    ),
    maxRangeDelivery: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    minimunCubicWeight: t.Number(),
    modals: t.Array(t.String(), { description: '' }),
    name: t.String(),
    numberOfItemsPerShipment: t.Union([t.String(), t.Null()]),
    onlyItemsWithDefinedModal: t.Boolean(),
    scheduledDelivery: t.Boolean(),
    slaType: t.String(),
  },
  {
    example: {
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
    title: 'carrierbyid',
  },
)
