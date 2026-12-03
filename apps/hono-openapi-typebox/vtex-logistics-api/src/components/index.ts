import { Type, type Static } from 'typebox'

export const AddressSchema = Type.Object(
  {
    city: Type.String(),
    complement: Type.String(),
    coordinates: Type.Union([Type.String(), Type.Null()]),
    country: Type.Object(
      { acronym: Type.String(), name: Type.String() },
      { examples: [{ acronym: 'BRA', name: 'Brazil' }] },
    ),
    neighborhood: Type.String(),
    number: Type.String(),
    postalCode: Type.String(),
    state: Type.String(),
    street: Type.String(),
  },
  {
    ref: 'Address',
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
  },
)

export type Address = Static<typeof AddressSchema>

export const Address1Schema = Type.Object(
  {
    city: Type.String(),
    complement: Type.String(),
    coordinates: Type.Array(Type.Array(Type.Number())),
    country: Type.Object(
      { acronym: Type.String(), name: Type.String() },
      { examples: [{ acronym: 'BRA', name: 'Brazil' }] },
    ),
    neighborhood: Type.String(),
    number: Type.String(),
    postalCode: Type.String(),
    state: Type.String(),
    street: Type.String(),
  },
  {
    ref: 'Address1',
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
  },
)

export type Address1 = Static<typeof Address1Schema>

export const Address2Schema = Type.Object(
  {
    city: Type.String(),
    complement: Type.String(),
    country: Type.Object(
      { acronym: Type.String(), name: Type.String() },
      { examples: [{ acronym: 'BRA', name: 'Brazil' }] },
    ),
    location: Type.Object(
      { latitude: Type.Number(), longitude: Type.Number() },
      { examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }] },
    ),
    neighborhood: Type.String(),
    number: Type.String(),
    postalCode: Type.String(),
    reference: Type.Union([Type.String(), Type.Null()]),
    state: Type.String(),
    street: Type.String(),
  },
  {
    ref: 'Address2',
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
  },
)

export type Address2 = Static<typeof Address2Schema>

export const Address4Schema = Type.Object(
  {
    city: Type.String(),
    complement: Type.String(),
    country: Type.Object(
      { acronym: Type.String(), name: Type.String() },
      { examples: [{ acronym: 'BRA', name: 'Brazil' }] },
    ),
    location: Type.Object(
      { latitude: Type.Number(), longitude: Type.Number() },
      { examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }] },
    ),
    neighborhood: Type.String(),
    number: Type.String(),
    postalCode: Type.String(),
    state: Type.String(),
    street: Type.String(),
  },
  {
    ref: 'Address4',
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
  },
)

export type Address4 = Static<typeof Address4Schema>

export const BalanceSchema = Type.Object(
  {
    hasUnlimitedQuantity: Type.Boolean(),
    reservedQuantity: Type.Integer(),
    totalQuantity: Type.Integer(),
    warehouseId: Type.String(),
    warehouseName: Type.String(),
  },
  {
    ref: 'Balance',
    examples: [
      {
        hasUnlimitedQuantity: false,
        reservedQuantity: 9,
        totalQuantity: 101,
        warehouseId: '1937054',
        warehouseName: 'Estoque A',
      },
    ],
  },
)

export type Balance = Static<typeof BalanceSchema>

export const BusinessHourSchema = Type.Object(
  { closingTime: Type.String(), dayOfWeek: Type.Integer(), openingTime: Type.String() },
  {
    ref: 'BusinessHour',
    examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }],
  },
)

export type BusinessHour = Static<typeof BusinessHourSchema>

export const CalculateSLARequestSchema = Type.Object(
  {
    items: Type.Array(
      Type.Object(
        {
          additionalHandlingTime: Type.String(),
          dimension: Type.Object(
            {
              height: Type.Integer(),
              length: Type.Integer(),
              weight: Type.Integer(),
              width: Type.Integer(),
            },
            { examples: [{ height: 1, length: 1, weight: 150, width: 1 }] },
          ),
          groupItemId: Type.Union([Type.String(), Type.Null()]),
          id: Type.String(),
          kitItem: Type.Array(
            Type.Object(
              {
                additionalHandlingTime: Type.String(),
                dimension: Type.Object(
                  {
                    height: Type.Integer(),
                    length: Type.Integer(),
                    weight: Type.Integer(),
                    width: Type.Integer(),
                  },
                  { examples: [{ height: 1, length: 1, weight: 150, width: 1 }] },
                ),
                groupItemId: Type.Union([Type.String(), Type.Null()]),
                id: Type.String(),
                kitItem: Type.Array(Type.String(), { description: '' }),
                price: Type.Integer(),
                quantity: Type.Integer(),
              },
              {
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
              },
            ),
            { description: '' },
          ),
          price: Type.Integer(),
          quantity: Type.Integer(),
        },
        {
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
        },
      ),
      { description: '' },
    ),
    location: Type.Object(
      {
        country: Type.String(),
        point: Type.Array(Type.Number(), { description: '' }),
        zipCode: Type.String(),
      },
      {
        examples: [
          { country: 'BRA', point: [-43.32475950000003, -22.9999575], zipCode: '22780084' },
        ],
      },
    ),
    salesChannel: Type.String(),
  },
  {
    ref: 'CalculateSLARequest',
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
  },
)

export type CalculateSLARequest = Static<typeof CalculateSLARequestSchema>

export const CountrySchema = Type.Object(
  { acronym: Type.String(), name: Type.String() },
  { ref: 'Country', examples: [{ acronym: 'BRA', name: 'Brazil' }] },
)

export type Country = Static<typeof CountrySchema>

export const CreateReservationSchema = Type.Object(
  {
    AuthorizedDateUtc: Type.String(),
    CanceledDateUtc: Type.String(),
    ConfirmedDateUtc: Type.String(),
    Errors: Type.Array(Type.String(), { description: '' }),
    IsSucess: Type.Boolean(),
    LastUpdateDateUtc: Type.String(),
    LockId: Type.String(),
    MaximumConfirmationDateUtc: Type.String(),
    PickupPointItemOptions: Type.Union([Type.String(), Type.Null()]),
    ReservationDateUtc: Type.String(),
    SalesChannel: Type.String(),
    SlaRequest: Type.Array(
      Type.Object(
        {
          deliveryWindows: Type.Union([Type.String(), Type.Null()]),
          dockId: Type.String(),
          dockTime: Type.String(),
          freightTableId: Type.String(),
          freightTableName: Type.String(),
          item: Type.Object(
            {
              additionalHandlingTime: Type.String(),
              dimension: Type.Object(
                {
                  height: Type.Number(),
                  length: Type.Number(),
                  maxSumDimension: Type.Number(),
                  weight: Type.Number(),
                  width: Type.Number(),
                },
                {
                  examples: [
                    { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
                  ],
                },
              ),
              groupItemId: Type.Union([Type.String(), Type.Null()]),
              id: Type.String(),
              kitItem: Type.Array(Type.String(), { description: '' }),
              modal: Type.Union([Type.String(), Type.Null()]),
              price: Type.Number(),
              quantity: Type.Integer(),
              unlimitedQuantity: Type.Boolean(),
            },
            {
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
            },
          ),
          listPrice: Type.Number(),
          location: Type.Object(
            {
              country: Type.String(),
              deliveryPointId: Type.Union([Type.String(), Type.Null()]),
              inStore: Type.Object(
                { IsCheckedIn: Type.Boolean(), StoreId: Type.String() },
                { examples: [{ IsCheckedIn: false, StoreId: '180082' }] },
              ),
              point: Type.Union([Type.String(), Type.Null()]),
              zipCode: Type.String(),
            },
            {
              examples: [
                {
                  country: 'BRA',
                  deliveryPointId: null,
                  inStore: { IsCheckedIn: false, StoreId: '180082' },
                  point: null,
                  zipCode: '22220070',
                },
              ],
            },
          ),
          pickupStoreInfo: Type.Union([Type.String(), Type.Null()]),
          promotionalPrice: Type.Number(),
          slaType: Type.String(),
          slaTypeName: Type.String(),
          timeToDockPlusDockTime: Type.String(),
          totalTime: Type.String(),
          transitTime: Type.String(),
          wareHouseId: Type.String(),
          wmsEndPoint: Type.String(),
        },
        {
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
        },
      ),
      { description: '' },
    ),
    Status: Type.Integer(),
  },
  {
    ref: 'CreateReservation',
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
  },
)

export type CreateReservation = Static<typeof CreateReservationSchema>

export const CreateReservationRequestSchema = Type.Object(
  {
    autorizationExpirationTTL: Type.String(),
    deliveryItemOptions: Type.Array(
      Type.Object(
        {
          aditionalTimeBlockedDays: Type.String(),
          deliveryWindows: Type.Array(Type.String(), { description: '' }),
          dockId: Type.String(),
          dockTime: Type.String(),
          item: Type.Object(
            {
              additionalHandlingTime: Type.String(),
              dimension: Type.Object(
                {
                  height: Type.Integer(),
                  length: Type.Integer(),
                  weight: Type.Integer(),
                  width: Type.Integer(),
                },
                { examples: [{ height: 1, length: 1, weight: 150, width: 1 }] },
              ),
              groupItemId: Type.Union([Type.String(), Type.Null()]),
              id: Type.String(),
              kitItem: Type.Array(Type.String(), { description: '' }),
              price: Type.Integer(),
              quantity: Type.Integer(),
            },
            {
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
            },
          ),
          listPrice: Type.Number(),
          location: Type.Object(
            {
              country: Type.String(),
              inStore: Type.Object(
                { IsCheckedIn: Type.Boolean(), StoreId: Type.Union([Type.String(), Type.Null()]) },
                { examples: [{ IsCheckedIn: false, StoreId: null }] },
              ),
              zipCode: Type.String(),
            },
            {
              examples: [
                {
                  country: 'BRA',
                  inStore: { IsCheckedIn: false, StoreId: null },
                  zipCode: '22220070',
                },
              ],
            },
          ),
          promotionalPrice: Type.Number(),
          slaType: Type.String(),
          slaTypeName: Type.String(),
          timeToDockPlusDockTime: Type.String(),
          totalTime: Type.String(),
          transitTime: Type.String(),
          wareHouseId: Type.Union([Type.String(), Type.Null()]),
        },
        {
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
        },
      ),
      { description: '' },
    ),
    lockId: Type.Union([Type.String(), Type.Null()]),
    salesChannel: Type.String(),
  },
  {
    ref: 'CreateReservationRequest',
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
  },
)

export type CreateReservationRequest = Static<typeof CreateReservationRequestSchema>

export const CreateUpdateSchema = Type.Object(
  {
    address: Type.Object(
      {
        city: Type.String(),
        complement: Type.String(),
        country: Type.Object(
          { acronym: Type.String(), name: Type.String() },
          { examples: [{ acronym: 'BRA', name: 'Brazil' }] },
        ),
        location: Type.Object(
          { latitude: Type.Number(), longitude: Type.Number() },
          { examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }] },
        ),
        neighborhood: Type.String(),
        number: Type.String(),
        postalCode: Type.String(),
        reference: Type.Union([Type.String(), Type.Null()]),
        state: Type.String(),
        street: Type.String(),
      },
      {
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
      },
    ),
    businessHours: Type.Array(
      Type.Object(
        { closingTime: Type.String(), dayOfWeek: Type.Integer(), openingTime: Type.String() },
        { examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }] },
      ),
      { description: '' },
    ),
    description: Type.String(),
    formatted_address: Type.String(),
    id: Type.String(),
    instructions: Type.String(),
    isActive: Type.Boolean(),
    name: Type.String(),
    pickupHolidays: Type.Array(Type.String(), { description: '' }),
    tagsLabel: Type.Array(Type.String(), { description: '' }),
  },
  {
    ref: 'CreateUpdate',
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
  },
)

export type CreateUpdate = Static<typeof CreateUpdateSchema>

export const CreateUpdateCarrierDeliveryWindowsRequestSchema = Type.Object(
  {
    carrierSchedule: Type.Array(Type.String(), { description: '' }),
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
    deliveryOnWeekends: Type.Boolean(),
    factorCubicWeight: Type.Union([Type.String(), Type.Null()]),
    id: Type.String(),
    maxDimension: Type.Object(
      {
        height: Type.Union([Type.String(), Type.Null()]),
        length: Type.Union([Type.String(), Type.Null()]),
        maxSumDimension: Type.Union([Type.String(), Type.Null()]),
      },
      { examples: [{ height: null, length: null, maxSumDimension: null }] },
    ),
    maxRangeDelivery: Type.Integer(),
    minimunCubicWeight: Type.Union([Type.String(), Type.Null()]),
    modals: Type.Array(Type.String(), { description: '' }),
    name: Type.String(),
    numberOfItemsPerShipment: Type.Union([Type.String(), Type.Null()]),
    onlyItemsWithDefinedModal: Type.Boolean(),
    scheduledDelivery: Type.Boolean(),
    slaType: Type.String(),
  },
  {
    ref: 'CreateUpdateCarrierDeliveryWindowsRequest',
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
  },
)

export type CreateUpdateCarrierDeliveryWindowsRequest = Static<
  typeof CreateUpdateCarrierDeliveryWindowsRequestSchema
>

export const CreateUpdateCarrierRequestSchema = Type.Object(
  {
    carrierSchedule: Type.Array(Type.String(), { description: '' }),
    dayOfWeekBlockeds: Type.Array(Type.String(), { description: '' }),
    dayOfWeekForDelivery: Type.Union([
      Type.Array(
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
      Type.Null(),
    ]),
    deliveryOnWeekends: Type.Boolean(),
    exclusiveToDeliveryPoints: Type.Boolean(),
    factorCubicWeight: Type.Union([Type.String(), Type.Null()]),
    freightTableProcessStatus: Type.Integer(),
    freightTableValueError: Type.Union([Type.String(), Type.Null()]),
    freightValue: Type.Array(Type.String(), { description: '' }),
    id: Type.String(),
    isPolygon: Type.Boolean(),
    maxDimension: Type.Object(
      {
        height: Type.Integer(),
        length: Type.Integer(),
        maxSumDimension: Type.Integer(),
        weight: Type.Integer(),
        width: Type.Integer(),
      },
      { examples: [{ height: 0, length: 0, maxSumDimension: 0, weight: 0, width: 0 }] },
    ),
    maxRangeDelivery: Type.Integer(),
    minimunCubicWeight: Type.Integer(),
    modals: Type.Array(Type.String(), { description: '' }),
    name: Type.String(),
    numberOfItemsPerShipment: Type.Union([Type.String(), Type.Null()]),
    onlyItemsWithDefinedModal: Type.Boolean(),
    scheduledDelivery: Type.Boolean(),
    slaType: Type.String(),
  },
  {
    ref: 'CreateUpdateCarrierRequest',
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
  },
)

export type CreateUpdateCarrierRequest = Static<typeof CreateUpdateCarrierRequestSchema>

export const CreateUpdateDockRequestSchema = Type.Object(
  {
    address: Type.Object(
      {
        city: Type.String(),
        complement: Type.String(),
        coordinates: Type.Array(Type.Array(Type.Number())),
        country: Type.Object(
          { acronym: Type.String(), name: Type.String() },
          { examples: [{ acronym: 'BRA', name: 'Brazil' }] },
        ),
        neighborhood: Type.String(),
        number: Type.String(),
        postalCode: Type.String(),
        state: Type.String(),
        street: Type.String(),
      },
      {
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
      },
    ),
    dockTimeFake: Type.String(),
    freightTableIds: Type.Array(Type.String(), { description: '' }),
    id: Type.String(),
    name: Type.String(),
    pickupStoreInfo: Type.Object(
      {
        additionalInfo: Type.Union([Type.String(), Type.Null()]),
        address: Type.Object(
          {
            city: Type.String(),
            complement: Type.String(),
            coordinates: Type.Union([Type.String(), Type.Null()]),
            country: Type.Object(
              { acronym: Type.String(), name: Type.String() },
              { examples: [{ acronym: 'BRA', name: 'Brazil' }] },
            ),
            neighborhood: Type.String(),
            number: Type.String(),
            postalCode: Type.String(),
            state: Type.String(),
            street: Type.String(),
          },
          {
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
          },
        ),
        dockId: Type.Union([Type.String(), Type.Null()]),
        friendlyName: Type.Union([Type.String(), Type.Null()]),
        isPickupStore: Type.Boolean(),
        storeId: Type.Union([Type.String(), Type.Null()]),
      },
      {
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
      },
    ),
    priority: Type.Integer(),
    salesChannel: Type.Union([Type.String(), Type.Null()]),
    salesChannels: Type.Array(Type.String(), { description: '' }),
    timeFakeOverhead: Type.String(),
    wmsEndPoint: Type.String(),
  },
  {
    ref: 'CreateUpdateDockRequest',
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
  },
)

export type CreateUpdateDockRequest = Static<typeof CreateUpdateDockRequestSchema>

export const CreateUpdateFreightValuesRequestSchema = Type.Object(
  {
    absoluteMoneyCost: Type.String(),
    country: Type.String(),
    maxVolume: Type.Integer(),
    operationType: Type.Integer(),
    polygon: Type.String(),
    pricePercent: Type.Integer(),
    pricePercentByWeight: Type.Integer(),
    timeCost: Type.String(),
    weightEnd: Type.Integer(),
    weightStart: Type.Integer(),
    zipCodeEnd: Type.String(),
    zipCodeStart: Type.String(),
  },
  {
    ref: 'CreateUpdateFreightValuesRequest',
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
  },
)

export type CreateUpdateFreightValuesRequest = Static<typeof CreateUpdateFreightValuesRequestSchema>

export const CreateUpdateHolidayRequestSchema = Type.Object(
  { name: Type.String(), startDate: Type.String() },
  { ref: 'CreateUpdateHolidayRequest', examples: [{ name: 'Natal', startDate: '2016-12-25' }] },
)

export type CreateUpdateHolidayRequest = Static<typeof CreateUpdateHolidayRequestSchema>

export const CreateUpdatePolygonRequestSchema = Type.Object(
  {
    geoShape: Type.Object({ coordinates: Type.Array(Type.Array(Type.Number())) }),
    name: Type.String(),
  },
  { ref: 'CreateUpdatePolygonRequest' },
)

export type CreateUpdatePolygonRequest = Static<typeof CreateUpdatePolygonRequestSchema>

export const CreateUpdateRequestSchema = Type.Object(
  {
    address: Type.Object(
      {
        city: Type.String(),
        complement: Type.String(),
        country: Type.Object(
          { acronym: Type.String(), name: Type.String() },
          { examples: [{ acronym: 'BRA', name: 'Brazil' }] },
        ),
        location: Type.Object(
          { latitude: Type.Number(), longitude: Type.Number() },
          { examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }] },
        ),
        neighborhood: Type.String(),
        number: Type.String(),
        postalCode: Type.String(),
        reference: Type.Union([Type.String(), Type.Null()]),
        state: Type.String(),
        street: Type.String(),
      },
      {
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
      },
    ),
    businessHours: Type.Array(
      Type.Object(
        { closingTime: Type.String(), dayOfWeek: Type.Integer(), openingTime: Type.String() },
        { examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }] },
      ),
      { description: '' },
    ),
    description: Type.String(),
    formatted_address: Type.String(),
    id: Type.String(),
    instructions: Type.String(),
    isActive: Type.Boolean(),
    name: Type.String(),
    tagsLabel: Type.Array(Type.String(), { description: '' }),
  },
  {
    ref: 'CreateUpdateRequest',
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
  },
)

