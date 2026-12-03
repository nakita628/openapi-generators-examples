import * as v from 'valibot'

export const AddressSchema = v.pipe(
  v.pipe(
    v.object({
      city: v.string(),
      complement: v.string(),
      coordinates: v.nullable(v.string()),
      country: v.pipe(
        v.object({ acronym: v.string(), name: v.string() }),
        v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
      ),
      neighborhood: v.string(),
      number: v.string(),
      postalCode: v.string(),
      state: v.string(),
      street: v.string(),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'Address' }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const Address1Schema = v.pipe(
  v.pipe(
    v.object({
      city: v.string(),
      complement: v.string(),
      coordinates: v.array(v.array(v.number())),
      country: v.pipe(
        v.object({ acronym: v.string(), name: v.string() }),
        v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
      ),
      neighborhood: v.string(),
      number: v.string(),
      postalCode: v.string(),
      state: v.string(),
      street: v.string(),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'Address1' }),
)

export type Address1 = v.InferOutput<typeof Address1Schema>

export const Address2Schema = v.pipe(
  v.pipe(
    v.object({
      city: v.string(),
      complement: v.string(),
      country: v.pipe(
        v.object({ acronym: v.string(), name: v.string() }),
        v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
      ),
      location: v.pipe(
        v.object({ latitude: v.number(), longitude: v.number() }),
        v.metadata({
          examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
        }),
      ),
      neighborhood: v.string(),
      number: v.string(),
      postalCode: v.string(),
      reference: v.nullable(v.string()),
      state: v.string(),
      street: v.string(),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'Address2' }),
)

export type Address2 = v.InferOutput<typeof Address2Schema>

export const Address4Schema = v.pipe(
  v.pipe(
    v.object({
      city: v.string(),
      complement: v.string(),
      country: v.pipe(
        v.object({ acronym: v.string(), name: v.string() }),
        v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
      ),
      location: v.pipe(
        v.object({ latitude: v.number(), longitude: v.number() }),
        v.metadata({
          examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
        }),
      ),
      neighborhood: v.string(),
      number: v.string(),
      postalCode: v.string(),
      state: v.string(),
      street: v.string(),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'Address4' }),
)

export type Address4 = v.InferOutput<typeof Address4Schema>

export const BalanceSchema = v.pipe(
  v.pipe(
    v.object({
      hasUnlimitedQuantity: v.boolean(),
      reservedQuantity: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      totalQuantity: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      warehouseId: v.string(),
      warehouseName: v.string(),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'Balance' }),
)

export type Balance = v.InferOutput<typeof BalanceSchema>

export const BusinessHourSchema = v.pipe(
  v.pipe(
    v.object({
      closingTime: v.string(),
      dayOfWeek: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      openingTime: v.string(),
    }),
    v.metadata({ examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }] }),
  ),
  v.metadata({ ref: 'BusinessHour' }),
)

export type BusinessHour = v.InferOutput<typeof BusinessHourSchema>

export const CalculateSLARequestSchema = v.pipe(
  v.pipe(
    v.object({
      items: v.pipe(
        v.array(
          v.pipe(
            v.object({
              additionalHandlingTime: v.string(),
              dimension: v.pipe(
                v.object({
                  height: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  length: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  weight: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  width: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
                v.metadata({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
              ),
              groupItemId: v.nullable(v.string()),
              id: v.string(),
              kitItem: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      additionalHandlingTime: v.string(),
                      dimension: v.pipe(
                        v.object({
                          height: v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          length: v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          weight: v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          width: v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        }),
                        v.metadata({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
                      ),
                      groupItemId: v.nullable(v.string()),
                      id: v.string(),
                      kitItem: v.pipe(v.array(v.string()), v.description('')),
                      price: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      quantity: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                    v.metadata({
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
                  ),
                ),
                v.description(''),
              ),
              price: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              quantity: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
            v.metadata({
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
          ),
        ),
        v.description(''),
      ),
      location: v.pipe(
        v.object({
          country: v.string(),
          point: v.pipe(v.array(v.number()), v.description('')),
          zipCode: v.string(),
        }),
        v.metadata({
          examples: [
            { country: 'BRA', point: [-43.32475950000003, -22.9999575], zipCode: '22780084' },
          ],
        }),
      ),
      salesChannel: v.string(),
    }),
    v.metadata({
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
          location: {
            country: 'BRA',
            point: [-43.32475950000003, -22.9999575],
            zipCode: '22780084',
          },
          salesChannel: '1',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'CalculateSLARequest' }),
)

export type CalculateSLARequest = v.InferOutput<typeof CalculateSLARequestSchema>

export const CountrySchema = v.pipe(
  v.pipe(
    v.object({ acronym: v.string(), name: v.string() }),
    v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
  ),
  v.metadata({ ref: 'Country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const CreateReservationSchema = v.pipe(
  v.pipe(
    v.object({
      AuthorizedDateUtc: v.string(),
      CanceledDateUtc: v.string(),
      ConfirmedDateUtc: v.string(),
      Errors: v.pipe(v.array(v.string()), v.description('')),
      IsSucess: v.boolean(),
      LastUpdateDateUtc: v.string(),
      LockId: v.string(),
      MaximumConfirmationDateUtc: v.string(),
      PickupPointItemOptions: v.nullable(v.string()),
      ReservationDateUtc: v.string(),
      SalesChannel: v.string(),
      SlaRequest: v.pipe(
        v.array(
          v.pipe(
            v.object({
              deliveryWindows: v.nullable(v.string()),
              dockId: v.string(),
              dockTime: v.string(),
              freightTableId: v.string(),
              freightTableName: v.string(),
              item: v.pipe(
                v.object({
                  additionalHandlingTime: v.string(),
                  dimension: v.pipe(
                    v.object({
                      height: v.number(),
                      length: v.number(),
                      maxSumDimension: v.number(),
                      weight: v.number(),
                      width: v.number(),
                    }),
                    v.metadata({
                      examples: [
                        { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
                      ],
                    }),
                  ),
                  groupItemId: v.nullable(v.string()),
                  id: v.string(),
                  kitItem: v.pipe(v.array(v.string()), v.description('')),
                  modal: v.nullable(v.string()),
                  price: v.number(),
                  quantity: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  unlimitedQuantity: v.boolean(),
                }),
                v.metadata({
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
              ),
              listPrice: v.number(),
              location: v.pipe(
                v.object({
                  country: v.string(),
                  deliveryPointId: v.nullable(v.string()),
                  inStore: v.pipe(
                    v.object({ IsCheckedIn: v.boolean(), StoreId: v.string() }),
                    v.metadata({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
                  ),
                  point: v.nullable(v.string()),
                  zipCode: v.string(),
                }),
                v.metadata({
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
              ),
              pickupStoreInfo: v.nullable(v.string()),
              promotionalPrice: v.number(),
              slaType: v.string(),
              slaTypeName: v.string(),
              timeToDockPlusDockTime: v.string(),
              totalTime: v.string(),
              transitTime: v.string(),
              wareHouseId: v.string(),
              wmsEndPoint: v.string(),
            }),
            v.metadata({
              examples: [
                {
                  deliveryWindows: null,
                  dockId: '1_1_1',
                  dockTime: '00:00:00',
                  freightTableId: '11cc4b6',
                  freightTableName: 'Correios PAC',
                  item: {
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
          ),
        ),
        v.description(''),
      ),
      Status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateReservation' }),
)

export type CreateReservation = v.InferOutput<typeof CreateReservationSchema>

export const CreateReservationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      autorizationExpirationTTL: v.string(),
      deliveryItemOptions: v.pipe(
        v.array(
          v.pipe(
            v.object({
              aditionalTimeBlockedDays: v.string(),
              deliveryWindows: v.pipe(v.array(v.string()), v.description('')),
              dockId: v.string(),
              dockTime: v.string(),
              item: v.pipe(
                v.object({
                  additionalHandlingTime: v.string(),
                  dimension: v.pipe(
                    v.object({
                      height: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      length: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      weight: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      width: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                    v.metadata({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
                  ),
                  groupItemId: v.nullable(v.string()),
                  id: v.string(),
                  kitItem: v.pipe(v.array(v.string()), v.description('')),
                  price: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  quantity: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
                v.metadata({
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
              ),
              listPrice: v.number(),
              location: v.pipe(
                v.object({
                  country: v.string(),
                  inStore: v.pipe(
                    v.object({ IsCheckedIn: v.boolean(), StoreId: v.nullable(v.string()) }),
                    v.metadata({ examples: [{ IsCheckedIn: false, StoreId: null }] }),
                  ),
                  zipCode: v.string(),
                }),
                v.metadata({
                  examples: [
                    {
                      country: 'BRA',
                      inStore: { IsCheckedIn: false, StoreId: null },
                      zipCode: '22220070',
                    },
                  ],
                }),
              ),
              promotionalPrice: v.number(),
              slaType: v.string(),
              slaTypeName: v.string(),
              timeToDockPlusDockTime: v.string(),
              totalTime: v.string(),
              transitTime: v.string(),
              wareHouseId: v.nullable(v.string()),
            }),
            v.metadata({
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
          ),
        ),
        v.description(''),
      ),
      lockId: v.nullable(v.string()),
      salesChannel: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateReservationRequest' }),
)

export type CreateReservationRequest = v.InferOutput<typeof CreateReservationRequestSchema>

export const CreateUpdateSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.pipe(
        v.object({
          city: v.string(),
          complement: v.string(),
          country: v.pipe(
            v.object({ acronym: v.string(), name: v.string() }),
            v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
          ),
          location: v.pipe(
            v.object({ latitude: v.number(), longitude: v.number() }),
            v.metadata({
              examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
            }),
          ),
          neighborhood: v.string(),
          number: v.string(),
          postalCode: v.string(),
          reference: v.nullable(v.string()),
          state: v.string(),
          street: v.string(),
        }),
        v.metadata({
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
      ),
      businessHours: v.pipe(
        v.array(
          v.pipe(
            v.object({
              closingTime: v.string(),
              dayOfWeek: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              openingTime: v.string(),
            }),
            v.metadata({
              examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }],
            }),
          ),
        ),
        v.description(''),
      ),
      description: v.string(),
      formatted_address: v.string(),
      id: v.string(),
      instructions: v.string(),
      isActive: v.boolean(),
      name: v.string(),
      pickupHolidays: v.pipe(v.array(v.string()), v.description('')),
      tagsLabel: v.pipe(v.array(v.string()), v.description('')),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateUpdate' }),
)

export type CreateUpdate = v.InferOutput<typeof CreateUpdateSchema>

export const CreateUpdateCarrierDeliveryWindowsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      carrierSchedule: v.pipe(v.array(v.string()), v.description('')),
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
      deliveryOnWeekends: v.boolean(),
      factorCubicWeight: v.nullable(v.string()),
      id: v.string(),
      maxDimension: v.pipe(
        v.object({
          height: v.nullable(v.string()),
          length: v.nullable(v.string()),
          maxSumDimension: v.nullable(v.string()),
        }),
        v.metadata({ examples: [{ height: null, length: null, maxSumDimension: null }] }),
      ),
      maxRangeDelivery: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      minimunCubicWeight: v.nullable(v.string()),
      modals: v.pipe(v.array(v.string()), v.description('')),
      name: v.string(),
      numberOfItemsPerShipment: v.nullable(v.string()),
      onlyItemsWithDefinedModal: v.boolean(),
      scheduledDelivery: v.boolean(),
      slaType: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateUpdateCarrierDeliveryWindowsRequest' }),
)

export type CreateUpdateCarrierDeliveryWindowsRequest = v.InferOutput<
  typeof CreateUpdateCarrierDeliveryWindowsRequestSchema
>

export const CreateUpdateCarrierRequestSchema = v.pipe(
  v.pipe(
    v.object({
      carrierSchedule: v.pipe(v.array(v.string()), v.description('')),
      dayOfWeekBlockeds: v.pipe(v.array(v.string()), v.description('')),
      dayOfWeekForDelivery: v.pipe(
        v.nullable(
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
        ),
        v.description(
          'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
        ),
      ),
      deliveryOnWeekends: v.boolean(),
      exclusiveToDeliveryPoints: v.boolean(),
      factorCubicWeight: v.nullable(v.string()),
      freightTableProcessStatus: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      freightTableValueError: v.nullable(v.string()),
      freightValue: v.pipe(v.array(v.string()), v.description('')),
      id: v.string(),
      isPolygon: v.boolean(),
      maxDimension: v.pipe(
        v.object({
          height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          length: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          maxSumDimension: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
        v.metadata({
          examples: [{ height: 0, length: 0, maxSumDimension: 0, weight: 0, width: 0 }],
        }),
      ),
      maxRangeDelivery: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      minimunCubicWeight: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      modals: v.pipe(v.array(v.string()), v.description('')),
      name: v.string(),
      numberOfItemsPerShipment: v.nullable(v.string()),
      onlyItemsWithDefinedModal: v.boolean(),
      scheduledDelivery: v.boolean(),
      slaType: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateUpdateCarrierRequest' }),
)

export type CreateUpdateCarrierRequest = v.InferOutput<typeof CreateUpdateCarrierRequestSchema>

export const CreateUpdateDockRequestSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.pipe(
        v.object({
          city: v.string(),
          complement: v.string(),
          coordinates: v.array(v.array(v.number())),
          country: v.pipe(
            v.object({ acronym: v.string(), name: v.string() }),
            v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
          ),
          neighborhood: v.string(),
          number: v.string(),
          postalCode: v.string(),
          state: v.string(),
          street: v.string(),
        }),
        v.metadata({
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
      ),
      dockTimeFake: v.string(),
      freightTableIds: v.pipe(v.array(v.string()), v.description('')),
      id: v.string(),
      name: v.string(),
      pickupStoreInfo: v.pipe(
        v.object({
          additionalInfo: v.nullable(v.string()),
          address: v.pipe(
            v.object({
              city: v.string(),
              complement: v.string(),
              coordinates: v.nullable(v.string()),
              country: v.pipe(
                v.object({ acronym: v.string(), name: v.string() }),
                v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
              ),
              neighborhood: v.string(),
              number: v.string(),
              postalCode: v.string(),
              state: v.string(),
              street: v.string(),
            }),
            v.metadata({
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
          ),
          dockId: v.nullable(v.string()),
          friendlyName: v.nullable(v.string()),
          isPickupStore: v.boolean(),
          storeId: v.nullable(v.string()),
        }),
        v.metadata({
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
      ),
      priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      salesChannel: v.nullable(v.string()),
      salesChannels: v.pipe(v.array(v.string()), v.description('')),
      timeFakeOverhead: v.string(),
      wmsEndPoint: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateUpdateDockRequest' }),
)

export type CreateUpdateDockRequest = v.InferOutput<typeof CreateUpdateDockRequestSchema>

export const CreateUpdateFreightValuesRequestSchema = v.pipe(
  v.pipe(
    v.object({
      absoluteMoneyCost: v.string(),
      country: v.string(),
      maxVolume: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      operationType: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      polygon: v.string(),
      pricePercent: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pricePercentByWeight: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      timeCost: v.string(),
      weightEnd: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      weightStart: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      zipCodeEnd: v.string(),
      zipCodeStart: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateUpdateFreightValuesRequest' }),
)

export type CreateUpdateFreightValuesRequest = v.InferOutput<
  typeof CreateUpdateFreightValuesRequestSchema
>

export const CreateUpdateHolidayRequestSchema = v.pipe(
  v.pipe(
    v.object({ name: v.string(), startDate: v.string() }),
    v.metadata({ examples: [{ name: 'Natal', startDate: '2016-12-25' }] }),
  ),
  v.metadata({ ref: 'CreateUpdateHolidayRequest' }),
)

export type CreateUpdateHolidayRequest = v.InferOutput<typeof CreateUpdateHolidayRequestSchema>

export const CreateUpdatePolygonRequestSchema = v.pipe(
  v.object({ geoShape: v.object({ coordinates: v.array(v.array(v.number())) }), name: v.string() }),
  v.metadata({ ref: 'CreateUpdatePolygonRequest' }),
)

export type CreateUpdatePolygonRequest = v.InferOutput<typeof CreateUpdatePolygonRequestSchema>

export const CreateUpdateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.pipe(
        v.object({
          city: v.string(),
          complement: v.string(),
          country: v.pipe(
            v.object({ acronym: v.string(), name: v.string() }),
            v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
          ),
          location: v.pipe(
            v.object({ latitude: v.number(), longitude: v.number() }),
            v.metadata({
              examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
            }),
          ),
          neighborhood: v.string(),
          number: v.string(),
          postalCode: v.string(),
          reference: v.nullable(v.string()),
          state: v.string(),
          street: v.string(),
        }),
        v.metadata({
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
      ),
      businessHours: v.pipe(
        v.array(
          v.pipe(
            v.object({
              closingTime: v.string(),
              dayOfWeek: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              openingTime: v.string(),
            }),
            v.metadata({
              examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }],
            }),
          ),
        ),
        v.description(''),
      ),
      description: v.string(),
      formatted_address: v.string(),
      id: v.string(),
      instructions: v.string(),
      isActive: v.boolean(),
      name: v.string(),
      tagsLabel: v.pipe(v.array(v.string()), v.description('')),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateUpdateRequest' }),
)

export type CreateUpdateRequest = v.InferOutput<typeof CreateUpdateRequestSchema>

export const CreateUpdateWarehouseRequestSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.string(),
      name: v.string(),
      warehouseDocks: v.pipe(
        v.array(
          v.pipe(
            v.object({
              cost: v.string(),
              costToDisplay: v.string(),
              dockId: v.string(),
              name: v.string(),
              time: v.string(),
              translateDays: v.string(),
            }),
            v.metadata({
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
          ),
        ),
        v.description(''),
      ),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'CreateUpdateWarehouseRequest' }),
)

export type CreateUpdateWarehouseRequest = v.InferOutput<typeof CreateUpdateWarehouseRequestSchema>

export const DayOfWeekForDeliverySchema = v.pipe(
  v.pipe(
    v.object({
      dayOfWeek: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      deliveryRanges: v.pipe(
        v.array(
          v.pipe(
            v.object({
              endTime: v.string(),
              listPrice: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              startTime: v.string(),
            }),
            v.metadata({
              examples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }],
            }),
          ),
        ),
        v.description(''),
      ),
    }),
    v.metadata({
      examples: [
        {
          dayOfWeek: 0,
          deliveryRanges: [
            { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
            { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'DayOfWeekForDelivery' }),
)

export type DayOfWeekForDelivery = v.InferOutput<typeof DayOfWeekForDeliverySchema>

export const DayOfWeekForDelivery1Schema = v.pipe(
  v.pipe(
    v.object({
      dayOfWeek: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      deliveryRanges: v.pipe(
        v.array(
          v.pipe(
            v.object({ endTime: v.string(), listPrice: v.number(), startTime: v.string() }),
            v.metadata({
              examples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }],
            }),
          ),
        ),
        v.description(''),
      ),
    }),
    v.metadata({
      examples: [
        {
          dayOfWeek: 0,
          deliveryRanges: [
            { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
            { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
          ],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'DayOfWeekForDelivery1' }),
)

export type DayOfWeekForDelivery1 = v.InferOutput<typeof DayOfWeekForDelivery1Schema>

export const DeliveryItemOptionSchema = v.pipe(
  v.pipe(
    v.object({
      aditionalTimeBlockedDays: v.string(),
      deliveryWindows: v.pipe(v.array(v.string()), v.description('')),
      dockId: v.string(),
      dockTime: v.string(),
      item: v.pipe(
        v.object({
          additionalHandlingTime: v.string(),
          dimension: v.pipe(
            v.object({
              height: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              length: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              weight: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              width: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
            v.metadata({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
          ),
          groupItemId: v.nullable(v.string()),
          id: v.string(),
          kitItem: v.pipe(v.array(v.string()), v.description('')),
          price: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          quantity: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
        v.metadata({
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
      ),
      listPrice: v.number(),
      location: v.pipe(
        v.object({
          country: v.string(),
          inStore: v.pipe(
            v.object({ IsCheckedIn: v.boolean(), StoreId: v.nullable(v.string()) }),
            v.metadata({ examples: [{ IsCheckedIn: false, StoreId: null }] }),
          ),
          zipCode: v.string(),
        }),
        v.metadata({
          examples: [
            { country: 'BRA', inStore: { IsCheckedIn: false, StoreId: null }, zipCode: '22220070' },
          ],
        }),
      ),
      promotionalPrice: v.number(),
      slaType: v.string(),
      slaTypeName: v.string(),
      timeToDockPlusDockTime: v.string(),
      totalTime: v.string(),
      transitTime: v.string(),
      wareHouseId: v.nullable(v.string()),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'DeliveryItemOption' }),
)

export type DeliveryItemOption = v.InferOutput<typeof DeliveryItemOptionSchema>

export const DeliveryRangeSchema = v.pipe(
  v.pipe(
    v.object({
      endTime: v.string(),
      listPrice: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      startTime: v.string(),
    }),
    v.metadata({ examples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }] }),
  ),
  v.metadata({ ref: 'DeliveryRange' }),
)

export type DeliveryRange = v.InferOutput<typeof DeliveryRangeSchema>

export const DeliveryRange1Schema = v.pipe(
  v.pipe(
    v.object({ endTime: v.string(), listPrice: v.number(), startTime: v.string() }),
    v.metadata({ examples: [{ endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' }] }),
  ),
  v.metadata({ ref: 'DeliveryRange1' }),
)

export type DeliveryRange1 = v.InferOutput<typeof DeliveryRange1Schema>

export const DeliveryWindowSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({ endDateUtc: v.string(), listPrice: v.number(), startDateUtc: v.string() }),
    ),
    v.metadata({
      examples: [
        {
          endDateUtc: '2016-04-20T12:00:00+00:00',
          listPrice: 10,
          startDateUtc: '2016-04-20T08:00:00+00:00',
        },
      ],
    }),
  ),
  v.metadata({ ref: 'DeliveryWindow' }),
)

export type DeliveryWindow = v.InferOutput<typeof DeliveryWindowSchema>

export const DimensionSchema = v.pipe(
  v.pipe(
    v.object({
      height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      length: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
  ),
  v.metadata({ ref: 'Dimension' }),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const Dimension1Schema = v.pipe(
  v.pipe(
    v.object({
      height: v.number(),
      length: v.number(),
      maxSumDimension: v.number(),
      weight: v.number(),
      width: v.number(),
    }),
    v.metadata({
      examples: [{ height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 }],
    }),
  ),
  v.metadata({ ref: 'Dimension1' }),
)

export type Dimension1 = v.InferOutput<typeof Dimension1Schema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({ code: v.string(), message: v.string() }),
    v.metadata({ examples: [{ code: '429', message: 'Too many active reservation!' }] }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorbytoomanyactivereservationsSchema = v.pipe(
  v.pipe(
    v.object({
      error: v.pipe(
        v.object({ code: v.string(), message: v.string() }),
        v.metadata({ examples: [{ code: '429', message: 'Too many active reservation!' }] }),
      ),
    }),
    v.metadata({ examples: [{ error: { code: '429', message: 'Too many active reservation!' } }] }),
  ),
  v.metadata({ ref: 'Errorbytoomanyactivereservations' }),
)

export type Errorbytoomanyactivereservations = v.InferOutput<
  typeof ErrorbytoomanyactivereservationsSchema
>

export const GeoShapeSchema = v.pipe(
  v.object({ coordinates: v.array(v.array(v.number())) }),
  v.metadata({ ref: 'GeoShape' }),
)

export type GeoShape = v.InferOutput<typeof GeoShapeSchema>

export const GetByIdSchema = v.pipe(
  v.pipe(
    v.object({
      address: v.pipe(
        v.object({
          city: v.string(),
          complement: v.string(),
          country: v.pipe(
            v.object({ acronym: v.string(), name: v.string() }),
            v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
          ),
          location: v.pipe(
            v.object({ latitude: v.number(), longitude: v.number() }),
            v.metadata({
              examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
            }),
          ),
          neighborhood: v.string(),
          number: v.string(),
          postalCode: v.string(),
          state: v.string(),
          street: v.string(),
        }),
        v.metadata({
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
      ),
      businessHours: v.pipe(
        v.array(
          v.pipe(
            v.object({
              closingTime: v.string(),
              dayOfWeek: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              openingTime: v.string(),
            }),
            v.metadata({
              examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }],
            }),
          ),
        ),
        v.description(''),
      ),
      description: v.string(),
      formatted_address: v.string(),
      id: v.string(),
      instructions: v.string(),
      isActive: v.boolean(),
      name: v.string(),
      warehouseId: v.nullable(v.string()),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'GetById' }),
)

export type GetById = v.InferOutput<typeof GetByIdSchema>

export const InStoreSchema = v.pipe(
  v.pipe(
    v.object({ IsCheckedIn: v.boolean(), StoreId: v.nullable(v.string()) }),
    v.metadata({ examples: [{ IsCheckedIn: false, StoreId: null }] }),
  ),
  v.metadata({ ref: 'InStore' }),
)

export type InStore = v.InferOutput<typeof InStoreSchema>

export const InStore1Schema = v.pipe(
  v.pipe(
    v.object({ IsCheckedIn: v.boolean(), StoreId: v.string() }),
    v.metadata({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
  ),
  v.metadata({ ref: 'InStore1' }),
)

export type InStore1 = v.InferOutput<typeof InStore1Schema>

export const ItemSchema = v.pipe(
  v.pipe(
    v.object({
      additionalHandlingTime: v.string(),
      dimension: v.pipe(
        v.object({
          height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          length: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
        v.metadata({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
      ),
      groupItemId: v.nullable(v.string()),
      id: v.string(),
      kitItem: v.pipe(v.array(v.string()), v.description('')),
      price: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'Item' }),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const Item1Schema = v.pipe(
  v.pipe(
    v.object({
      additionalHandlingTime: v.string(),
      dimension: v.pipe(
        v.object({
          height: v.number(),
          length: v.number(),
          maxSumDimension: v.number(),
          weight: v.number(),
          width: v.number(),
        }),
        v.metadata({
          examples: [{ height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 }],
        }),
      ),
      groupItemId: v.nullable(v.string()),
      id: v.string(),
      kitItem: v.pipe(v.array(v.string()), v.description('')),
      modal: v.nullable(v.string()),
      price: v.number(),
      quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      unlimitedQuantity: v.boolean(),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'Item1' }),
)

export type Item1 = v.InferOutput<typeof Item1Schema>

export const Item3Schema = v.pipe(
  v.pipe(
    v.object({
      additionalHandlingTime: v.string(),
      dimension: v.pipe(
        v.object({
          height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          length: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
        v.metadata({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
      ),
      groupItemId: v.nullable(v.string()),
      id: v.string(),
      kitItem: v.pipe(
        v.array(
          v.pipe(
            v.object({
              additionalHandlingTime: v.string(),
              dimension: v.pipe(
                v.object({
                  height: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  length: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  weight: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  width: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                }),
                v.metadata({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
              ),
              groupItemId: v.nullable(v.string()),
              id: v.string(),
              kitItem: v.pipe(v.array(v.string()), v.description('')),
              price: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              quantity: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            }),
            v.metadata({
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
          ),
        ),
        v.description(''),
      ),
      price: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'Item3' }),
)

export type Item3 = v.InferOutput<typeof Item3Schema>

export const KitItemSchema = v.pipe(
  v.pipe(
    v.object({
      additionalHandlingTime: v.string(),
      dimension: v.pipe(
        v.object({
          height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          length: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
        v.metadata({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
      ),
      groupItemId: v.nullable(v.string()),
      id: v.string(),
      kitItem: v.pipe(v.array(v.string()), v.description('')),
      price: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'KitItem' }),
)

export type KitItem = v.InferOutput<typeof KitItemSchema>

export const ListAllAarehousesSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.string(),
      name: v.string(),
      warehouseDocks: v.pipe(
        v.array(
          v.pipe(
            v.object({ cost: v.number(), dockId: v.string(), time: v.string() }),
            v.metadata({ examples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }] }),
          ),
        ),
        v.description(''),
      ),
    }),
    v.metadata({
      examples: [
        {
          id: '1937054',
          name: 'Estoque A',
          warehouseDocks: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
        },
      ],
    }),
  ),
  v.metadata({ ref: 'ListAllAarehouses' }),
)

export type ListAllAarehouses = v.InferOutput<typeof ListAllAarehousesSchema>

export const ListAllDocksSchema = v.pipe(
  v.pipe(
    v.object({
      dockTimeFake: v.string(),
      freightTableIds: v.pipe(v.array(v.string()), v.description('')),
      id: v.string(),
      name: v.string(),
      pickupStoreInfo: v.pipe(
        v.object({
          additionalInfo: v.nullable(v.string()),
          address: v.nullable(v.string()),
          dockId: v.nullable(v.string()),
          friendlyName: v.nullable(v.string()),
          isPickupStore: v.boolean(),
          storeId: v.nullable(v.string()),
        }),
        v.metadata({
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
      ),
      priority: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      salesChannel: v.nullable(v.string()),
      salesChannels: v.pipe(v.array(v.string()), v.description('')),
      timeFakeOverhead: v.string(),
      wmsEndPoint: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListAllDocks' }),
)

export type ListAllDocks = v.InferOutput<typeof ListAllDocksSchema>

export const ListFreightValuesSchema = v.pipe(
  v.pipe(
    v.object({
      absoluteMoneyCost: v.number(),
      country: v.string(),
      maxVolume: v.number(),
      minimumValueInsurance: v.number(),
      operationType: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      polygon: v.string(),
      pricePercent: v.number(),
      pricePercentByWeight: v.number(),
      restrictedFreights: v.pipe(v.array(v.string()), v.description('')),
      timeCost: v.string(),
      weightEnd: v.number(),
      weightStart: v.number(),
      zipCodeEnd: v.string(),
      zipCodeStart: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListFreightValues' }),
)

export type ListFreightValues = v.InferOutput<typeof ListFreightValuesSchema>

export const ListInventoryBySKUSchema = v.pipe(
  v.pipe(
    v.object({
      balance: v.pipe(
        v.array(
          v.pipe(
            v.object({
              hasUnlimitedQuantity: v.boolean(),
              reservedQuantity: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              totalQuantity: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              warehouseId: v.string(),
              warehouseName: v.string(),
            }),
            v.metadata({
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
          ),
        ),
        v.description(''),
      ),
      skuId: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListInventoryBySKU' }),
)

export type ListInventoryBySKU = v.InferOutput<typeof ListInventoryBySKUSchema>

export const ListReservationByWarehouseAndSKUSchema = v.pipe(
  v.pipe(
    v.object({
      aditionalTimeBlockedDays: v.string(),
      availabilityQuantity: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      carrierSchedule: v.pipe(v.array(v.string()), v.description('')),
      coordinates: v.nullable(v.string()),
      deliveryOnWeekends: v.boolean(),
      deliveryWindows: v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({ endDateUtc: v.string(), listPrice: v.number(), startDateUtc: v.string() }),
            ),
            v.metadata({
              examples: [
                {
                  endDateUtc: '2016-04-20T12:00:00+00:00',
                  listPrice: 10,
                  startDateUtc: '2016-04-20T08:00:00+00:00',
                },
              ],
            }),
          ),
        ),
        v.description(''),
      ),
      dockId: v.string(),
      dockTime: v.string(),
      freightTableId: v.string(),
      freightTableName: v.string(),
      itemId: v.string(),
      listPrice: v.number(),
      location: v.pipe(
        v.object({
          country: v.string(),
          deliveryPointId: v.nullable(v.string()),
          inStore: v.pipe(
            v.object({ IsCheckedIn: v.boolean(), StoreId: v.string() }),
            v.metadata({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
          ),
          point: v.nullable(v.string()),
          zipCode: v.string(),
        }),
        v.metadata({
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
      ),
      pickupStoreInfo: v.nullable(v.string()),
      quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      restrictedFreight: v.nullable(v.string()),
      salesChannel: v.string(),
      slaType: v.string(),
      slaTypeName: v.string(),
      timeToDockPlusDockTime: v.string(),
      totalTime: v.string(),
      transitTime: v.string(),
      wareHouseId: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'ListReservationByWarehouseAndSKU' }),
)

export type ListReservationByWarehouseAndSKU = v.InferOutput<
  typeof ListReservationByWarehouseAndSKUSchema
>

export const LocationSchema = v.pipe(
  v.pipe(
    v.object({
      country: v.string(),
      inStore: v.pipe(
        v.object({ IsCheckedIn: v.boolean(), StoreId: v.nullable(v.string()) }),
        v.metadata({ examples: [{ IsCheckedIn: false, StoreId: null }] }),
      ),
      zipCode: v.string(),
    }),
    v.metadata({
      examples: [
        { country: 'BRA', inStore: { IsCheckedIn: false, StoreId: null }, zipCode: '22220070' },
      ],
    }),
  ),
  v.metadata({ ref: 'Location' }),
)

export type Location = v.InferOutput<typeof LocationSchema>

export const Location1Schema = v.pipe(
  v.pipe(
    v.object({
      country: v.string(),
      deliveryPointId: v.nullable(v.string()),
      inStore: v.pipe(
        v.object({ IsCheckedIn: v.boolean(), StoreId: v.string() }),
        v.metadata({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
      ),
      point: v.nullable(v.string()),
      zipCode: v.string(),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'Location1' }),
)

export type Location1 = v.InferOutput<typeof Location1Schema>

export const Location3Schema = v.pipe(
  v.pipe(
    v.object({
      country: v.string(),
      point: v.pipe(v.array(v.number()), v.description('')),
      zipCode: v.string(),
    }),
    v.metadata({
      examples: [{ country: 'BRA', point: [-43.32475950000003, -22.9999575], zipCode: '22780084' }],
    }),
  ),
  v.metadata({ ref: 'Location3' }),
)

export type Location3 = v.InferOutput<typeof Location3Schema>

export const Location5Schema = v.pipe(
  v.pipe(
    v.object({ latitude: v.number(), longitude: v.number() }),
    v.metadata({ examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }] }),
  ),
  v.metadata({ ref: 'Location5' }),
)

export type Location5 = v.InferOutput<typeof Location5Schema>

export const MaxDimensionSchema = v.pipe(
  v.pipe(
    v.object({
      height: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      length: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      maxSumDimension: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      weight: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
    v.metadata({ examples: [{ height: 0, length: 0, maxSumDimension: 0, weight: 0, width: 0 }] }),
  ),
  v.metadata({ ref: 'MaxDimension' }),
)

export type MaxDimension = v.InferOutput<typeof MaxDimensionSchema>

export const MaxDimension1Schema = v.pipe(
  v.pipe(
    v.object({
      height: v.nullable(v.string()),
      length: v.nullable(v.string()),
      maxSumDimension: v.nullable(v.string()),
    }),
    v.metadata({ examples: [{ height: null, length: null, maxSumDimension: null }] }),
  ),
  v.metadata({ ref: 'MaxDimension1' }),
)

export type MaxDimension1 = v.InferOutput<typeof MaxDimension1Schema>

export const MaxDimension2Schema = v.pipe(
  v.pipe(
    v.object({
      height: v.number(),
      length: v.number(),
      maxSumDimension: v.number(),
      weight: v.number(),
      width: v.number(),
    }),
    v.metadata({
      examples: [{ height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 }],
    }),
  ),
  v.metadata({ ref: 'MaxDimension2' }),
)

export type MaxDimension2 = v.InferOutput<typeof MaxDimension2Schema>

export const PickupStoreInfoSchema = v.pipe(
  v.pipe(
    v.object({
      additionalInfo: v.nullable(v.string()),
      address: v.pipe(
        v.object({
          city: v.string(),
          complement: v.string(),
          coordinates: v.nullable(v.string()),
          country: v.pipe(
            v.object({ acronym: v.string(), name: v.string() }),
            v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
          ),
          neighborhood: v.string(),
          number: v.string(),
          postalCode: v.string(),
          state: v.string(),
          street: v.string(),
        }),
        v.metadata({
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
      ),
      dockId: v.nullable(v.string()),
      friendlyName: v.nullable(v.string()),
      isPickupStore: v.boolean(),
      storeId: v.nullable(v.string()),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'PickupStoreInfo' }),
)

export type PickupStoreInfo = v.InferOutput<typeof PickupStoreInfoSchema>

export const PickupStoreInfo1Schema = v.pipe(
  v.pipe(
    v.object({
      additionalInfo: v.nullable(v.string()),
      address: v.nullable(v.string()),
      dockId: v.nullable(v.string()),
      friendlyName: v.nullable(v.string()),
      isPickupStore: v.boolean(),
      storeId: v.nullable(v.string()),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'PickupStoreInfo1' }),
)

export type PickupStoreInfo1 = v.InferOutput<typeof PickupStoreInfo1Schema>

export const SlaRequestSchema = v.pipe(
  v.pipe(
    v.object({
      deliveryWindows: v.nullable(v.string()),
      dockId: v.string(),
      dockTime: v.string(),
      freightTableId: v.string(),
      freightTableName: v.string(),
      item: v.pipe(
        v.object({
          additionalHandlingTime: v.string(),
          dimension: v.pipe(
            v.object({
              height: v.number(),
              length: v.number(),
              maxSumDimension: v.number(),
              weight: v.number(),
              width: v.number(),
            }),
            v.metadata({
              examples: [{ height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 }],
            }),
          ),
          groupItemId: v.nullable(v.string()),
          id: v.string(),
          kitItem: v.pipe(v.array(v.string()), v.description('')),
          modal: v.nullable(v.string()),
          price: v.number(),
          quantity: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          unlimitedQuantity: v.boolean(),
        }),
        v.metadata({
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
      ),
      listPrice: v.number(),
      location: v.pipe(
        v.object({
          country: v.string(),
          deliveryPointId: v.nullable(v.string()),
          inStore: v.pipe(
            v.object({ IsCheckedIn: v.boolean(), StoreId: v.string() }),
            v.metadata({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
          ),
          point: v.nullable(v.string()),
          zipCode: v.string(),
        }),
        v.metadata({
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
      ),
      pickupStoreInfo: v.nullable(v.string()),
      promotionalPrice: v.number(),
      slaType: v.string(),
      slaTypeName: v.string(),
      timeToDockPlusDockTime: v.string(),
      totalTime: v.string(),
      transitTime: v.string(),
      wareHouseId: v.string(),
      wmsEndPoint: v.string(),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'SlaRequest' }),
)

export type SlaRequest = v.InferOutput<typeof SlaRequestSchema>

export const SuccessSchema = v.pipe(
  v.pipe(
    v.object({
      availableQuantity: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      dispatchedReservationsQuantity: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      isUnlimitedQuantity: v.boolean(),
      quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      skuId: v.string(),
      totalReservedQuantity: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      warehouseId: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'Success' }),
)

export type Success = v.InferOutput<typeof SuccessSchema>

export const UpdateInventoryBySkuandWarehouseRequestSchema = v.pipe(
  v.pipe(
    v.object({
      dateUtcOnBalanceSystem: v.nullable(v.string()),
      quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      unlimitedQuantity: v.boolean(),
    }),
    v.metadata({
      examples: [{ dateUtcOnBalanceSystem: null, quantity: 101, unlimitedQuantity: false }],
    }),
  ),
  v.metadata({ ref: 'UpdateInventoryBySkuandWarehouseRequest' }),
)

export type UpdateInventoryBySkuandWarehouseRequest = v.InferOutput<
  typeof UpdateInventoryBySkuandWarehouseRequestSchema
>

export const WarehouseDockSchema = v.pipe(
  v.pipe(
    v.object({
      cost: v.string(),
      costToDisplay: v.string(),
      dockId: v.string(),
      name: v.string(),
      time: v.string(),
      translateDays: v.string(),
    }),
    v.metadata({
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
  ),
  v.metadata({ ref: 'WarehouseDock' }),
)

export type WarehouseDock = v.InferOutput<typeof WarehouseDockSchema>

export const WarehouseDock1Schema = v.pipe(
  v.pipe(
    v.object({ cost: v.number(), dockId: v.string(), time: v.string() }),
    v.metadata({ examples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }] }),
  ),
  v.metadata({ ref: 'WarehouseDock1' }),
)

export type WarehouseDock1 = v.InferOutput<typeof WarehouseDock1Schema>

export const AllcarrierSchema = v.pipe(
  v.pipe(
    v.object({
      carrierSchedule: v.pipe(v.array(v.string()), v.description('')),
      dayOfWeekBlockeds: v.pipe(v.array(v.string()), v.description('')),
      dayOfWeekForDelivery: v.pipe(
        v.nullable(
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
        ),
        v.description(
          'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
        ),
      ),
      deliveryOnWeekends: v.boolean(),
      exclusiveToDeliveryPoints: v.boolean(),
      factorCubicWeight: v.nullable(v.number()),
      freightTableProcessStatus: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      freightTableValueError: v.nullable(v.string()),
      freightValue: v.pipe(v.array(v.string()), v.description('')),
      id: v.string(),
      isPolygon: v.boolean(),
      maxDimension: v.pipe(
        v.object({
          height: v.number(),
          length: v.number(),
          maxSumDimension: v.number(),
          weight: v.number(),
          width: v.number(),
        }),
        v.metadata({
          examples: [{ height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 }],
        }),
      ),
      maxRangeDelivery: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      minimunCubicWeight: v.number(),
      modals: v.pipe(v.array(v.string()), v.description('')),
      name: v.string(),
      numberOfItemsPerShipment: v.nullable(v.string()),
      onlyItemsWithDefinedModal: v.boolean(),
      scheduledDelivery: v.boolean(),
      slaType: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'allcarrier' }),
)

export type Allcarrier = v.InferOutput<typeof AllcarrierSchema>

export const CarrierbyidSchema = v.pipe(
  v.pipe(
    v.object({
      carrierSchedule: v.pipe(v.array(v.string()), v.description('')),
      dayOfWeekBlockeds: v.pipe(v.array(v.string()), v.description('')),
      dayOfWeekForDelivery: v.pipe(
        v.nullable(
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
        ),
        v.description(
          'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
        ),
      ),
      deliveryOnWeekends: v.boolean(),
      exclusiveToDeliveryPoints: v.boolean(),
      factorCubicWeight: v.number(),
      freightTableProcessStatus: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      freightTableValueError: v.nullable(v.string()),
      freightValue: v.pipe(v.array(v.string()), v.description('')),
      id: v.string(),
      isPolygon: v.boolean(),
      maxDimension: v.pipe(
        v.object({
          height: v.number(),
          length: v.number(),
          maxSumDimension: v.number(),
          weight: v.number(),
          width: v.number(),
        }),
        v.metadata({
          examples: [{ height: 110, length: 110, maxSumDimension: 200, weight: 0, width: 110 }],
        }),
      ),
      maxRangeDelivery: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      minimunCubicWeight: v.number(),
      modals: v.pipe(v.array(v.string()), v.description('')),
      name: v.string(),
      numberOfItemsPerShipment: v.nullable(v.string()),
      onlyItemsWithDefinedModal: v.boolean(),
      scheduledDelivery: v.boolean(),
      slaType: v.string(),
    }),
    v.metadata({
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
    }),
  ),
  v.metadata({ ref: 'carrierbyid' }),
)

export type Carrierbyid = v.InferOutput<typeof CarrierbyidSchema>

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }
