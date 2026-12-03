import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiHandler = new Hono()
  .get(
    '/api/logistics-capacity/resources/carrier@:capacityType@:shippingPolicyId/time-frames',
    describeRoute({
      deprecated: false,
      description:
        'Get information on all capacity reservations made to scheduled delivery windows in a given time range.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns time adjusted to the configured time zone of the account.\n\r\n\r> Note that the combined string `carrier@{capacityType}@{shippingPolicyId}` can be referred to as a "resource" in the API\'s messages.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                endDate: '2021-05-03T17:00:59+00:00',
                id: '2021-05-03F1300T1700',
                log: [
                  {
                    what: 'Unblocked',
                    when: '2021-04-29T15:56:09.1732357+00:00',
                    who: '',
                    why: 'Reservation `reservation-01` with 2.0 units.',
                  },
                  {
                    what: 'Unblocked',
                    when: '2021-04-29T17:29:11.9250354+00:00',
                    who: '',
                    why: 'Reservation `reserva-02` with 4.0 units.',
                  },
                ],
                ownMaxCapacity: 10,
                reservations: [
                  { id: 'reservation-01', value: 4 },
                  { id: 'reserva-02', value: 2 },
                ],
                reservedValue: 6,
                resourceId: 'carrier@skus_quantity@143e313',
                resourceMaxCapacity: 10,
                startDate: '2021-05-03T13:00:00+00:00',
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Search capacity reservations in time range',
      tags: ['Scheduled Delivery'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          capacityType: Type.String({ examples: ['{{capacityType}}'] }),
          shippingPolicyId: Type.String({ examples: ['{{shippingPolicyId}}'] }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          rangeStart: Type.String({ examples: ['yyyy-mm-dd'] }),
          rangeEnd: Type.String({ examples: ['yyyy-mm-dd'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.String({ examples: ['application/vnd.vtex.availability.v1+json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics-capacity/resources/carrier@:capacityType@:shippingPolicyId/time-frames/:windowDayF:windowStartTimeT:windowEndTime',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves capacity usage of a specific scheduled delivery reservation window.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns time adjusted to the configured time zone of the account.\n\r\n\r> Note that the combined string `carrier@{capacityType}@{shippingPolicyId}` can be referred to as a "resource" in the API\'s messages.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                endDate: '2021-05-03T17:00:59+00:00',
                id: '2021-05-03F1300T1700',
                log: [
                  {
                    what: 'Unblocked',
                    when: '2021-04-29T15:56:09.1732357+00:00',
                    who: '',
                    why: 'Reservation `reservation-01` with 4 units.',
                  },
                ],
                ownMaxCapacity: 10,
                reservations: [{ id: 'reservation-01', value: 4 }],
                reservedValue: 4,
                resourceId: 'carrier@skus_quantity@143e313',
                resourceMaxCapacity: 10,
                startDate: '2021-05-03T13:00:00+00:00',
              },
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get capacity reservation usage by window',
      tags: ['Scheduled Delivery'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          capacityType: Type.String({ examples: ['{{capacityType}}'] }),
          shippingPolicyId: Type.String({ examples: ['{{shippingPolicyId}}'] }),
          windowDay: Type.String({ examples: ['yyyy-mm-dd'] }),
          windowStartTime: Type.String({ examples: ['hhmm'] }),
          windowEndTime: Type.String({ examples: ['hhmm'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.String({ examples: ['application/vnd.vtex.availability.v1+json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/adddayofweekblocked',
    describeRoute({
      deprecated: false,
      description:
        "Adds blocked delivery windows for your store's shipping policies.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns time adjusted to the configured time zone of the account.",
      operationId: 'AddBlockedDeliveryWindows',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Add blocked delivery windows',
      tags: ['Scheduled Delivery'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ carrierId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/carriers/:carrierId/getdayofweekblocked',
    describeRoute({
      deprecated: false,
      description:
        "Lists all blocked delivery windows of your store's shipping policies, searching by carrier ID.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.",
      operationId: 'RetrieveBlockedDeliveryWindows',
      responses: { '200': { description: 'OK' } },
      summary: 'Retrieve blocked delivery windows',
      tags: ['Scheduled Delivery'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ carrierId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/carriers/:carrierId/removedayofweekblocked',
    describeRoute({
      deprecated: false,
      description:
        "Removes the blocked delivery windows set to your store's shipping policies.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns time adjusted to the configured time zone of the account.",
      operationId: 'RemoveBlockedDeliveryWindows',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Remove blocked delivery windows',
      tags: ['Scheduled Delivery'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ carrierId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/docks',
    describeRoute({
      deprecated: false,
      description: 'Informs a list of all docks.',
      operationId: 'AllDocks',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: [
                {
                  dockTimeFake: '1.00:00:00',
                  freightTableIds: ['11cc4b6', 'teste1', '186a2a6', '1962962', '173a63f'],
                  id: '1a8bce3',
                  name: 'Centro de Distribuição Principal',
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
                {
                  dockTimeFake: '00:00:00',
                  freightTableIds: ['1962962', 'teste1', '11cc4b6'],
                  id: '1_1_1',
                  name: 'Doca A',
                  pickupStoreInfo: {
                    additionalInfo: null,
                    address: null,
                    dockId: null,
                    friendlyName: null,
                    isPickupStore: false,
                    storeId: null,
                  },
                  priority: 1,
                  salesChannel: null,
                  salesChannels: ['1', '11', '4', '2', '12', '13', '14', '7', '16'],
                  timeFakeOverhead: '00:00:00',
                  wmsEndPoint: '',
                },
                {
                  dockTimeFake: '1.00:00:00',
                  freightTableIds: [],
                  id: '139270d',
                  name: 'Doca B',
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
                  salesChannels: ['1'],
                  timeFakeOverhead: '1.00:00:00',
                  wmsEndPoint: '',
                },
                {
                  dockTimeFake: '00:00:00',
                  freightTableIds: [],
                  id: '18dd839',
                  name: 'Doca C',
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
                  salesChannels: ['1'],
                  timeFakeOverhead: '00:00:00',
                  wmsEndPoint: 'http://recurrent-env-beta.elasticbeanstalk.com/recorrenciawms',
                },
                {
                  dockTimeFake: '1.00:00:00',
                  freightTableIds: [],
                  id: 'avl',
                  name: 'Doca InStore',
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
                  salesChannels: ['18'],
                  timeFakeOverhead: '1.00:00:00',
                  wmsEndPoint: '',
                },
                {
                  dockTimeFake: '1.00:00:00',
                  freightTableIds: [],
                  id: 'pickup_1',
                  name: 'Pickup Point 1',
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
                  salesChannels: ['1'],
                  timeFakeOverhead: '00:00:00',
                  wmsEndPoint: '',
                },
                {
                  dockTimeFake: '1.00:00:00',
                  freightTableIds: [],
                  id: 'pickup_2',
                  name: 'Pickup Point 2',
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
                  salesChannels: ['1'],
                  timeFakeOverhead: '00:00:00',
                  wmsEndPoint: '',
                },
                {
                  dockTimeFake: '1.00:00:00',
                  freightTableIds: [],
                  id: 'pickup_3',
                  name: 'Pickup Point 3',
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
                  salesChannels: ['1'],
                  timeFakeOverhead: '00:00:00',
                  wmsEndPoint: '',
                },
              ],
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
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
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '469', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 15 Apr 2016 19:58:37 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            Vary: {
              content: { 'text/plain': { example: 'Accept-Encoding', schema: { type: 'string' } } },
            },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-CacheServer': {
              content: {
                'text/plain': { example: 'janus-apicache-nginx5', schema: { type: 'string' } },
              },
            },
            'X-Powered-by-VTEX-Janus-ApiCache': {
              content: { 'text/plain': { example: 'v1.3.8', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.26.4', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Router': {
              content: { 'text/plain': { example: '2.1.155', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Status-Janus-ApiCache': {
              content: { 'text/plain': { example: 'MISS', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'logist-v6.2.96-stable+863', schema: { type: 'string' } },
              },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '4dc9fc80-722a-468f-8f7d-aabe2b804b18',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'List all  docks',
      tags: ['Docks'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks',
    describeRoute({
      deprecated: false,
      description: 'Creates or updates docks to be used in your logistic operation.',
      operationId: 'Create/UpdateDock',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Create/update dock',
      tags: ['Docks'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/docks/:dockId',
    describeRoute({
      deprecated: false,
      description: "Informs a given dock's information, searching by dock ID.",
      operationId: 'DockById',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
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
                  ),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '391', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 15 Apr 2016 19:58:51 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-CacheServer': {
              content: {
                'text/plain': { example: 'janus-apicache-nginx2', schema: { type: 'string' } },
              },
            },
            'X-Powered-by-VTEX-Janus-ApiCache': {
              content: { 'text/plain': { example: 'v1.3.8', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.26.4', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Router': {
              content: { 'text/plain': { example: '2.1.155', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Status-Janus-ApiCache': {
              content: { 'text/plain': { example: 'MISS', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'logist-v6.2.96-stable+863', schema: { type: 'string' } },
              },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '7df9de37-d013-4823-bbd7-5726aa8d7f7a',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'List dock by ID',
      tags: ['Docks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dockId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/docks/:dockId',
    describeRoute({
      deprecated: false,
      description: 'Deletes dock by dock ID.',
      operationId: 'Dock',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Delete dock',
      tags: ['Docks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dockId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/activation',
    describeRoute({
      deprecated: false,
      description: 'Activates dock through dock ID.',
      operationId: 'ActivateDock',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Activate dock',
      tags: ['Docks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dockId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/docks/:dockId/deactivation',
    describeRoute({
      deprecated: false,
      description: 'Deactivate dock by dock ID',
      operationId: 'DeactivateDock',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Deactivate dock',
      tags: ['Docks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ dockId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/freights/:carrierId/values/update',
    describeRoute({
      deprecated: false,
      description:
        "Creates or updates the freight values of your store's carriers. Learn more in [Shipping rate template](https://help.vtex.com/en/tutorial/planilha-de-frete--tutorials_127#).",
      operationId: 'Create/UpdateFreightValues',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Create/update freight values',
      tags: ['Freight Values'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ carrierId: Type.String({ examples: ['carrier123'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/freights/:carrierId/:cep/values',
    describeRoute({
      deprecated: false,
      description:
        "Lists freight values apointed to your store's carriers, searching by carrier ID and postal code (`cep`).",
      operationId: 'FreightValues',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: [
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
                {
                  absoluteMoneyCost: 15,
                  country: 'BRA',
                  maxVolume: 1000000000,
                  minimumValueInsurance: 0,
                  operationType: 0,
                  polygon: '',
                  pricePercent: 0,
                  pricePercentByWeight: 0,
                  restrictedFreights: [],
                  timeCost: '2.00:00:00',
                  weightEnd: 10000,
                  weightStart: 1001.001,
                  zipCodeEnd: '99999999',
                  zipCodeStart: '0',
                },
                {
                  absoluteMoneyCost: 20,
                  country: 'BRA',
                  maxVolume: 1000000000,
                  minimumValueInsurance: 0,
                  operationType: 0,
                  polygon: '',
                  pricePercent: 0,
                  pricePercentByWeight: 0,
                  restrictedFreights: [],
                  timeCost: '2.00:00:00',
                  weightEnd: 100000,
                  weightStart: 10001.001,
                  zipCodeEnd: '99999999',
                  zipCodeStart: '0',
                },
              ],
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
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
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '919', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 15 Apr 2016 19:49:41 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-CacheServer': {
              content: {
                'text/plain': { example: 'janus-apicache-nginx1', schema: { type: 'string' } },
              },
            },
            'X-Powered-by-VTEX-Janus-ApiCache': {
              content: { 'text/plain': { example: 'v1.3.8', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.26.4', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Router': {
              content: { 'text/plain': { example: '2.1.155', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Status-Janus-ApiCache': {
              content: { 'text/plain': { example: 'MISS', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'logist-v6.2.96-stable+863', schema: { type: 'string' } },
              },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: 'f0945154-c722-40a6-8c24-3873f8cd16c7',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'List freight values',
      tags: ['Freight Values'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          carrierId: Type.String({ examples: ['carrier-123'] }),
          cep: Type.String({ examples: ['12345000'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/geoshape',
    describeRoute({
      deprecated: false,
      description: 'Lists stored polygons.',
      operationId: 'PagedPolygons',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'List paged polygons',
      tags: ['Polygons'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.String({ examples: ['{{page}}'] }),
          perPage: Type.String({ examples: ['{{perPage}}'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/geoshape',
    describeRoute({
      deprecated: false,
      description:
        "Creates or updates your store's polygons by geoshape coordinates and polygon name.",
      operationId: 'CreateUpdatePolygon',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Create/update polygon',
      tags: ['Polygons'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/geoshape/:polygonName',
    describeRoute({
      deprecated: false,
      description: "Lists your store's polygons by searching through polygon name",
      operationId: 'PolygonbyId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'List polygon by ID',
      tags: ['Polygons'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ polygonName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/geoshape/:polygonName',
    describeRoute({
      deprecated: false,
      description: 'Deletes polygon set up in your store, by polygon name.',
      operationId: 'DeletePolygon',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Delete polygon',
      tags: ['Polygons'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ polygonName: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/holidays',
    describeRoute({
      deprecated: false,
      description: 'Lists information of all holidays.',
      operationId: 'AllHolidays',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'List all holidays',
      tags: ['Holidays'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    describeRoute({
      deprecated: false,
      description: "Lists holiday's information by holiday ID.",
      operationId: 'HolidayById',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'List holiday by ID',
      tags: ['Holidays'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ holidayId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    describeRoute({
      deprecated: false,
      description: 'Creates or updates holidays through holiday ID.',
      operationId: 'Create/UpdateHoliday',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Create/update holiday',
      tags: ['Holidays'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ holidayId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/holidays/:holidayId',
    describeRoute({
      deprecated: false,
      description: 'Deletes given holidays set up in your store.',
      operationId: 'Holiday',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Delete holiday',
      tags: ['Holidays'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ holidayId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints',
    describeRoute({
      deprecated: false,
      description: "Lists all of your store's pickup points.",
      operationId: 'ListAllPickupPpoints',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        accountGroupId: Type.Optional(
                          Type.String({ description: 'Account group ID.' }),
                        ),
                        accountOwnerId: Type.Optional(
                          Type.String({ description: 'Account owner ID.' }),
                        ),
                        accountOwnerName: Type.Optional(
                          Type.String({ description: 'Account owner name.' }),
                        ),
                        address: Type.Optional(
                          Type.Object({
                            city: Type.Optional(Type.String({ description: 'City.' })),
                            complement: Type.Optional(
                              Type.String({ description: 'Address complement.' }),
                            ),
                            country: Type.Optional(
                              Type.Object(
                                {
                                  acronym: Type.Optional(
                                    Type.String({ description: 'Three letter ISO code.' }),
                                  ),
                                  name: Type.Optional(
                                    Type.String({ description: 'Country name.' }),
                                  ),
                                },
                                { examples: [{ acronym: 'BRA', name: 'Brazil' }] },
                              ),
                            ),
                            location: Type.Optional(
                              Type.Object(
                                {
                                  latitude: Type.Optional(
                                    Type.Number({ description: 'Latitude.' }),
                                  ),
                                  longitude: Type.Optional(
                                    Type.Number({ description: 'Longitude.' }),
                                  ),
                                },
                                {
                                  description: 'Geolocation properties.',
                                  examples: [
                                    {
                                      latitude: -22.974477767944336,
                                      longitude: -43.18672561645508,
                                    },
                                  ],
                                },
                              ),
                            ),
                            neighborhood: Type.Optional(
                              Type.String({ description: 'Neighborhood.' }),
                            ),
                            number: Type.Optional(
                              Type.String({ description: 'Pickup point address number.' }),
                            ),
                            postalCode: Type.Optional(Type.String({ description: 'Postal code.' })),
                            state: Type.Optional(Type.String({ description: 'State.' })),
                            street: Type.Optional(Type.String({ description: 'Street name.' })),
                          }),
                        ),
                        businessHours: Type.Optional(
                          Type.Array(
                            Type.Object(
                              {
                                closingTime: Type.Optional(
                                  Type.String({ description: 'Closing time in `hh:mm:ss`.' }),
                                ),
                                dayOfWeek: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Day of the week, from `0` (sunday) to `6` (saturday).',
                                  }),
                                ),
                                openingTime: Type.Optional(
                                  Type.String({ description: 'Opening time in `hh:mm:ss`.' }),
                                ),
                              },
                              {
                                examples: [
                                  {
                                    closingTime: '20:00:00',
                                    dayOfWeek: 1,
                                    openingTime: '08:00:00',
                                  },
                                ],
                              },
                            ),
                            { description: 'Business hours information for each day of the week.' },
                          ),
                        ),
                        description: Type.Optional(
                          Type.String({ description: 'Pickup point description.' }),
                        ),
                        distance: Type.Optional(Type.Number({ description: 'Distance.' })),
                        formatted_address: Type.Optional(
                          Type.String({ description: 'Formated address.' }),
                        ),
                        id: Type.Optional(Type.String({ description: 'Pickup point ID.' })),
                        instructions: Type.Optional(Type.String({ description: 'Instructions.' })),
                        isActive: Type.Optional(
                          Type.Boolean({
                            description: 'Indicates whether pickup point is active.',
                          }),
                        ),
                        isThirdPartyPickup: Type.Optional(
                          Type.Boolean({
                            description: 'Indicates whether pickup point is third party.',
                          }),
                        ),
                        name: Type.Optional(Type.String({ description: 'Pickup point name.' })),
                        originalId: Type.Optional(Type.String({ description: 'Original ID.' })),
                        parentAccountName: Type.Optional(
                          Type.String({ description: 'Parent account name.' }),
                        ),
                        pickupHolidays: Type.Optional(
                          Type.Array(Type.String({ description: 'Holliday date.' }), {
                            description: 'Holidays which apply for pickup point.',
                          }),
                        ),
                        seller: Type.Optional(
                          Type.String({ description: 'Seller corresponding to pickup point.' }),
                        ),
                        tagsLabel: Type.Optional(
                          Type.Array(Type.String({ description: 'Tag' }), {
                            description: 'List of tags.',
                          }),
                        ),
                      },
                      {
                        examples: [
                          {
                            _sort: [1624907190000],
                            accountGroupId: '814a304c-6fe9-4160-b81e-4c7799170993',
                            accountOwnerId: 'c97ef6c8-491a-439f-927c-f9918644329f',
                            accountOwnerName: 'coinshop',
                            address: {
                              city: 'Rio de Janeiro',
                              complement: '',
                              country: { acronym: 'BRA', name: 'Brasil' },
                              location: { latitude: -22.83468, longitude: -43.36043 },
                              neighborhood: 'Barros Filho',
                              number: '21000',
                              postalCode: '21515-001',
                              reference: '',
                              state: 'RJ',
                              street: 'Avenida Brasil',
                            },
                            businessHours: [
                              { closingTime: '23:59:00', dayOfWeek: 1, openingTime: '00:00:00' },
                              { closingTime: '23:59:00', dayOfWeek: 2, openingTime: '00:00:00' },
                              { closingTime: '23:59:00', dayOfWeek: 3, openingTime: '00:00:00' },
                              { closingTime: '23:59:00', dayOfWeek: 4, openingTime: '00:00:00' },
                              { closingTime: '23:59:00', dayOfWeek: 5, openingTime: '00:00:00' },
                            ],
                            description: 'Pup1 description',
                            distance: 1624907186176,
                            formatted_address: 'undefined',
                            id: '777',
                            instructions: '',
                            isActive: true,
                            isThirdPartyPickup: false,
                            name: 'RetireAqui',
                            originalId: 'Id',
                            parentAccountName: 'parent account name',
                            pickupHolidays: [],
                            seller: 'coinshop',
                            tagsLabel: [],
                          },
                        ],
                      },
                    ),
                    {
                      examples: [
                        [
                          {
                            address: {
                              city: 'Rio de Janeiro',
                              complement: '',
                              country: { acronym: 'BRA', name: 'Brazil' },
                              location: {
                                latitude: -22.92860984802246,
                                longitude: -22.92860984802246,
                              },
                              neighborhood: 'Catete',
                              number: '',
                              postalCode: '22220070',
                              state: 'RJ',
                              street: 'Rua Artur Bernardes',
                            },
                            businessHours: [
                              { closingTime: '21:00:00', dayOfWeek: 0, openingTime: '11:00:00' },
                            ],
                            description: 'Loja Barra da Tijuca',
                            formatted_address: 'undefined',
                            id: '12345',
                            instructions: 'Loja Barra da Tijuca',
                            isActive: true,
                            name: 'Loja Barra da Tijuca',
                            warehouseId: null,
                          },
                        ],
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List all pickup points',
      tags: ['Pickup points'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/_search',
    describeRoute({
      deprecated: false,
      description: 'Lists paged pickup points in your store.',
      operationId: 'Getpaged',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'List paged Pickup Points',
      tags: ['Pickup points'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.String({ examples: ['{{pageNumber}}'] }),
          pageSize: Type.String({ examples: ['{{pageSize}}'] }),
          keyword: Type.String({ examples: [''] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    describeRoute({
      deprecated: false,
      description: "Lists your store's pickup points while searching by ID.",
      operationId: 'GetById',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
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
                            {
                              examples: [
                                { latitude: -22.974477767944336, longitude: -43.18672561645508 },
                              ],
                            },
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
                              location: {
                                latitude: -22.92860984802246,
                                longitude: -22.92860984802246,
                              },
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
                          {
                            closingTime: Type.String(),
                            dayOfWeek: Type.Integer(),
                            openingTime: Type.String(),
                          },
                          {
                            examples: [
                              { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
                            ],
                          },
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
                      examples: [
                        {
                          address: {
                            city: 'Rio de Janeiro',
                            complement: '',
                            country: { acronym: 'BRA', name: 'Brazil' },
                            location: {
                              latitude: -22.92860984802246,
                              longitude: -22.92860984802246,
                            },
                            neighborhood: 'Catete',
                            number: '',
                            postalCode: '22220070',
                            state: 'RJ',
                            street: 'Rua Artur Bernardes',
                          },
                          businessHours: [
                            { closingTime: '21:00:00', dayOfWeek: 0, openingTime: '11:00:00' },
                          ],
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
                  ),
                ),
              ),
            },
          },
          description: '',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '546', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Wed, 25 Oct 2017 20:24:00 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-CacheServer': {
              content: {
                'text/plain': { example: 'janus-apicache-nginx-21', schema: { type: 'string' } },
              },
            },
            'X-Powered-by-VTEX-Janus-ApiCache': {
              content: { 'text/plain': { example: 'v1.3.19', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.44.1-beta', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'beta', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Status-Janus-ApiCache': {
              content: { 'text/plain': { example: 'MISS', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'logist-v6.3.54-beta.2+1365', schema: { type: 'string' } },
              },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: 'd9cb24ab-d650-4728-8a79-a981fbbdc9a2',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'List Pickup Point By ID',
      tags: ['Pickup points'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pickupPointId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    describeRoute({
      deprecated: false,
      description:
        'Creates or updates [pickup points](https://help.vtex.com/en/subcategory/pickup-points--1c5Btie9ou2Gg2iUo0ggqM#) in your store by Pickup Point ID.',
      operationId: 'CreateUpdatePickupPoint',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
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
                            {
                              examples: [
                                { latitude: -22.974477767944336, longitude: -43.18672561645508 },
                              ],
                            },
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
                              location: {
                                latitude: -22.974477767944336,
                                longitude: -43.18672561645508,
                              },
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
                          {
                            closingTime: Type.String(),
                            dayOfWeek: Type.Integer(),
                            openingTime: Type.String(),
                          },
                          {
                            examples: [
                              { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
                            ],
                          },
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
                      examples: [
                        {
                          address: {
                            city: 'Rio de Janeiro',
                            complement: '',
                            country: { acronym: 'BRA', name: 'Brazil' },
                            location: {
                              latitude: -22.974477767944336,
                              longitude: -43.18672561645508,
                            },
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
                  ),
                ),
              ),
            },
          },
          description: '',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '922', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 14 Dec 2018 17:39:52 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: {
              content: { 'text/plain': { example: 'Powered by VTEX', schema: { type: 'string' } } },
            },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.44.60', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'logist-v6.4.58+1915', schema: { type: 'string' } },
              },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: 'c0c59544-e9bb-476c-81c8-ebf4d5f027f2',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'Create/Update Pickup Point',
      tags: ['Pickup points'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ pickupPointId: Type.String({ examples: ['123456789'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/pickuppoints/:pickupPointId',
    describeRoute({
      deprecated: false,
      description: 'Deletes a given pickup point for your store, by pickup point ID.',
      operationId: 'Delete',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Delete Pickup Point',
      tags: ['Pickup points'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ pickupPointId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/warehouses',
    describeRoute({
      deprecated: false,
      description: 'Lists information about all warehouses set up in your store.',
      operationId: 'AllWarehouses',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: [
                {
                  id: '1937054',
                  isActive: true,
                  name: 'Estoque A',
                  pickupPointIds: [1, 2, 3],
                  priority: 0,
                  warehouseDocks: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
                },
                {
                  id: '140ac66',
                  isActive: true,
                  name: 'Estoque B',
                  pickupPointIds: [1, 2, 3],
                  priority: 0,
                  warehouseDocks: [{ cost: 0, dockId: '139270d', time: '00:00:00' }],
                },
              ],
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.String({
                          description: 'Code that identifies a warehouse.',
                          examples: ['warehouse123'],
                        }),
                        isActive: Type.Boolean({
                          description:
                            'Shows if the warehouse is active (`true`) or inactive (`false`).',
                          examples: [true],
                        }),
                        name: Type.String({
                          description: 'Name of the warehouse.',
                          examples: ['Main Warehouse'],
                        }),
                        pickupPointIds: Type.Array(Type.Any(), {
                          description:
                            "This field returns a list of the [pickup points' IDs](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) associated with the given warehouse.",
                          examples: [['NameId1']],
                        }),
                        priority: Type.Integer({
                          description:
                            'If the warehouse was configured as a priority. When no priority was set, the value returns`0`.',
                          examples: [0],
                        }),
                        warehouseDocks: Type.Array(
                          Type.Object(
                            {
                              cost: Type.Number({
                                description:
                                  'Extra charges added to the shipping rate when **Additional shipping costs** are configured.',
                                examples: [1],
                              }),
                              dockId: Type.String({
                                description: 'Code that identifies a dock.',
                                examples: ['dock1'],
                              }),
                              time: Type.String({
                                description:
                                  "This field returns the dock's processing time in days and hours. If none is configured, the request returns `00:00:00`.",
                                examples: ['00:00:00'],
                              }),
                            },
                            {
                              description:
                                'Information related to the docks available for the given warehouse.',
                              examples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
                            },
                          ),
                          {
                            description:
                              'Information related to the docks available for the warehouses.',
                          },
                        ),
                      },
                      {
                        examples: [
                          {
                            id: '1937054',
                            isActive: true,
                            name: 'Estoque A',
                            pickupPointIds: [1, 2, 3],
                            priority: 0,
                            warehouseDocks: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
                          },
                        ],
                      },
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '877', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 15 Apr 2016 20:00:55 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-CacheServer': {
              content: {
                'text/plain': { example: 'janus-apicache-nginx5', schema: { type: 'string' } },
              },
            },
            'X-Powered-by-VTEX-Janus-ApiCache': {
              content: { 'text/plain': { example: 'v1.3.8', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.26.4', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Router': {
              content: { 'text/plain': { example: '2.1.155', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Status-Janus-ApiCache': {
              content: { 'text/plain': { example: 'MISS', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'logist-v6.2.96-stable+863', schema: { type: 'string' } },
              },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '718fc3ea-7ad8-458c-a20b-e9cc63df3173',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'List all warehouses',
      tags: ['Warehouses'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses',
    describeRoute({
      deprecated: false,
      description: "Creates or updates your store's warehouses",
      operationId: 'Create/UpdateWarehouse',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Create/update warehouse',
      tags: ['Warehouses'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId',
    describeRoute({
      deprecated: false,
      description: 'Lists the information of a given warehouse, searching by warehouse ID.',
      operationId: 'WarehouseById',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: {
                id: '15bfc76',
                isActive: true,
                name: 'Estoque Principal',
                pickupPointIds: [1, 2, 3],
                priority: 0,
                warehouseDocks: [{ cost: 5, dockId: '1a8bce3', time: '3.00:00:00' }],
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.Optional(Type.String()),
                      isActive: Type.Optional(
                        Type.Boolean({
                          description:
                            'Shows if the warehouse is active (`true`) or inactive (`false`).',
                          examples: [true],
                        }),
                      ),
                      name: Type.Optional(Type.String()),
                      pickupPointIds: Type.Optional(
                        Type.Array(Type.Any(), {
                          description:
                            "This field returns a list of the [pickup points' IDs](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) associated with the given warehouse.",
                          examples: [['NameId1']],
                        }),
                      ),
                      priority: Type.Optional(
                        Type.Integer({
                          description:
                            'If the warehouse was configured as a priority. When no priority was set, the value returns`0`.',
                          examples: [0],
                        }),
                      ),
                      warehouseDocks: Type.Optional(
                        Type.Array(
                          Type.Object(
                            { cost: Type.Number(), dockId: Type.String(), time: Type.String() },
                            { examples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }] },
                          ),
                          { description: '' },
                        ),
                      ),
                    },
                    {
                      examples: [
                        {
                          id: '1937054',
                          isActive: true,
                          name: 'Estoque A',
                          pickupPointIds: [1, 2, 3],
                          priority: 0,
                          warehouseDocks: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '119', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 15 Apr 2016 20:01:12 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-CacheServer': {
              content: {
                'text/plain': { example: 'janus-apicache-nginx5', schema: { type: 'string' } },
              },
            },
            'X-Powered-by-VTEX-Janus-ApiCache': {
              content: { 'text/plain': { example: 'v1.3.8', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.26.4', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Status-Janus-ApiCache': {
              content: { 'text/plain': { example: 'MISS', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Processado': {
              content: { 'text/plain': { example: '119', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'logist-v6.2.96-stable+863', schema: { type: 'string' } },
              },
            },
            'X-VTEX-Janus-SO': {
              content: { 'text/plain': { example: 'Linux', schema: { type: 'string' } } },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '22863291-d5a7-43a6-b611-352e80d6fd24',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'List warehouse by ID',
      tags: ['Warehouses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ warehouseId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId',
    describeRoute({
      deprecated: false,
      description: 'Deletes given warehouse by warehouse ID.',
      operationId: 'RemoveWarehouse',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Remove warehouse',
      tags: ['Warehouses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ warehouseId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/activation',
    describeRoute({
      deprecated: false,
      description: 'Activates a given warehouse, by warehouse ID.',
      operationId: 'ActivateWarehouse',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Activate warehouse',
      tags: ['Warehouses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ warehouseId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/configuration/warehouses/:warehouseId/deactivation',
    describeRoute({
      deprecated: false,
      description: 'Deactivates a given warehouse by warehouse ID.',
      operationId: 'DeactivateWarehouse',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Deactivate warehouse',
      tags: ['Warehouses'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ warehouseId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:itemId/warehouses/:warehouseId/dispatched',
    describeRoute({
      deprecated: false,
      description:
        'Lists inventory with dispatched reservations. When the number of active reservations is more than 2000 the return is an error with status code 400 (BadRequest) and the message: Too many active reservations.',
      operationId: 'Getinventorywithdispatchedreservations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      availableQuantity: Type.Optional(
                        Type.Integer({ description: 'Available quantity.' }),
                      ),
                      dispatchedReservationsQuantity: Type.Optional(
                        Type.Integer({ description: 'Dispatched reservations quantity.' }),
                      ),
                      isUnlimitedQuantity: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
                        }),
                      ),
                      quantity: Type.Optional(Type.Integer({ description: 'SKU quantity.' })),
                      skuId: Type.Optional(Type.String({ description: 'SKU ID.' })),
                      totalReservedQuantity: Type.Optional(
                        Type.Integer({ description: 'Total reserved quantity of the SKU.' }),
                      ),
                      warehouseId: Type.Optional(Type.String({ description: 'Warehouse ID.' })),
                    }),
                    {
                      examples: [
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
                    },
                  ),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List inventory with dispatched reservations',
      tags: ['Inventory'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ itemId: Type.String(), warehouseId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/docks/:dockId',
    describeRoute({
      deprecated: false,
      description: 'Lists inventory information per dock set up in your store.',
      operationId: 'Inventoryperdock',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      availableQuantity: Type.Optional(
                        Type.Integer({
                          description:
                            'Amount of items available for sale. Difference between total quantity and reserved quantity.',
                        }),
                      ),
                      dateOfSupplyUtc: Type.Optional(
                        Type.String({ description: 'Date of supply lot in UTC.' }),
                      ),
                      deliveryChannel: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'List of delivery channels available.',
                        }),
                      ),
                      dockId: Type.Optional(Type.String({ description: 'Dock ID.' })),
                      isUnlimited: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
                        }),
                      ),
                      keepSellingAfterExpiration: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
                        }),
                      ),
                      reservedQuantity: Type.Optional(
                        Type.Integer({ description: 'Reserved quantity of the SKU.' }),
                      ),
                      salesChannel: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'List of sales channels associated.',
                        }),
                      ),
                      skuId: Type.Optional(Type.String({ description: 'SKU ID.' })),
                      timeToRefill: Type.Optional(
                        Type.String({ description: 'Time to refill (deprecated).' }),
                      ),
                      totalQuantity: Type.Optional(
                        Type.Integer({ description: 'Total quantity of SKU.' }),
                      ),
                      transfer: Type.Optional(Type.String({ description: 'Transfer.' })),
                      warehouseId: Type.Optional(Type.String({ description: 'Warehouse ID.' })),
                    }),
                    {
                      examples: [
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
                    },
                  ),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List inventory per dock',
      tags: ['Inventory'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ skuId: Type.String(), dockId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/docks/:dockId/warehouses/:warehouseId',
    describeRoute({
      deprecated: false,
      description: 'Lists information of inventory per dock and warehouse.',
      operationId: 'Inventoryperdockandwarehouse',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      availableQuantity: Type.Optional(
                        Type.Integer({
                          description:
                            'Amount of items available for sale. Difference between total quantity and reserved quantity.',
                        }),
                      ),
                      dateOfSupplyUtc: Type.Optional(
                        Type.String({ description: 'Date of supply lot in UTC.' }),
                      ),
                      deliveryChannel: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'List of delivery channels available.',
                        }),
                      ),
                      dockId: Type.Optional(Type.String({ description: 'Dock ID.' })),
                      isUnlimited: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
                        }),
                      ),
                      keepSellingAfterExpiration: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
                        }),
                      ),
                      reservedQuantity: Type.Optional(
                        Type.Integer({ description: 'Reserved quantity of the SKU.' }),
                      ),
                      salesChannel: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'List of sales channels associated.',
                        }),
                      ),
                      skuId: Type.Optional(Type.String({ description: 'SKU ID.' })),
                      timeToRefill: Type.Optional(
                        Type.String({ description: 'Time to refill (deprecated).' }),
                      ),
                      totalQuantity: Type.Optional(
                        Type.Integer({ description: 'Total quantity of SKU.' }),
                      ),
                      transfer: Type.Optional(Type.String({ description: 'Transfer.' })),
                      warehouseId: Type.Optional(Type.String({ description: 'Warehouse ID.' })),
                    }),
                    {
                      examples: [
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
                    },
                  ),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List inventory per dock and warehouse',
      tags: ['Inventory'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ skuId: Type.String(), dockId: Type.String(), warehouseId: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId',
    describeRoute({
      deprecated: false,
      description: 'Lists inventory information per warehouse on your store.',
      operationId: 'Inventoryperwarehouse',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      availableQuantity: Type.Optional(
                        Type.Integer({
                          description:
                            'Amount of items available for sale. Difference between total quantity and reserved quantity.',
                        }),
                      ),
                      dateOfSupplyUtc: Type.Optional(
                        Type.String({ description: 'Date of supply lot in UTC.' }),
                      ),
                      deliveryChannel: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'List of delivery channels available.',
                        }),
                      ),
                      dockId: Type.Optional(Type.String({ description: 'Dock ID.' })),
                      isUnlimited: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
                        }),
                      ),
                      keepSellingAfterExpiration: Type.Optional(
                        Type.Boolean({
                          description:
                            'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
                        }),
                      ),
                      reservedQuantity: Type.Optional(
                        Type.Integer({ description: 'Reserved quantity of the SKU.' }),
                      ),
                      salesChannel: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'List of sales channels associated.',
                        }),
                      ),
                      skuId: Type.Optional(Type.String({ description: 'SKU ID.' })),
                      timeToRefill: Type.Optional(
                        Type.String({ description: 'Time to refill (deprecated).' }),
                      ),
                      totalQuantity: Type.Optional(
                        Type.Integer({ description: 'Total quantity of SKU.' }),
                      ),
                      transfer: Type.Optional(Type.String({ description: 'Transfer.' })),
                      warehouseId: Type.Optional(Type.String({ description: 'Warehouse ID.' })),
                    }),
                    {
                      examples: [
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
                    },
                  ),
                ),
              ),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List inventory per warehouse',
      tags: ['Inventory'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ skuId: Type.String(), warehouseId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots',
    describeRoute({
      deprecated: false,
      description: 'Returns a list of the supply lots of an SKU in a specific warehouse.',
      operationId: 'GetSupplyLots',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'List supply lots',
      tags: ['Inventory'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ skuId: Type.String(), warehouseId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.String({ examples: ['application/json'] }),
          'content-type': Type.String({ examples: ['application/json; charset=utf-8'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots/:supplyLotId',
    describeRoute({
      deprecated: false,
      description:
        'Creates a new Supply Lot. A Supply Lot lets the store sell products that are not currently available in stock but whose arrival is already scheduled.\n\nCheck out our [documentation](https://help.vtex.com/en/tutorial/setting-up-future-inventory--UMSGjooqRfkRbeoh94kS4) about this feature.',
      operationId: 'SaveSupplyLot',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Save supply lot',
      tags: ['Inventory'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          skuId: Type.String(),
          warehouseId: Type.String(),
          supplyLotId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/items/:skuId/warehouses/:warehouseId/supplyLots/:supplyLotId/transfer',
    describeRoute({
      deprecated: false,
      description:
        'Transfers an SKU from a Supply Lot to the currently available inventory.\n\nCheck out how this transfer works in further detail by reading our [documentation](https://help.vtex.com/pt/tutorial/configurar-estoque-futuro--UMSGjooqRfkRbeoh94kS4) about this feature.',
      operationId: 'TransferSupplyLot',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Transfer supply lot',
      tags: ['Inventory'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          skuId: Type.String(),
          warehouseId: Type.String(),
          supplyLotId: Type.String(),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations',
    describeRoute({
      deprecated: false,
      description:
        'Creates [reservation](https://help.vtex.com/en/tutorial/how-does-reservation-work--tutorials_92).',
      operationId: 'CreateReservation',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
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
                Status: 1,
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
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
                                      {
                                        height: 10,
                                        length: 35,
                                        maxSumDimension: 0,
                                        weight: 800,
                                        width: 12,
                                      },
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
                          },
                        ),
                        { description: '' },
                      ),
                      Status: Type.Integer(),
                    },
                    {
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
                          Status: 1,
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '620', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 15 Apr 2016 19:59:18 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            Vary: {
              content: { 'text/plain': { example: 'Accept-Encoding', schema: { type: 'string' } } },
            },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-CacheServer': {
              content: {
                'text/plain': { example: 'janus-apicache-nginx5', schema: { type: 'string' } },
              },
            },
            'X-Powered-by-VTEX-Janus-ApiCache': {
              content: { 'text/plain': { example: 'v1.3.8', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.26.4', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Router': {
              content: { 'text/plain': { example: '2.1.155', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'logist-v6.2.96-stable+863', schema: { type: 'string' } },
              },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '4e3847c0-596e-4abd-a761-e711bb68bdfa',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'Create reservation',
      tags: ['Reservations'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:reservationId',
    describeRoute({
      deprecated: false,
      description: "Lists reservation's information by ID.",
      operationId: 'ReservationById',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: {
                AuthorizedDateUtc: '2016-04-15T19:59:40.9832533+00:00',
                CanceledDateUtc: '0001-01-01T00:00:00+00:00',
                ConfirmedDateUtc: '0001-01-01T00:00:00+00:00',
                Errors: [],
                IsSucess: true,
                LastUpdateDateUtc: '2016-04-15T19:59:40.9832533+00:00',
                LockId: '621a9121-06c9-4731-96d1-edf8c5c23877',
                MaximumConfirmationDateUtc: '2016-04-15T20:09:40.9832533+00:00',
                PickupPointItemOptions: 'PUP 1',
                ReservationDateUtc: '2016-04-15T19:59:40.9832533+00:00',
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
                Status: 1,
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      AuthorizedDateUtc: Type.Optional(
                        Type.String({ description: 'Authorized date in UTC.' }),
                      ),
                      CanceledDateUtc: Type.Optional(
                        Type.String({ description: 'Canceled date in UTC.' }),
                      ),
                      ConfirmedDateUtc: Type.Optional(
                        Type.String({ description: 'Confirmed date in UTC.' }),
                      ),
                      Errors: Type.Optional(
                        Type.Array(Type.String(), {
                          description: 'Information on errors, if there are any.',
                        }),
                      ),
                      IsSucess: Type.Optional(Type.Boolean()),
                      LastUpdateDateUtc: Type.Optional(
                        Type.String({ description: 'Date of the last update in UTC.' }),
                      ),
                      LockId: Type.Optional(Type.String({ description: 'Lock ID.' })),
                      MaximumConfirmationDateUtc: Type.Optional(
                        Type.String({ description: 'Maximum confirmation date in UTC.' }),
                      ),
                      PickupPointItemOptions: Type.Optional(
                        Type.String({ description: 'Pickup point item options.' }),
                      ),
                      ReservationDateUtc: Type.Optional(
                        Type.String({ description: 'Reservation date in UTC.' }),
                      ),
                      SalesChannel: Type.Optional(Type.String({ description: 'Sales channel.' })),
                      SlaRequest: Type.Optional(
                        Type.Array(
                          Type.Object({
                            deliveryWindows: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            dockId: Type.Optional(Type.String()),
                            dockTime: Type.Optional(Type.String()),
                            freightTableId: Type.Optional(Type.String()),
                            freightTableName: Type.Optional(Type.String()),
                            item: Type.Optional(
                              Type.Object(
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
                                        {
                                          height: 10,
                                          length: 35,
                                          maxSumDimension: 0,
                                          weight: 800,
                                          width: 12,
                                        },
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
                                },
                              ),
                            ),
                            listPrice: Type.Optional(Type.Number()),
                            location: Type.Optional(
                              Type.Object(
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
                            ),
                            pickupStoreInfo: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            promotionalPrice: Type.Optional(Type.Number()),
                            slaType: Type.Optional(Type.String()),
                            slaTypeName: Type.Optional(Type.String()),
                            timeToDockPlusDockTime: Type.Optional(Type.String()),
                            totalTime: Type.Optional(Type.String()),
                            transitTime: Type.Optional(Type.String()),
                            wareHouseId: Type.Optional(Type.String()),
                            wmsEndPoint: Type.Optional(Type.String()),
                          }),
                          { description: 'Information on SLA request.' },
                        ),
                      ),
                      Status: Type.Optional(
                        Type.Integer({
                          description:
                            'Reservation status, being:\n\r`0`: `NotCommitted`\n\r`1`: `Authorized`\n\r`2`: `Confirmed`\n\r`3`: `Canceled_AbortedCommitted`\n\r`4`: `Canceled_AuthorizationExpired`\n\r`5`: `Canceled_Manually`',
                        }),
                      ),
                    },
                    {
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
                          PickupPointItemOptions: 'PUP 1',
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
                          Status: 1,
                        },
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '621', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 15 Apr 2016 20:00:01 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            Vary: {
              content: { 'text/plain': { example: 'Accept-Encoding', schema: { type: 'string' } } },
            },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-CacheServer': {
              content: {
                'text/plain': { example: 'janus-apicache-nginx5', schema: { type: 'string' } },
              },
            },
            'X-Powered-by-VTEX-Janus-ApiCache': {
              content: { 'text/plain': { example: 'v1.3.8', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.26.4', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Router': {
              content: { 'text/plain': { example: '2.1.155', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Cache-Status-Janus-ApiCache': {
              content: { 'text/plain': { example: 'MISS', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'logist-v6.2.96-stable+863', schema: { type: 'string' } },
              },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: 'ffa62df6-4fd0-4cf0-a348-1f3964abc4c4',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'List reservation by ID',
      tags: ['Reservations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reservationId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/acknowledge',
    describeRoute({
      deprecated: false,
      description: 'Acknowledges reservations made by reservation ID.',
      operationId: 'AcknowledgmentReservation',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Acknowledgment reservation',
      tags: ['Reservations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reservationId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/cancel',
    describeRoute({
      deprecated: false,
      description: 'Cancels reservation by reservation ID.',
      operationId: 'CancelReservation',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Cancel reservation',
      tags: ['Reservations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reservationId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/inventory/reservations/:reservationId/confirm',
    describeRoute({
      deprecated: false,
      description: 'Confirms reservation by reservation ID.',
      operationId: 'ConfirmReservation',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Confirm reservation',
      tags: ['Reservations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ reservationId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/reservations/:warehouseId/:skuId',
    describeRoute({
      deprecated: false,
      description: 'Lists reservations in your store, by searching through warehouse and SKU.',
      operationId: 'ReservationbyWarehouseandSku',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'List reservation by warehouse and SKU',
      tags: ['Reservations'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ warehouseId: Type.String(), skuId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/inventory/skus/:skuId',
    describeRoute({
      deprecated: false,
      description: "Lists your store's inventory by SKU ID",
      operationId: 'InventoryBySku',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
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
                  ),
                ),
              ),
            },
          },
          description: '',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '926', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 20 May 2016 14:11:32 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: {
              content: {
                'text/plain': { example: 'Microsoft-IIS/10.0', schema: { type: 'string' } },
              },
            },
            'X-AspNet-Version': {
              content: { 'text/plain': { example: '4.0.30319', schema: { type: 'string' } } },
            },
            'X-Powered-By': {
              content: { 'text/plain': { example: 'ASP.NET', schema: { type: 'string' } } },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '79a7a62f-03b8-42f8-bcb9-686bb6d67155',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'List inventory by SKU',
      tags: ['Inventory'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ skuId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/inventory/skus/:skuId/warehouses/:warehouseId',
    describeRoute({
      deprecated: false,
      description: 'Updates inventory for a given SKU and warehouse.',
      operationId: 'UpdateInventoryBySkuandWarehouse',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Update inventory by SKU and warehouse',
      tags: ['Inventory'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ skuId: Type.String(), warehouseId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/shipping-policies',
    describeRoute({
      description:
        'This endpoint lists existing shipping policies from carriers in your store.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.',
      responses: { '200': { description: 'OK' } },
      summary: 'List shipping policies',
      tags: ['Shipping Policies'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.String({ examples: ['page'] }),
          perPage: Type.String({ examples: ['perPage'] }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/shipping-policies',
    describeRoute({
      description:
        'This endpoint creates new shipping policies from carriers in your store.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.',
      responses: { '200': { description: 'OK' } },
      summary: 'Create shipping policy',
      tags: ['Shipping Policies'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          businessHourSettings: Type.Object(
            {
              carrierBusinessHours: Type.Array(
                Type.Object(
                  {
                    closingTime: Type.String({
                      description: 'Closing time.',
                      examples: ['23:59:59'],
                    }),
                    dayOfWeek: Type.Integer({
                      description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                      examples: [1],
                    }),
                    openingTime: Type.String({
                      description: 'Opening time.',
                      examples: ['00:00:00'],
                    }),
                  },
                  { description: 'Object containing business hour configuration.' },
                ),
                { description: 'Array containing objects with business hour configurations.' },
              ),
              isOpenOutsideBusinessHours: Type.Boolean({
                description:
                  'Select whether the shipping policy allows deliveries outside business hours.',
                examples: [true],
              }),
            },
            {
              description: 'Business hour configuration.',
              examples: [
                {
                  carrierBusinessHours: [
                    { closingTime: '18:59:59', dayOfWeek: 0, openingTime: '09:00:00' },
                  ],
                  isOpenOutsideBusinessHours: true,
                },
              ],
            },
          ),
          carrierSchedule: Type.Optional(
            Type.Array(
              Type.Object({
                dayOfWeek: Type.Optional(
                  Type.Integer({
                    description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                    examples: [0],
                  }),
                ),
                timeLimit: Type.Optional(
                  Type.String({ description: 'Time limit.', examples: ['time_limit'] }),
                ),
              }),
              { description: 'Schedule sent by the carrier, to configure Shipping policy' },
            ),
          ),
          cubicWeightSettings: Type.Object(
            {
              minimunAcceptableVolumetricWeight: Type.Number({ description: '', examples: [0] }),
              volumetricFactor: Type.Number({
                description: 'Factor that will be used on the cubic weight calculation.',
                examples: [0],
              }),
            },
            {
              description: "Measure that accounts package's volume, and not only weight.",
              examples: [{ minimunAcceptableVolumetricWeight: 5, volumetricFactor: 3 }],
            },
          ),
          deliveryScheduleSettings: Type.Object(
            {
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
                },
              ),
              maxRangeDelivery: Type.Number({
                description:
                  "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
                examples: [0],
              }),
              useDeliverySchedule: Type.Boolean({
                description: 'Select the Scheduled Delivery configuration.',
                examples: [true],
              }),
            },
            {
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
            },
          ),
          id: Type.String({ description: 'ID of the shipping policy.', examples: ['123'] }),
          isActive: Type.Boolean({
            description: 'Indicates whether shipping policy is active or not.',
            examples: [false],
          }),
          maxDimension: Type.Object(
            {
              largestMeasure: Type.Number({
                description: 'Largest measure of the package.',
                examples: [0],
              }),
              maxMeasureSum: Type.Number({
                description: 'Sum of all maximum measures of the package.',
                examples: [0],
              }),
            },
            {
              description:
                'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
              examples: [{ largestMeasure: 15, maxMeasureSum: 25 }],
            },
          ),
          maximumValueAceptable: Type.Number({
            description: 'Maximum value accepted by the carrier, to realize the shipping.',
            examples: [0],
          }),
          minimumValueAceptable: Type.Number({
            description: 'Minimum value accepted by the carrier, to realize the shipping.',
            examples: [0],
          }),
          modalSettings: Type.Object(
            {
              modals: Type.Array(Type.Any(), {
                description: 'Type of special freight.',
                examples: [['Modal1']],
              }),
              useOnlyItemsWithDefinedModal: Type.Boolean({
                description:
                  "When set as `true`, the modal's configurations will apply only for items with a defined modal.",
                examples: [false],
              }),
            },
            {
              description:
                'Configurations for the [modal](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125), which is the attachement of a specific product to a carrier specialized in delivering that type of product.',
              examples: [{ modals: ['Modal1'], useOnlyItemsWithDefinedModal: false }],
            },
          ),
          name: Type.String({ description: 'Name of the shipping policy.', examples: ['Normal'] }),
          numberOfItemsPerShipment: Type.Integer({
            description:
              "Capacity of your store's logistics of shipment, determines number of items permitted per shipment.",
            examples: [5],
          }),
          pickupPointsSettings: Type.Object(
            {
              pickupPointIds: Type.Array(Type.Any(), {
                description:
                  'Insert the IDs for pickup points previously configured in your store.',
                examples: [['Id1', 'Id2']],
              }),
              pickupPointTags: Type.Array(Type.Any(), {
                description:
                  'Insert the tags for pickup points previously configured in your store.',
                examples: [['Tag1', 'Tag2']],
              }),
              sellers: Type.Array(Type.Any(), {
                description:
                  'Sellers that will be associated with the [pickup points](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) of the shipping policy being created.',
                examples: [['Seller1']],
              }),
            },
            {
              description: 'Configuration for Pickup Points.',
              examples: [
                { pickupPointIds: ['null'], pickupPointTags: ['null'], sellers: ['cosmetics2'] },
              ],
            },
          ),
          shippingMethod: Type.String({
            description:
              'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation',
            examples: ['Normal'],
          }),
          weekendAndHolidays: Type.Object(
            {
              holiday: Type.Boolean({
                description: 'Does the shipping policy allow deliveries onholidays?',
                examples: [false],
              }),
              saturday: Type.Boolean({
                description: 'Does the shipping policy allow deliveries on saturdays?',
                examples: [false],
              }),
              sunday: Type.Boolean({
                description: 'Does the shipping policy allow deliveries on sundays?',
                examples: [false],
              }),
            },
            {
              description: 'If the shipping policy includes deliveries on weekends and holidays.',
              examples: [{ holiday: false, saturday: false, sunday: false }],
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/logistics/pvt/shipping-policies/:id',
    describeRoute({
      description:
        'This endpoint lists existing [shipping policies](https://help.vtex.com/en/tutorial/shipping-policy--tutorials_140) from carriers in your store, searching by their IDs.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.',
      responses: { '200': { description: 'OK' } },
      summary: 'Retrieve shipping policy by ID',
      tags: ['Shipping Policies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['id'] }) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/logistics/pvt/shipping-policies/:id',
    describeRoute({
      description:
        'This endpoint updates information on existing Shipping Policies from carriers.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.',
      responses: { '200': { description: 'OK' } },
      summary: 'Update shipping policy',
      tags: ['Shipping Policies'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['shippingpolicyid1'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          deliveryOnWeekends: Type.Boolean({
            description: 'If the shipping policy (carrier) delivers on weekends',
            examples: [false],
          }),
          deliveryScheduleSettings: Type.Optional(
            Type.Object(
              {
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
                maxRangeDelivery: Type.Number({
                  description:
                    "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
                  examples: [0],
                }),
                useDeliverySchedule: Type.Boolean({
                  description: 'Select the Scheduled Delivery configuration.',
                  examples: [true],
                }),
              },
              { description: 'Settings for the Scheduled Delivery feature.' },
            ),
          ),
          isActive: Type.Boolean({
            description: 'If the shipping policy is active or not.',
            examples: [true],
          }),
          maxDimension: Type.Object(
            {
              largestMeasure: Type.Number({
                description: 'Largest measure of the package.',
                examples: [0],
              }),
              maxMeasureSum: Type.Number({
                description: 'Sum of all maximum measures of the package.',
                examples: [0],
              }),
            },
            {
              description:
                'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
              examples: [{ largestMeasure: 10, maxMeasureSum: 30 }],
            },
          ),
          name: Type.String({
            description: 'Name of the shipping policy',
            examples: ['Correios PAC'],
          }),
          shippingMethod: Type.String({
            description:
              'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation.',
            examples: ['Normal'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/logistics/pvt/shipping-policies/:id',
    describeRoute({
      description:
        'This endpoint deletes existing shipping policies from carriers in your store, searching by their IDs.',
      responses: { '200': { description: 'OK' } },
      summary: 'Delete shipping policies by ID',
      tags: ['Shipping Policies'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['id'] }) }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          accept: Type.Optional(Type.String({ default: 'application/json' })),
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/logistics/pvt/shipping/calculate',
    describeRoute({
      deprecated: false,
      description:
        "Endpoint used by the checkout to calculate the Service Level Agreement (SLA), a contract between the store and shoppers on the order's fulfillment conditions, such as the shipping estimated date. \r\n\r\nThe calculation of the estimated date considers the [shipping policy](https://help.vtex.com/en/tutorial/shipping-policy--tutorials_140) and [loading dock](https://help.vtex.com/en/tutorial/loading-dock--5DY8xHEjOLYDVL41Urd5qj) related to the order.",
      operationId: 'CalculateSLA',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              example: [
                [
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
                    itemId: '2390059',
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
                  {
                    aditionalTimeBlockedDays: '00:00:00',
                    availabilityQuantity: 500,
                    carrierSchedule: [],
                    coordinates: null,
                    deliveryOnWeekends: true,
                    deliveryWindows: [],
                    dockId: '1_1_1',
                    dockTime: '00:00:00',
                    freightTableId: '11cc4b6',
                    freightTableName: 'Correios PAC',
                    itemId: '2389945',
                    listPrice: 7.88,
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
                    slaType: 'Normal',
                    slaTypeName: 'Normal',
                    timeToDockPlusDockTime: '1.00:00:00',
                    totalTime: '3.00:00:00',
                    transitTime: '2.00:00:00',
                    wareHouseId: '1937054',
                  },
                  {
                    aditionalTimeBlockedDays: '00:00:00',
                    availabilityQuantity: 500,
                    carrierSchedule: [],
                    coordinates: null,
                    deliveryOnWeekends: true,
                    deliveryWindows: [],
                    dockId: '1_1_1',
                    dockTime: '00:00:00',
                    freightTableId: '11cc4b6',
                    freightTableName: 'Correios PAC',
                    itemId: '2390059',
                    listPrice: 7.88,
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
                    slaType: 'Normal',
                    slaTypeName: 'Normal',
                    timeToDockPlusDockTime: '1.00:00:00',
                    totalTime: '3.00:00:00',
                    transitTime: '2.00:00:00',
                    wareHouseId: '1937054',
                  },
                ],
              ],
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Array(
                      Type.Object(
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
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
          description: '',
          headers: {
            'Cache-Control': {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Connection: {
              content: { 'text/plain': { example: 'keep-alive', schema: { type: 'string' } } },
            },
            'Content-Encoding': {
              content: { 'text/plain': { example: 'gzip', schema: { type: 'string' } } },
            },
            'Content-Length': {
              content: { 'text/plain': { example: '632', schema: { type: 'string' } } },
            },
            Date: {
              content: {
                'text/plain': {
                  example: 'Fri, 15 Apr 2016 20:00:26 GMT',
                  schema: { type: 'string' },
                },
              },
            },
            Expires: { content: { 'text/plain': { example: '-1', schema: { type: 'string' } } } },
            Pragma: {
              content: { 'text/plain': { example: 'no-cache', schema: { type: 'string' } } },
            },
            Server: { content: { 'text/plain': { example: 'nginx', schema: { type: 'string' } } } },
            Vary: {
              content: { 'text/plain': { example: 'Accept-Encoding', schema: { type: 'string' } } },
            },
            'X-CDNIgnore': {
              content: { 'text/plain': { example: '1', schema: { type: 'string' } } },
            },
            'X-CacheServer': {
              content: {
                'text/plain': { example: 'janus-apicache-nginx1', schema: { type: 'string' } },
              },
            },
            'X-Powered-by-VTEX-Janus-ApiCache': {
              content: { 'text/plain': { example: 'v1.3.8', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Edge': {
              content: { 'text/plain': { example: 'v1.26.4', schema: { type: 'string' } } },
            },
            'X-Powered-by-VTEX-Janus-Router': {
              content: { 'text/plain': { example: '2.1.155', schema: { type: 'string' } } },
            },
            'X-Track': {
              content: { 'text/plain': { example: 'stable', schema: { type: 'string' } } },
            },
            'X-VTEX-Janus-Router-Backend-App': {
              content: {
                'text/plain': { example: 'logist-v6.2.96-stable+863', schema: { type: 'string' } },
              },
            },
            'x-vtex-operation-id': {
              content: {
                'text/plain': {
                  example: '0c124229-3bb5-4fc2-9d4e-94b9cbe4281f',
                  schema: { type: 'string' },
                },
              },
            },
          },
        },
      },
      summary: 'Calculate SLA',
      tags: ['SLA'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(
            Type.String({ default: 'application/json; charset=utf-8' }),
          ),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