export type CreateUpdateRequest = Static<typeof CreateUpdateRequestSchema>

export const CreateUpdateWarehouseRequestSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    warehouseDocks: Type.Array(
      Type.Object(
        {
          cost: Type.String(),
          costToDisplay: Type.String(),
          dockId: Type.String(),
          name: Type.String(),
          time: Type.String(),
          translateDays: Type.String(),
        },
        {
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
        },
      ),
      { description: '' },
    ),
  },
  {
    ref: 'CreateUpdateWarehouseRequest',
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
  },
)

export type CreateUpdateWarehouseRequest = Static<typeof CreateUpdateWarehouseRequestSchema>

export const DayOfWeekForDeliverySchema = Type.Object(
  {
    dayOfWeek: Type.Integer(),
    deliveryRanges: Type.Array(
      Type.Object(
        { endTime: Type.String(), listPrice: Type.Integer(), startTime: Type.String() },
        { examples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }] },
      ),
      { description: '' },
    ),
  },
  {
    ref: 'DayOfWeekForDelivery',
    examples: [
      {
        dayOfWeek: 0,
        deliveryRanges: [
          { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
          { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
        ],
      },
    ],
  },
)

export type DayOfWeekForDelivery = Static<typeof DayOfWeekForDeliverySchema>

export const DayOfWeekForDelivery1Schema = Type.Object(
  {
    dayOfWeek: Type.Integer(),
    deliveryRanges: Type.Array(
      Type.Object(
        { endTime: Type.String(), listPrice: Type.Number(), startTime: Type.String() },
        { examples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }] },
      ),
      { description: '' },
    ),
  },
  {
    ref: 'DayOfWeekForDelivery1',
    examples: [
      {
        dayOfWeek: 0,
        deliveryRanges: [
          { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
          { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
        ],
      },
    ],
  },
)

export type DayOfWeekForDelivery1 = Static<typeof DayOfWeekForDelivery1Schema>

export const DeliveryItemOptionSchema = Type.Object(
  {
    aditionalTimeBlockedDays: Type.String(),
    deliveryWindows: Type.Array(Type.String(), { description: '' }),
    dockId: Type.String(),
    dockTime: Type.String(),
    item: Type.Object(
      {
        additionalHandlingTime: Type.String(),
        dimension: Type.Object(
          {
            height: Type.Integer(),
            length: Type.Integer(),
            weight: Type.Integer(),
            width: Type.Integer(),
          },
          { examples: [{ height: 1, length: 1, weight: 150, width: 1 }] },
        ),
        groupItemId: Type.Union([Type.String(), Type.Null()]),
        id: Type.String(),
        kitItem: Type.Array(Type.String(), { description: '' }),
        price: Type.Integer(),
        quantity: Type.Integer(),
      },
      {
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
      },
    ),
    listPrice: Type.Number(),
    location: Type.Object(
      {
        country: Type.String(),
        inStore: Type.Object(
          { IsCheckedIn: Type.Boolean(), StoreId: Type.Union([Type.String(), Type.Null()]) },
          { examples: [{ IsCheckedIn: false, StoreId: null }] },
        ),
        zipCode: Type.String(),
      },
      {
        examples: [
          { country: 'BRA', inStore: { IsCheckedIn: false, StoreId: null }, zipCode: '22220070' },
        ],
      },
    ),
    promotionalPrice: Type.Number(),
    slaType: Type.String(),
    slaTypeName: Type.String(),
    timeToDockPlusDockTime: Type.String(),
    totalTime: Type.String(),
    transitTime: Type.String(),
    wareHouseId: Type.Union([Type.String(), Type.Null()]),
  },
  {
    ref: 'DeliveryItemOption',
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
  },
)

export type DeliveryItemOption = Static<typeof DeliveryItemOptionSchema>

export const DeliveryRangeSchema = Type.Object(
  { endTime: Type.String(), listPrice: Type.Integer(), startTime: Type.String() },
  {
    ref: 'DeliveryRange',
    examples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }],
  },
)

export type DeliveryRange = Static<typeof DeliveryRangeSchema>

export const DeliveryRange1Schema = Type.Object(
  { endTime: Type.String(), listPrice: Type.Number(), startTime: Type.String() },
  {
    ref: 'DeliveryRange1',
    examples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }],
  },
)

export type DeliveryRange1 = Static<typeof DeliveryRange1Schema>

export const DeliveryWindowSchema = Type.Object(
  {
    endDateUtc: Type.Optional(Type.String()),
    listPrice: Type.Optional(Type.Number()),
    startDateUtc: Type.Optional(Type.String()),
  },
  {
    ref: 'DeliveryWindow',
    examples: [
      {
        endDateUtc: '2016-04-20T12:00:00+00:00',
        listPrice: 10,
        startDateUtc: '2016-04-20T08:00:00+00:00',
      },
    ],
  },
)

export type DeliveryWindow = Static<typeof DeliveryWindowSchema>

export const DimensionSchema = Type.Object(
  { height: Type.Integer(), length: Type.Integer(), weight: Type.Integer(), width: Type.Integer() },
  { ref: 'Dimension', examples: [{ height: 1, length: 1, weight: 150, width: 1 }] },
)

export type Dimension = Static<typeof DimensionSchema>

export const Dimension1Schema = Type.Object(
  {
    height: Type.Number(),
    length: Type.Number(),
    maxSumDimension: Type.Number(),
    weight: Type.Number(),
    width: Type.Number(),
  },
  {
    ref: 'Dimension1',
    examples: [{ height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 }],
  },
)

export type Dimension1 = Static<typeof Dimension1Schema>

export const ErrorSchema = Type.Object(
  { code: Type.String(), message: Type.String() },
  { ref: 'Error', examples: [{ code: '429', message: 'Too many active reservation!' }] },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorbytoomanyactivereservationsSchema = Type.Object(
  {
    error: Type.Object(
      { code: Type.String(), message: Type.String() },
      { examples: [{ code: '429', message: 'Too many active reservation!' }] },
    ),
  },
  {
    ref: 'Errorbytoomanyactivereservations',
    examples: [{ error: { code: '429', message: 'Too many active reservation!' } }],
  },
)

export type Errorbytoomanyactivereservations = Static<typeof ErrorbytoomanyactivereservationsSchema>

export const GeoShapeSchema = Type.Object(
  { coordinates: Type.Array(Type.Array(Type.Number())) },
  { ref: 'GeoShape' },
)

export type GeoShape = Static<typeof GeoShapeSchema>

export const GetByIdSchema = Type.Object(
  {
    address: Type.Object(
      {
        city: Type.String(),
        complement: Type.String(),
        country: Type.Object(
          { acronym: Type.String(), name: Type.String() },
          { examples: [{ acronym: 'BRA', name: 'Brazil' }] },
        ),
        location: Type.Object(
          { latitude: Type.Number(), longitude: Type.Number() },
          { examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }] },
        ),
        neighborhood: Type.String(),
        number: Type.String(),
        postalCode: Type.String(),
        state: Type.String(),
        street: Type.String(),
      },
      {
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
      },
    ),
    businessHours: Type.Array(
      Type.Object(
        { closingTime: Type.String(), dayOfWeek: Type.Integer(), openingTime: Type.String() },
        { examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }] },
      ),
      { description: '' },
    ),
    description: Type.String(),
    formatted_address: Type.String(),
    id: Type.String(),
    instructions: Type.String(),
    isActive: Type.Boolean(),
    name: Type.String(),
    warehouseId: Type.Union([Type.String(), Type.Null()]),
  },
  {
    ref: 'GetById',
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
  },
)

export type GetById = Static<typeof GetByIdSchema>

export const InStoreSchema = Type.Object(
  { IsCheckedIn: Type.Boolean(), StoreId: Type.Union([Type.String(), Type.Null()]) },
  { ref: 'InStore', examples: [{ IsCheckedIn: false, StoreId: null }] },
)

export type InStore = Static<typeof InStoreSchema>

export const InStore1Schema = Type.Object(
  { IsCheckedIn: Type.Boolean(), StoreId: Type.String() },
  { ref: 'InStore1', examples: [{ IsCheckedIn: false, StoreId: '180082' }] },
)

export type InStore1 = Static<typeof InStore1Schema>

export const ItemSchema = Type.Object(
  {
    additionalHandlingTime: Type.String(),
    dimension: Type.Object(
      {
        height: Type.Integer(),
        length: Type.Integer(),
        weight: Type.Integer(),
        width: Type.Integer(),
      },
      { examples: [{ height: 1, length: 1, weight: 150, width: 1 }] },
    ),
    groupItemId: Type.Union([Type.String(), Type.Null()]),
    id: Type.String(),
    kitItem: Type.Array(Type.String(), { description: '' }),
    price: Type.Integer(),
    quantity: Type.Integer(),
  },
  {
    ref: 'Item',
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
  },
)

export type Item = Static<typeof ItemSchema>

export const Item1Schema = Type.Object(
  {
    additionalHandlingTime: Type.String(),
    dimension: Type.Object(
      {
        height: Type.Number(),
        length: Type.Number(),
        maxSumDimension: Type.Number(),
        weight: Type.Number(),
        width: Type.Number(),
      },
      { examples: [{ height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 }] },
    ),
    groupItemId: Type.Union([Type.String(), Type.Null()]),
    id: Type.String(),
    kitItem: Type.Array(Type.String(), { description: '' }),
    modal: Type.Union([Type.String(), Type.Null()]),
    price: Type.Number(),
    quantity: Type.Integer(),
    unlimitedQuantity: Type.Boolean(),
  },
  {
    ref: 'Item1',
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
  },
)

export type Item1 = Static<typeof Item1Schema>

export const Item3Schema = Type.Object(
  {
    additionalHandlingTime: Type.String(),
    dimension: Type.Object(
      {
        height: Type.Integer(),
        length: Type.Integer(),
        weight: Type.Integer(),
        width: Type.Integer(),
      },
      { examples: [{ height: 1, length: 1, weight: 150, width: 1 }] },
    ),
    groupItemId: Type.Union([Type.String(), Type.Null()]),
    id: Type.String(),
    kitItem: Type.Array(
      Type.Object(
        {
          additionalHandlingTime: Type.String(),
          dimension: Type.Object(
            {
              height: Type.Integer(),
              length: Type.Integer(),
              weight: Type.Integer(),
              width: Type.Integer(),
            },
            { examples: [{ height: 1, length: 1, weight: 150, width: 1 }] },
          ),
          groupItemId: Type.Union([Type.String(), Type.Null()]),
          id: Type.String(),
          kitItem: Type.Array(Type.String(), { description: '' }),
          price: Type.Integer(),
          quantity: Type.Integer(),
        },
        {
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
        },
      ),
      { description: '' },
    ),
    price: Type.Integer(),
    quantity: Type.Integer(),
  },
  {
    ref: 'Item3',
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
  },
)

