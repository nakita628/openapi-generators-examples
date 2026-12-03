import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
      v.object({
        capacityType: v.pipe(v.string(), v.metadata({ examples: ['{{capacityType}}'] })),
        shippingPolicyId: v.pipe(v.string(), v.metadata({ examples: ['{{shippingPolicyId}}'] })),
      }),
    ),
    validator(
      'query',
      v.object({
        rangeStart: v.pipe(v.string(), v.metadata({ examples: ['yyyy-mm-dd'] })),
        rangeEnd: v.pipe(v.string(), v.metadata({ examples: ['yyyy-mm-dd'] })),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/vnd.vtex.availability.v1+json'] }),
        ),
      }),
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
      v.object({
        capacityType: v.pipe(v.string(), v.metadata({ examples: ['{{capacityType}}'] })),
        shippingPolicyId: v.pipe(v.string(), v.metadata({ examples: ['{{shippingPolicyId}}'] })),
        windowDay: v.pipe(v.string(), v.metadata({ examples: ['yyyy-mm-dd'] })),
        windowStartTime: v.pipe(v.string(), v.metadata({ examples: ['hhmm'] })),
        windowEndTime: v.pipe(v.string(), v.metadata({ examples: ['hhmm'] })),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/vnd.vtex.availability.v1+json'] }),
        ),
      }),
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
    validator('param', v.object({ carrierId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ carrierId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ carrierId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                v.array(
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
                      priority: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                    priority: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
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
    validator('param', v.object({ dockId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ dockId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ dockId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ dockId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({ carrierId: v.pipe(v.string(), v.metadata({ examples: ['carrier123'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                v.array(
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
      v.object({
        carrierId: v.pipe(v.string(), v.metadata({ examples: ['carrier-123'] })),
        cep: v.pipe(v.string(), v.metadata({ examples: ['12345000'] })),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({
        page: v.pipe(v.string(), v.metadata({ examples: ['{{page}}'] })),
        perPage: v.pipe(v.string(), v.metadata({ examples: ['{{perPage}}'] })),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ polygonName: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ polygonName: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ holidayId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ holidayId: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
      }),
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
    validator('param', v.object({ holidayId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          accountGroupId: v.pipe(v.string(), v.description('Account group ID.')),
                          accountOwnerId: v.pipe(v.string(), v.description('Account owner ID.')),
                          accountOwnerName: v.pipe(
                            v.string(),
                            v.description('Account owner name.'),
                          ),
                          address: v.partial(
                            v.object({
                              city: v.pipe(v.string(), v.description('City.')),
                              complement: v.pipe(v.string(), v.description('Address complement.')),
                              country: v.pipe(
                                v.partial(
                                  v.object({
                                    acronym: v.pipe(
                                      v.string(),
                                      v.description('Three letter ISO code.'),
                                    ),
                                    name: v.pipe(v.string(), v.description('Country name.')),
                                  }),
                                ),
                                v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
                              ),
                              location: v.pipe(
                                v.partial(
                                  v.object({
                                    latitude: v.pipe(v.number(), v.description('Latitude.')),
                                    longitude: v.pipe(v.number(), v.description('Longitude.')),
                                  }),
                                ),
                                v.description('Geolocation properties.'),
                                v.metadata({
                                  examples: [
                                    {
                                      latitude: -22.974477767944336,
                                      longitude: -43.18672561645508,
                                    },
                                  ],
                                }),
                              ),
                              neighborhood: v.pipe(v.string(), v.description('Neighborhood.')),
                              number: v.pipe(
                                v.string(),
                                v.description('Pickup point address number.'),
                              ),
                              postalCode: v.pipe(v.string(), v.description('Postal code.')),
                              state: v.pipe(v.string(), v.description('State.')),
                              street: v.pipe(v.string(), v.description('Street name.')),
                            }),
                          ),
                          businessHours: v.pipe(
                            v.array(
                              v.pipe(
                                v.partial(
                                  v.object({
                                    closingTime: v.pipe(
                                      v.string(),
                                      v.description('Closing time in `hh:mm:ss`.'),
                                    ),
                                    dayOfWeek: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Day of the week, from `0` (sunday) to `6` (saturday).',
                                      ),
                                    ),
                                    openingTime: v.pipe(
                                      v.string(),
                                      v.description('Opening time in `hh:mm:ss`.'),
                                    ),
                                  }),
                                ),
                                v.metadata({
                                  examples: [
                                    {
                                      closingTime: '20:00:00',
                                      dayOfWeek: 1,
                                      openingTime: '08:00:00',
                                    },
                                  ],
                                }),
                              ),
                            ),
                            v.description('Business hours information for each day of the week.'),
                          ),
                          description: v.pipe(
                            v.string(),
                            v.description('Pickup point description.'),
                          ),
                          distance: v.pipe(v.number(), v.description('Distance.')),
                          formatted_address: v.pipe(v.string(), v.description('Formated address.')),
                          id: v.pipe(v.string(), v.description('Pickup point ID.')),
                          instructions: v.pipe(v.string(), v.description('Instructions.')),
                          isActive: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether pickup point is active.'),
                          ),
                          isThirdPartyPickup: v.pipe(
                            v.boolean(),
                            v.description('Indicates whether pickup point is third party.'),
                          ),
                          name: v.pipe(v.string(), v.description('Pickup point name.')),
                          originalId: v.pipe(v.string(), v.description('Original ID.')),
                          parentAccountName: v.pipe(
                            v.string(),
                            v.description('Parent account name.'),
                          ),
                          pickupHolidays: v.pipe(
                            v.array(v.pipe(v.string(), v.description('Holliday date.'))),
                            v.description('Holidays which apply for pickup point.'),
                          ),
                          seller: v.pipe(
                            v.string(),
                            v.description('Seller corresponding to pickup point.'),
                          ),
                          tagsLabel: v.pipe(
                            v.array(v.pipe(v.string(), v.description('Tag'))),
                            v.description('List of tags.'),
                          ),
                        }),
                      ),
                      v.metadata({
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
                      }),
                    ),
                  ),
                  v.metadata({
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
                  }),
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({
        page: v.pipe(v.string(), v.metadata({ examples: ['{{pageNumber}}'] })),
        pageSize: v.pipe(v.string(), v.metadata({ examples: ['{{pageSize}}'] })),
        keyword: v.pipe(v.string(), v.metadata({ examples: [''] })),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                            examples: [
                              { latitude: -22.974477767944336, longitude: -43.18672561645508 },
                            ],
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
                            examples: [
                              { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
                            ],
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
                  }),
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
    validator('param', v.object({ pickupPointId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                            examples: [
                              { latitude: -22.974477767944336, longitude: -43.18672561645508 },
                            ],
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
                            examples: [
                              { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
                            ],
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
                  }),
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
      v.object({ pickupPointId: v.pipe(v.string(), v.metadata({ examples: ['123456789'] })) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ pickupPointId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                v.array(
                  v.pipe(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description('Code that identifies a warehouse.'),
                        v.metadata({ examples: ['warehouse123'] }),
                      ),
                      isActive: v.pipe(
                        v.boolean(),
                        v.description(
                          'Shows if the warehouse is active (`true`) or inactive (`false`).',
                        ),
                        v.metadata({ examples: [true] }),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description('Name of the warehouse.'),
                        v.metadata({ examples: ['Main Warehouse'] }),
                      ),
                      pickupPointIds: v.pipe(
                        v.array(v.any()),
                        v.description(
                          "This field returns a list of the [pickup points' IDs](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) associated with the given warehouse.",
                        ),
                        v.metadata({ examples: [['NameId1']] }),
                      ),
                      priority: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'If the warehouse was configured as a priority. When no priority was set, the value returns`0`.',
                        ),
                        v.metadata({ examples: [0] }),
                      ),
                      warehouseDocks: v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              cost: v.pipe(
                                v.number(),
                                v.description(
                                  'Extra charges added to the shipping rate when **Additional shipping costs** are configured.',
                                ),
                                v.metadata({ examples: [1] }),
                              ),
                              dockId: v.pipe(
                                v.string(),
                                v.description('Code that identifies a dock.'),
                                v.metadata({ examples: ['dock1'] }),
                              ),
                              time: v.pipe(
                                v.string(),
                                v.description(
                                  "This field returns the dock's processing time in days and hours. If none is configured, the request returns `00:00:00`.",
                                ),
                                v.metadata({ examples: ['00:00:00'] }),
                              ),
                            }),
                            v.description(
                              'Information related to the docks available for the given warehouse.',
                            ),
                            v.metadata({
                              examples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
                            }),
                          ),
                        ),
                        v.description(
                          'Information related to the docks available for the warehouses.',
                        ),
                      ),
                    }),
                    v.metadata({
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
                    }),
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
      }),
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
                v.pipe(
                  v.partial(
                    v.object({
                      id: v.string(),
                      isActive: v.pipe(
                        v.boolean(),
                        v.description(
                          'Shows if the warehouse is active (`true`) or inactive (`false`).',
                        ),
                        v.metadata({ examples: [true] }),
                      ),
                      name: v.string(),
                      pickupPointIds: v.pipe(
                        v.array(v.any()),
                        v.description(
                          "This field returns a list of the [pickup points' IDs](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) associated with the given warehouse.",
                        ),
                        v.metadata({ examples: [['NameId1']] }),
                      ),
                      priority: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'If the warehouse was configured as a priority. When no priority was set, the value returns`0`.',
                        ),
                        v.metadata({ examples: [0] }),
                      ),
                      warehouseDocks: v.pipe(
                        v.array(
                          v.pipe(
                            v.object({ cost: v.number(), dockId: v.string(), time: v.string() }),
                            v.metadata({
                              examples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
                            }),
                          ),
                        ),
                        v.description(''),
                      ),
                    }),
                  ),
                  v.metadata({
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
                  }),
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
    validator('param', v.object({ warehouseId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ warehouseId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ warehouseId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ warehouseId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        availableQuantity: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Available quantity.'),
                        ),
                        dispatchedReservationsQuantity: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Dispatched reservations quantity.'),
                        ),
                        isUnlimitedQuantity: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
                          ),
                        ),
                        quantity: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('SKU quantity.'),
                        ),
                        skuId: v.pipe(v.string(), v.description('SKU ID.')),
                        totalReservedQuantity: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Total reserved quantity of the SKU.'),
                        ),
                        warehouseId: v.pipe(v.string(), v.description('Warehouse ID.')),
                      }),
                    ),
                  ),
                  v.metadata({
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
                  }),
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
    validator('param', v.object({ itemId: v.string(), warehouseId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        availableQuantity: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Amount of items available for sale. Difference between total quantity and reserved quantity.',
                          ),
                        ),
                        dateOfSupplyUtc: v.pipe(
                          v.string(),
                          v.description('Date of supply lot in UTC.'),
                        ),
                        deliveryChannel: v.pipe(
                          v.array(v.string()),
                          v.description('List of delivery channels available.'),
                        ),
                        dockId: v.pipe(v.string(), v.description('Dock ID.')),
                        isUnlimited: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
                          ),
                        ),
                        keepSellingAfterExpiration: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
                          ),
                        ),
                        reservedQuantity: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Reserved quantity of the SKU.'),
                        ),
                        salesChannel: v.pipe(
                          v.array(v.string()),
                          v.description('List of sales channels associated.'),
                        ),
                        skuId: v.pipe(v.string(), v.description('SKU ID.')),
                        timeToRefill: v.pipe(
                          v.string(),
                          v.description('Time to refill (deprecated).'),
                        ),
                        totalQuantity: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Total quantity of SKU.'),
                        ),
                        transfer: v.pipe(v.string(), v.description('Transfer.')),
                        warehouseId: v.pipe(v.string(), v.description('Warehouse ID.')),
                      }),
                    ),
                  ),
                  v.metadata({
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
                  }),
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
    validator('param', v.object({ skuId: v.string(), dockId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        availableQuantity: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Amount of items available for sale. Difference between total quantity and reserved quantity.',
                          ),
                        ),
                        dateOfSupplyUtc: v.pipe(
                          v.string(),
                          v.description('Date of supply lot in UTC.'),
                        ),
                        deliveryChannel: v.pipe(
                          v.array(v.string()),
                          v.description('List of delivery channels available.'),
                        ),
                        dockId: v.pipe(v.string(), v.description('Dock ID.')),
                        isUnlimited: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
                          ),
                        ),
                        keepSellingAfterExpiration: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
                          ),
                        ),
                        reservedQuantity: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Reserved quantity of the SKU.'),
                        ),
                        salesChannel: v.pipe(
                          v.array(v.string()),
                          v.description('List of sales channels associated.'),
                        ),
                        skuId: v.pipe(v.string(), v.description('SKU ID.')),
                        timeToRefill: v.pipe(
                          v.string(),
                          v.description('Time to refill (deprecated).'),
                        ),
                        totalQuantity: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Total quantity of SKU.'),
                        ),
                        transfer: v.pipe(v.string(), v.description('Transfer.')),
                        warehouseId: v.pipe(v.string(), v.description('Warehouse ID.')),
                      }),
                    ),
                  ),
                  v.metadata({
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
                  }),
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
      v.object({ skuId: v.string(), dockId: v.string(), warehouseId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
                v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        availableQuantity: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description(
                            'Amount of items available for sale. Difference between total quantity and reserved quantity.',
                          ),
                        ),
                        dateOfSupplyUtc: v.pipe(
                          v.string(),
                          v.description('Date of supply lot in UTC.'),
                        ),
                        deliveryChannel: v.pipe(
                          v.array(v.string()),
                          v.description('List of delivery channels available.'),
                        ),
                        dockId: v.pipe(v.string(), v.description('Dock ID.')),
                        isUnlimited: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
                          ),
                        ),
                        keepSellingAfterExpiration: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
                          ),
                        ),
                        reservedQuantity: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Reserved quantity of the SKU.'),
                        ),
                        salesChannel: v.pipe(
                          v.array(v.string()),
                          v.description('List of sales channels associated.'),
                        ),
                        skuId: v.pipe(v.string(), v.description('SKU ID.')),
                        timeToRefill: v.pipe(
                          v.string(),
                          v.description('Time to refill (deprecated).'),
                        ),
                        totalQuantity: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Total quantity of SKU.'),
                        ),
                        transfer: v.pipe(v.string(), v.description('Transfer.')),
                        warehouseId: v.pipe(v.string(), v.description('Warehouse ID.')),
                      }),
                    ),
                  ),
                  v.metadata({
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
                  }),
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
    validator('param', v.object({ skuId: v.string(), warehouseId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ skuId: v.string(), warehouseId: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json; charset=utf-8'] }),
        ),
      }),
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
      v.object({ skuId: v.string(), warehouseId: v.string(), supplyLotId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
      }),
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
      v.object({ skuId: v.string(), warehouseId: v.string(), supplyLotId: v.string() }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
      }),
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
                                      {
                                        height: 10,
                                        length: 35,
                                        maxSumDimension: 0,
                                        weight: 800,
                                        width: 12,
                                      },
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
                                  v.metadata({
                                    examples: [{ IsCheckedIn: false, StoreId: '180082' }],
                                  }),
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
                    Status: v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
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
                  }),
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
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
      }),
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
                v.pipe(
                  v.partial(
                    v.object({
                      AuthorizedDateUtc: v.pipe(
                        v.string(),
                        v.description('Authorized date in UTC.'),
                      ),
                      CanceledDateUtc: v.pipe(v.string(), v.description('Canceled date in UTC.')),
                      ConfirmedDateUtc: v.pipe(v.string(), v.description('Confirmed date in UTC.')),
                      Errors: v.pipe(
                        v.array(v.string()),
                        v.description('Information on errors, if there are any.'),
                      ),
                      IsSucess: v.boolean(),
                      LastUpdateDateUtc: v.pipe(
                        v.string(),
                        v.description('Date of the last update in UTC.'),
                      ),
                      LockId: v.pipe(v.string(), v.description('Lock ID.')),
                      MaximumConfirmationDateUtc: v.pipe(
                        v.string(),
                        v.description('Maximum confirmation date in UTC.'),
                      ),
                      PickupPointItemOptions: v.pipe(
                        v.string(),
                        v.description('Pickup point item options.'),
                      ),
                      ReservationDateUtc: v.pipe(
                        v.string(),
                        v.description('Reservation date in UTC.'),
                      ),
                      SalesChannel: v.pipe(v.string(), v.description('Sales channel.')),
                      SlaRequest: v.pipe(
                        v.array(
                          v.partial(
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
                                        {
                                          height: 10,
                                          length: 35,
                                          maxSumDimension: 0,
                                          weight: 800,
                                          width: 12,
                                        },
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
                                    v.metadata({
                                      examples: [{ IsCheckedIn: false, StoreId: '180082' }],
                                    }),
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
                          ),
                        ),
                        v.description('Information on SLA request.'),
                      ),
                      Status: v.pipe(
                        v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        v.description(
                          'Reservation status, being:\n\r`0`: `NotCommitted`\n\r`1`: `Authorized`\n\r`2`: `Confirmed`\n\r`3`: `Canceled_AbortedCommitted`\n\r`4`: `Canceled_AuthorizationExpired`\n\r`5`: `Canceled_Manually`',
                        ),
                      ),
                    }),
                  ),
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
                  }),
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
    validator('param', v.object({ reservationId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ reservationId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ reservationId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ reservationId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ warehouseId: v.string(), skuId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ skuId: v.string() })),
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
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
    validator('param', v.object({ skuId: v.string(), warehouseId: v.string() })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
      }),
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
      v.object({
        page: v.pipe(v.string(), v.metadata({ examples: ['page'] })),
        perPage: v.pipe(v.string(), v.metadata({ examples: ['perPage'] })),
      }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.object({
        businessHourSettings: v.pipe(
          v.object({
            carrierBusinessHours: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    closingTime: v.pipe(
                      v.string(),
                      v.description('Closing time.'),
                      v.metadata({ examples: ['23:59:59'] }),
                    ),
                    dayOfWeek: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Day of the week, from `0` (sunday) to `6` (saturday).'),
                      v.metadata({ examples: [1] }),
                    ),
                    openingTime: v.pipe(
                      v.string(),
                      v.description('Opening time.'),
                      v.metadata({ examples: ['00:00:00'] }),
                    ),
                  }),
                  v.description('Object containing business hour configuration.'),
                ),
              ),
              v.description('Array containing objects with business hour configurations.'),
            ),
            isOpenOutsideBusinessHours: v.pipe(
              v.boolean(),
              v.description(
                'Select whether the shipping policy allows deliveries outside business hours.',
              ),
              v.metadata({ examples: [true] }),
            ),
          }),
          v.description('Business hour configuration.'),
          v.metadata({
            examples: [
              {
                carrierBusinessHours: [
                  { closingTime: '18:59:59', dayOfWeek: 0, openingTime: '09:00:00' },
                ],
                isOpenOutsideBusinessHours: true,
              },
            ],
          }),
        ),
        carrierSchedule: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  dayOfWeek: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Day of the week, from `0` (sunday) to `6` (saturday).'),
                    v.metadata({ examples: [0] }),
                  ),
                  timeLimit: v.pipe(
                    v.string(),
                    v.description('Time limit.'),
                    v.metadata({ examples: ['time_limit'] }),
                  ),
                }),
              ),
            ),
            v.description('Schedule sent by the carrier, to configure Shipping policy'),
          ),
        ),
        cubicWeightSettings: v.pipe(
          v.object({
            minimunAcceptableVolumetricWeight: v.pipe(
              v.number(),
              v.description(''),
              v.metadata({ examples: [0] }),
            ),
            volumetricFactor: v.pipe(
              v.number(),
              v.description('Factor that will be used on the cubic weight calculation.'),
              v.metadata({ examples: [0] }),
            ),
          }),
          v.description("Measure that accounts package's volume, and not only weight."),
          v.metadata({ examples: [{ minimunAcceptableVolumetricWeight: 5, volumetricFactor: 3 }] }),
        ),
        deliveryScheduleSettings: v.pipe(
          v.object({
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
              v.metadata({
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
              }),
            ),
            maxRangeDelivery: v.pipe(
              v.number(),
              v.description(
                "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
              ),
              v.metadata({ examples: [0] }),
            ),
            useDeliverySchedule: v.pipe(
              v.boolean(),
              v.description('Select the Scheduled Delivery configuration.'),
              v.metadata({ examples: [true] }),
            ),
          }),
          v.description('Settings for the Scheduled Delivery feature.'),
          v.metadata({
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
          }),
        ),
        id: v.pipe(
          v.string(),
          v.description('ID of the shipping policy.'),
          v.metadata({ examples: ['123'] }),
        ),
        isActive: v.pipe(
          v.boolean(),
          v.description('Indicates whether shipping policy is active or not.'),
          v.metadata({ examples: [false] }),
        ),
        maxDimension: v.pipe(
          v.object({
            largestMeasure: v.pipe(
              v.number(),
              v.description('Largest measure of the package.'),
              v.metadata({ examples: [0] }),
            ),
            maxMeasureSum: v.pipe(
              v.number(),
              v.description('Sum of all maximum measures of the package.'),
              v.metadata({ examples: [0] }),
            ),
          }),
          v.description(
            'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
          ),
          v.metadata({ examples: [{ largestMeasure: 15, maxMeasureSum: 25 }] }),
        ),
        maximumValueAceptable: v.pipe(
          v.number(),
          v.description('Maximum value accepted by the carrier, to realize the shipping.'),
          v.metadata({ examples: [0] }),
        ),
        minimumValueAceptable: v.pipe(
          v.number(),
          v.description('Minimum value accepted by the carrier, to realize the shipping.'),
          v.metadata({ examples: [0] }),
        ),
        modalSettings: v.pipe(
          v.object({
            modals: v.pipe(
              v.array(v.any()),
              v.description('Type of special freight.'),
              v.metadata({ examples: [['Modal1']] }),
            ),
            useOnlyItemsWithDefinedModal: v.pipe(
              v.boolean(),
              v.description(
                "When set as `true`, the modal's configurations will apply only for items with a defined modal.",
              ),
              v.metadata({ examples: [false] }),
            ),
          }),
          v.description(
            'Configurations for the [modal](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125), which is the attachement of a specific product to a carrier specialized in delivering that type of product.',
          ),
          v.metadata({ examples: [{ modals: ['Modal1'], useOnlyItemsWithDefinedModal: false }] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the shipping policy.'),
          v.metadata({ examples: ['Normal'] }),
        ),
        numberOfItemsPerShipment: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Capacity of your store's logistics of shipment, determines number of items permitted per shipment.",
          ),
          v.metadata({ examples: [5] }),
        ),
        pickupPointsSettings: v.pipe(
          v.object({
            pickupPointIds: v.pipe(
              v.array(v.any()),
              v.description(
                'Insert the IDs for pickup points previously configured in your store.',
              ),
              v.metadata({ examples: [['Id1', 'Id2']] }),
            ),
            pickupPointTags: v.pipe(
              v.array(v.any()),
              v.description(
                'Insert the tags for pickup points previously configured in your store.',
              ),
              v.metadata({ examples: [['Tag1', 'Tag2']] }),
            ),
            sellers: v.pipe(
              v.array(v.any()),
              v.description(
                'Sellers that will be associated with the [pickup points](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) of the shipping policy being created.',
              ),
              v.metadata({ examples: [['Seller1']] }),
            ),
          }),
          v.description('Configuration for Pickup Points.'),
          v.metadata({
            examples: [
              { pickupPointIds: ['null'], pickupPointTags: ['null'], sellers: ['cosmetics2'] },
            ],
          }),
        ),
        shippingMethod: v.pipe(
          v.string(),
          v.description(
            'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation',
          ),
          v.metadata({ examples: ['Normal'] }),
        ),
        weekendAndHolidays: v.pipe(
          v.object({
            holiday: v.pipe(
              v.boolean(),
              v.description('Does the shipping policy allow deliveries onholidays?'),
              v.metadata({ examples: [false] }),
            ),
            saturday: v.pipe(
              v.boolean(),
              v.description('Does the shipping policy allow deliveries on saturdays?'),
              v.metadata({ examples: [false] }),
            ),
            sunday: v.pipe(
              v.boolean(),
              v.description('Does the shipping policy allow deliveries on sundays?'),
              v.metadata({ examples: [false] }),
            ),
          }),
          v.description('If the shipping policy includes deliveries on weekends and holidays.'),
          v.metadata({ examples: [{ holiday: false, saturday: false, sunday: false }] }),
        ),
      }),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['id'] })) })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
      v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['shippingpolicyid1'] })) }),
    ),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    validator(
      'json',
      v.object({
        deliveryOnWeekends: v.pipe(
          v.boolean(),
          v.description('If the shipping policy (carrier) delivers on weekends'),
          v.metadata({ examples: [false] }),
        ),
        deliveryScheduleSettings: v.optional(
          v.pipe(
            v.object({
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
              maxRangeDelivery: v.pipe(
                v.number(),
                v.description(
                  "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
                ),
                v.metadata({ examples: [0] }),
              ),
              useDeliverySchedule: v.pipe(
                v.boolean(),
                v.description('Select the Scheduled Delivery configuration.'),
                v.metadata({ examples: [true] }),
              ),
            }),
            v.description('Settings for the Scheduled Delivery feature.'),
          ),
        ),
        isActive: v.pipe(
          v.boolean(),
          v.description('If the shipping policy is active or not.'),
          v.metadata({ examples: [true] }),
        ),
        maxDimension: v.pipe(
          v.object({
            largestMeasure: v.pipe(
              v.number(),
              v.description('Largest measure of the package.'),
              v.metadata({ examples: [0] }),
            ),
            maxMeasureSum: v.pipe(
              v.number(),
              v.description('Sum of all maximum measures of the package.'),
              v.metadata({ examples: [0] }),
            ),
          }),
          v.description(
            'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
          ),
          v.metadata({ examples: [{ largestMeasure: 10, maxMeasureSum: 30 }] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the shipping policy'),
          v.metadata({ examples: ['Correios PAC'] }),
        ),
        shippingMethod: v.pipe(
          v.string(),
          v.description(
            'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation.',
          ),
          v.metadata({ examples: ['Normal'] }),
        ),
      }),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['id'] })) })),
    validator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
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
                v.array(
                  v.array(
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
                                v.object({
                                  endDateUtc: v.string(),
                                  listPrice: v.number(),
                                  startDateUtc: v.string(),
                                }),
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
                        quantity: v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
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
      v.object({
        'content-type': v.optional(v.string(), 'application/json; charset=utf-8'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