export type Item3 = Static<typeof Item3Schema>

export const KitItemSchema = Type.Object(
  {
    additionalHandlingTime: Type.String(),
    dimension: Type.Object(
      {
        height: Type.Integer(),
        length: Type.Integer(),
        weight: Type.Integer(),
        width: Type.Integer(),
      },
      { examples: [{ height: 1, length: 1, weight: 150, width: 1 }] },
    ),
    groupItemId: Type.Union([Type.String(), Type.Null()]),
    id: Type.String(),
    kitItem: Type.Array(Type.String(), { description: '' }),
    price: Type.Integer(),
    quantity: Type.Integer(),
  },
  {
    ref: 'KitItem',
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
  },
)

export type KitItem = Static<typeof KitItemSchema>

export const ListAllAarehousesSchema = Type.Object(
  {
    id: Type.String(),
    name: Type.String(),
    warehouseDocks: Type.Array(
      Type.Object(
        { cost: Type.Number(), dockId: Type.String(), time: Type.String() },
        { examples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }] },
      ),
      { description: '' },
    ),
  },
  {
    ref: 'ListAllAarehouses',
    examples: [
      {
        id: '1937054',
        name: 'Estoque A',
        warehouseDocks: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
      },
    ],
  },
)

export type ListAllAarehouses = Static<typeof ListAllAarehousesSchema>

export const ListAllDocksSchema = Type.Object(
  {
    dockTimeFake: Type.String(),
    freightTableIds: Type.Array(Type.String(), { description: '' }),
    id: Type.String(),
    name: Type.String(),
    pickupStoreInfo: Type.Object(
      {
        additionalInfo: Type.Union([Type.String(), Type.Null()]),
        address: Type.Union([Type.String(), Type.Null()]),
        dockId: Type.Union([Type.String(), Type.Null()]),
        friendlyName: Type.Union([Type.String(), Type.Null()]),
        isPickupStore: Type.Boolean(),
        storeId: Type.Union([Type.String(), Type.Null()]),
      },
      {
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
      },
    ),
    priority: Type.Integer(),
    salesChannel: Type.Union([Type.String(), Type.Null()]),
    salesChannels: Type.Array(Type.String(), { description: '' }),
    timeFakeOverhead: Type.String(),
    wmsEndPoint: Type.String(),
  },
  {
    ref: 'ListAllDocks',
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
  },
)

export type ListAllDocks = Static<typeof ListAllDocksSchema>

export const ListFreightValuesSchema = Type.Object(
  {
    absoluteMoneyCost: Type.Number(),
    country: Type.String(),
    maxVolume: Type.Number(),
    minimumValueInsurance: Type.Number(),
    operationType: Type.Integer(),
    polygon: Type.String(),
    pricePercent: Type.Number(),
    pricePercentByWeight: Type.Number(),
    restrictedFreights: Type.Array(Type.String(), { description: '' }),
    timeCost: Type.String(),
    weightEnd: Type.Number(),
    weightStart: Type.Number(),
    zipCodeEnd: Type.String(),
    zipCodeStart: Type.String(),
  },
  {
    ref: 'ListFreightValues',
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
  },
)

export type ListFreightValues = Static<typeof ListFreightValuesSchema>

export const ListInventoryBySKUSchema = Type.Object(
  {
    balance: Type.Array(
      Type.Object(
        {
          hasUnlimitedQuantity: Type.Boolean(),
          reservedQuantity: Type.Integer(),
          totalQuantity: Type.Integer(),
          warehouseId: Type.String(),
          warehouseName: Type.String(),
        },
        {
          examples: [
            {
              hasUnlimitedQuantity: false,
              reservedQuantity: 9,
              totalQuantity: 101,
              warehouseId: '1937054',
              warehouseName: 'Estoque A',
            },
          ],
        },
      ),
      { description: '' },
    ),
    skuId: Type.String(),
  },
  {
    ref: 'ListInventoryBySKU',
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
  },
)

export type ListInventoryBySKU = Static<typeof ListInventoryBySKUSchema>

export const ListReservationByWarehouseAndSKUSchema = Type.Object(
  {
    aditionalTimeBlockedDays: Type.String(),
    availabilityQuantity: Type.Integer(),
    carrierSchedule: Type.Array(Type.String(), { description: '' }),
    coordinates: Type.Union([Type.String(), Type.Null()]),
    deliveryOnWeekends: Type.Boolean(),
    deliveryWindows: Type.Array(
      Type.Object(
        {
          endDateUtc: Type.Optional(Type.String()),
          listPrice: Type.Optional(Type.Number()),
          startDateUtc: Type.Optional(Type.String()),
        },
        {
          examples: [
            {
              endDateUtc: '2016-04-20T12:00:00+00:00',
              listPrice: 10,
              startDateUtc: '2016-04-20T08:00:00+00:00',
            },
          ],
        },
      ),
      { description: '' },
    ),
    dockId: Type.String(),
    dockTime: Type.String(),
    freightTableId: Type.String(),
    freightTableName: Type.String(),
    itemId: Type.String(),
    listPrice: Type.Number(),
    location: Type.Object(
      {
        country: Type.String(),
        deliveryPointId: Type.Union([Type.String(), Type.Null()]),
        inStore: Type.Object(
          { IsCheckedIn: Type.Boolean(), StoreId: Type.String() },
          { examples: [{ IsCheckedIn: false, StoreId: '180082' }] },
        ),
        point: Type.Union([Type.String(), Type.Null()]),
        zipCode: Type.String(),
      },
      {
        examples: [
          {
            country: 'BRA',
            deliveryPointId: null,
            inStore: { IsCheckedIn: false, StoreId: '180082' },
            point: null,
            zipCode: '22220070',
          },
        ],
      },
    ),
    pickupStoreInfo: Type.Union([Type.String(), Type.Null()]),
    quantity: Type.Integer(),
    restrictedFreight: Type.Union([Type.String(), Type.Null()]),
    salesChannel: Type.String(),
    slaType: Type.String(),
    slaTypeName: Type.String(),
    timeToDockPlusDockTime: Type.String(),
    totalTime: Type.String(),
    transitTime: Type.String(),
    wareHouseId: Type.String(),
  },
  {
    ref: 'ListReservationByWarehouseAndSKU',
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
  },
)

export type ListReservationByWarehouseAndSKU = Static<typeof ListReservationByWarehouseAndSKUSchema>

export const LocationSchema = Type.Object(
  {
    country: Type.String(),
    inStore: Type.Object(
      { IsCheckedIn: Type.Boolean(), StoreId: Type.Union([Type.String(), Type.Null()]) },
      { examples: [{ IsCheckedIn: false, StoreId: null }] },
    ),
    zipCode: Type.String(),
  },
  {
    ref: 'Location',
    examples: [
      { country: 'BRA', inStore: { IsCheckedIn: false, StoreId: null }, zipCode: '22220070' },
    ],
  },
)

export type Location = Static<typeof LocationSchema>

export const Location1Schema = Type.Object(
  {
    country: Type.String(),
    deliveryPointId: Type.Union([Type.String(), Type.Null()]),
    inStore: Type.Object(
      { IsCheckedIn: Type.Boolean(), StoreId: Type.String() },
      { examples: [{ IsCheckedIn: false, StoreId: '180082' }] },
    ),
    point: Type.Union([Type.String(), Type.Null()]),
    zipCode: Type.String(),
  },
  {
    ref: 'Location1',
    examples: [
      {
        country: 'BRA',
        deliveryPointId: null,
        inStore: { IsCheckedIn: false, StoreId: '180082' },
        point: null,
        zipCode: '22220070',
      },
    ],
  },
)

export type Location1 = Static<typeof Location1Schema>

export const Location3Schema = Type.Object(
  {
    country: Type.String(),
    point: Type.Array(Type.Number(), { description: '' }),
    zipCode: Type.String(),
  },
  {
    ref: 'Location3',
    examples: [{ country: 'BRA', point: [-43.32475950000003, -22.9999575], zipCode: '22780084' }],
  },
)

export type Location3 = Static<typeof Location3Schema>

export const Location5Schema = Type.Object(
  { latitude: Type.Number(), longitude: Type.Number() },
  {
    ref: 'Location5',
    examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
  },
)

export type Location5 = Static<typeof Location5Schema>

export const MaxDimensionSchema = Type.Object(
  {
    height: Type.Integer(),
    length: Type.Integer(),
    maxSumDimension: Type.Integer(),
    weight: Type.Integer(),
    width: Type.Integer(),
  },
  {
    ref: 'MaxDimension',
    examples: [{ height: 0, length: 0, maxSumDimension: 0, weight: 0, width: 0 }],
  },
)

export type MaxDimension = Static<typeof MaxDimensionSchema>

export const MaxDimension1Schema = Type.Object(
  {
    height: Type.Union([Type.String(), Type.Null()]),
    length: Type.Union([Type.String(), Type.Null()]),
    maxSumDimension: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'MaxDimension1', examples: [{ height: null, length: null, maxSumDimension: null }] },
)

export type MaxDimension1 = Static<typeof MaxDimension1Schema>

export const MaxDimension2Schema = Type.Object(
  {
    height: Type.Number(),
    length: Type.Number(),
    maxSumDimension: Type.Number(),
    weight: Type.Number(),
    width: Type.Number(),
  },
  {
    ref: 'MaxDimension2',
    examples: [{ height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 }],
  },
)

export type MaxDimension2 = Static<typeof MaxDimension2Schema>

export const PickupStoreInfoSchema = Type.Object(
  {
    additionalInfo: Type.Union([Type.String(), Type.Null()]),
    address: Type.Object(
      {
        city: Type.String(),
        complement: Type.String(),
        coordinates: Type.Union([Type.String(), Type.Null()]),
        country: Type.Object(
          { acronym: Type.String(), name: Type.String() },
          { examples: [{ acronym: 'BRA', name: 'Brazil' }] },
        ),
        neighborhood: Type.String(),
        number: Type.String(),
        postalCode: Type.String(),
        state: Type.String(),
        street: Type.String(),
      },
      {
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
      },
    ),
    dockId: Type.Union([Type.String(), Type.Null()]),
    friendlyName: Type.Union([Type.String(), Type.Null()]),
    isPickupStore: Type.Boolean(),
    storeId: Type.Union([Type.String(), Type.Null()]),
  },
  {
    ref: 'PickupStoreInfo',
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
  },
)

export type PickupStoreInfo = Static<typeof PickupStoreInfoSchema>

export const PickupStoreInfo1Schema = Type.Object(
  {
    additionalInfo: Type.Union([Type.String(), Type.Null()]),
    address: Type.Union([Type.String(), Type.Null()]),
    dockId: Type.Union([Type.String(), Type.Null()]),
    friendlyName: Type.Union([Type.String(), Type.Null()]),
    isPickupStore: Type.Boolean(),
    storeId: Type.Union([Type.String(), Type.Null()]),
  },
  {
    ref: 'PickupStoreInfo1',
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
  },
)

export type PickupStoreInfo1 = Static<typeof PickupStoreInfo1Schema>

export const SlaRequestSchema = Type.Object(
  {
    deliveryWindows: Type.Union([Type.String(), Type.Null()]),
    dockId: Type.String(),
    dockTime: Type.String(),
    freightTableId: Type.String(),
    freightTableName: Type.String(),
    item: Type.Object(
      {
        additionalHandlingTime: Type.String(),
        dimension: Type.Object(
          {
            height: Type.Number(),
            length: Type.Number(),
            maxSumDimension: Type.Number(),
            weight: Type.Number(),
            width: Type.Number(),
          },
          { examples: [{ height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 }] },
        ),
        groupItemId: Type.Union([Type.String(), Type.Null()]),
        id: Type.String(),
        kitItem: Type.Array(Type.String(), { description: '' }),
        modal: Type.Union([Type.String(), Type.Null()]),
        price: Type.Number(),
        quantity: Type.Integer(),
        unlimitedQuantity: Type.Boolean(),
      },
      {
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
      },
    ),
    listPrice: Type.Number(),
    location: Type.Object(
      {
        country: Type.String(),
        deliveryPointId: Type.Union([Type.String(), Type.Null()]),
        inStore: Type.Object(
          { IsCheckedIn: Type.Boolean(), StoreId: Type.String() },
          { examples: [{ IsCheckedIn: false, StoreId: '180082' }] },
        ),
        point: Type.Union([Type.String(), Type.Null()]),
        zipCode: Type.String(),
      },
      {
        examples: [
          {
            country: 'BRA',
            deliveryPointId: null,
            inStore: { IsCheckedIn: false, StoreId: '180082' },
            point: null,
            zipCode: '22220070',
          },
        ],
      },
    ),
    pickupStoreInfo: Type.Union([Type.String(), Type.Null()]),
    promotionalPrice: Type.Number(),
    slaType: Type.String(),
    slaTypeName: Type.String(),
    timeToDockPlusDockTime: Type.String(),
    totalTime: Type.String(),
    transitTime: Type.String(),
    wareHouseId: Type.String(),
    wmsEndPoint: Type.String(),
  },
  {
    ref: 'SlaRequest',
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
  },
)

export type SlaRequest = Static<typeof SlaRequestSchema>

export const SuccessSchema = Type.Object(
  {
    availableQuantity: Type.Integer(),
    dispatchedReservationsQuantity: Type.Integer(),
    isUnlimitedQuantity: Type.Boolean(),
    quantity: Type.Integer(),
    skuId: Type.String(),
    totalReservedQuantity: Type.Integer(),
    warehouseId: Type.String(),
  },
  {
    ref: 'Success',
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
  },
)

export type Success = Static<typeof SuccessSchema>

export const UpdateInventoryBySkuandWarehouseRequestSchema = Type.Object(
  {
    dateUtcOnBalanceSystem: Type.Union([Type.String(), Type.Null()]),
    quantity: Type.Integer(),
    unlimitedQuantity: Type.Boolean(),
  },
  {
    ref: 'UpdateInventoryBySkuandWarehouseRequest',
    examples: [{ dateUtcOnBalanceSystem: null, quantity: 101, unlimitedQuantity: false }],
  },
)

export type UpdateInventoryBySkuandWarehouseRequest = Static<
  typeof UpdateInventoryBySkuandWarehouseRequestSchema
>

export const WarehouseDockSchema = Type.Object(
  {
    cost: Type.String(),
    costToDisplay: Type.String(),
    dockId: Type.String(),
    name: Type.String(),
    time: Type.String(),
    translateDays: Type.String(),
  },
  {
    ref: 'WarehouseDock',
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
  },
)

export type WarehouseDock = Static<typeof WarehouseDockSchema>

export const WarehouseDock1Schema = Type.Object(
  { cost: Type.Number(), dockId: Type.String(), time: Type.String() },
  { ref: 'WarehouseDock1', examples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }] },
)

export type WarehouseDock1 = Static<typeof WarehouseDock1Schema>

export const AllcarrierSchema = Type.Object(
  {
    carrierSchedule: Type.Array(Type.String(), { description: '' }),
    dayOfWeekBlockeds: Type.Array(Type.String(), { description: '' }),
    dayOfWeekForDelivery: Type.Union([
      Type.Array(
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
      Type.Null(),
    ]),
    deliveryOnWeekends: Type.Boolean(),
    exclusiveToDeliveryPoints: Type.Boolean(),
    factorCubicWeight: Type.Union([Type.Number(), Type.Null()]),
    freightTableProcessStatus: Type.Integer(),
    freightTableValueError: Type.Union([Type.String(), Type.Null()]),
    freightValue: Type.Array(Type.String(), { description: '' }),
    id: Type.String(),
    isPolygon: Type.Boolean(),
    maxDimension: Type.Object(
      {
        height: Type.Number(),
        length: Type.Number(),
        maxSumDimension: Type.Number(),
        weight: Type.Number(),
        width: Type.Number(),
      },
      { examples: [{ height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 }] },
    ),
    maxRangeDelivery: Type.Integer(),
    minimunCubicWeight: Type.Number(),
    modals: Type.Array(Type.String(), { description: '' }),
    name: Type.String(),
    numberOfItemsPerShipment: Type.Union([Type.String(), Type.Null()]),
    onlyItemsWithDefinedModal: Type.Boolean(),
    scheduledDelivery: Type.Boolean(),
    slaType: Type.String(),
  },
  {
    ref: 'allcarrier',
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
  },
)

export type Allcarrier = Static<typeof AllcarrierSchema>

export const CarrierbyidSchema = Type.Object(
  {
    carrierSchedule: Type.Array(Type.String(), { description: '' }),
    dayOfWeekBlockeds: Type.Array(Type.String(), { description: '' }),
    dayOfWeekForDelivery: Type.Union([
      Type.Array(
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
      Type.Null(),
    ]),
    deliveryOnWeekends: Type.Boolean(),
    exclusiveToDeliveryPoints: Type.Boolean(),
    factorCubicWeight: Type.Number(),
    freightTableProcessStatus: Type.Integer(),
    freightTableValueError: Type.Union([Type.String(), Type.Null()]),
    freightValue: Type.Array(Type.String(), { description: '' }),
    id: Type.String(),
    isPolygon: Type.Boolean(),
    maxDimension: Type.Object(
      {
        height: Type.Number(),
        length: Type.Number(),
        maxSumDimension: Type.Number(),
        weight: Type.Number(),
        width: Type.Number(),
      },
      { examples: [{ height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 }] },
    ),
    maxRangeDelivery: Type.Integer(),
    minimunCubicWeight: Type.Number(),
    modals: Type.Array(Type.String(), { description: '' }),
    name: Type.String(),
    numberOfItemsPerShipment: Type.Union([Type.String(), Type.Null()]),
    onlyItemsWithDefinedModal: Type.Boolean(),
    scheduledDelivery: Type.Boolean(),
    slaType: Type.String(),
  },
  {
    ref: 'carrierbyid',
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
  },
)

export type Carrierbyid = Static<typeof CarrierbyidSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
