import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { Schema1Schema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/chargestations',
    describeRoute({
      description: 'List all Chargestations',
      operationId: 'getChargeStations',
      responses: { '200': { description: 'An array of chargestation objects' } },
      tags: ['Charge Stations'],
    }),
    validator(
      'query',
      z.object({
        organization: z.string().exactOptional(),
        location: z.string().exactOptional(),
        online: z.stringbool().exactOptional(),
        active: z.stringbool().exactOptional(),
        public: z.stringbool().exactOptional(),
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.stringbool().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_location: z.stringbool().exactOptional(),
        include_evses: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/chargestations',
    describeRoute({
      description: 'Create a new charge station',
      operationId: 'postChargeStations',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  chargestation: z.object({}).exactOptional(),
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns the newly created chargestion object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Charge Stations'],
    }),
    validator('json', Schema1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/chargestations/:id',
    describeRoute({
      description: "Get a single charge station's data",
      operationId: 'getChargeStation',
      responses: { '200': { description: 'Returns a chargestion object' } },
      tags: ['Charge Stations'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        include_location: z.stringbool().exactOptional(),
        include_evses: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/chargestations/:id',
    describeRoute({
      description: 'Use to delete a charge station',
      operationId: 'deleteChargeStation',
      responses: {
        '200': { description: 'Returns the deleted chargestion object' },
        '400': { description: 'Request Error' },
      },
      tags: ['Charge Stations'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/chargestations/:id',
    describeRoute({
      description: "Update a charge station's data",
      operationId: 'patchChargeStation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.object({}).exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns the updated chargestion object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Charge Stations'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', Schema1Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/chargestations/:id/connectors',
    describeRoute({
      description: 'List connectors for a chargestation',
      operationId: 'getChargeStationConnectors',
      responses: {
        '200': { description: 'Returns an array of connector objects' },
        '400': { description: 'A failure response' },
      },
      tags: ['Charge Stations'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        include_evse: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commands',
    describeRoute({
      description: 'Get Commands data',
      operationId: 'getCommands',
      responses: { '200': { description: 'Success' } },
      tags: ['Commands'],
    }),
    validator(
      'query',
      z.object({
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.stringbool().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_chargestation: z.stringbool().exactOptional(),
        include_driver: z.stringbool().exactOptional(),
        include_transaction: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/cancelreservation',
    describeRoute({
      description:
        'Use to request a delete an existing reservation. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'cancelreservation',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.object({}).exactOptional(),
                }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator('json', z.object({ reservation: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/chargingschedule',
    describeRoute({
      description: 'Set one of charging power or current of a specific chargestation connector',
      operationId: 'setchargingschedule',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  command: z.object({}).exactOptional(),
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Smart Charging'],
    }),
    validator(
      'json',
      z.object({
        connector: z.string().exactOptional(),
        schedule: z
          .array(
            z.object({
              endDate: z.string().exactOptional(),
              limit: z.number().exactOptional(),
              startDate: z.string().exactOptional(),
              unit: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/commands/chargingschedule',
    describeRoute({
      description: 'Delete a smart charging schedule',
      operationId: 'deletechargingschedule',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  command: z.object({}).exactOptional(),
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'Schedule not found' },
      },
      tags: ['Smart Charging'],
    }),
    validator('json', z.object({ id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/remotestart',
    describeRoute({
      description:
        'Use to request a remote start command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'remotestart',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  command: z.object({}).exactOptional(),
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator(
      'json',
      z.object({
        chargestation: z.string().exactOptional(),
        connector: z.string().exactOptional(),
        driver: z.string().exactOptional(),
        token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/remotestop',
    describeRoute({
      description:
        'Use to request a remote stop command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'remotestop',
      responses: {
        '201': { description: 'A successful response' },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator(
      'json',
      z.object({
        chargestation: z.string().exactOptional(),
        driver: z.string().exactOptional(),
        transaction: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/reserve',
    describeRoute({
      description:
        'Use to request a reserve command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'reserve',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  command: z.object({}).exactOptional(),
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator(
      'json',
      z.object({
        chargestation: z.string().exactOptional(),
        connector: z.string().exactOptional(),
        driver: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        token: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/reset',
    describeRoute({
      description:
        'Use to request a reset command. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'reset',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.object({}).exactOptional(),
                }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator(
      'json',
      z.object({ chargestation: z.string().exactOptional(), type: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/commands/unlockconnector',
    describeRoute({
      description:
        'Use to request an unlock command for a connector. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'unlockconnector',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  command: z.object({}).exactOptional(),
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator(
      'json',
      z.object({
        chargestation: z.string().exactOptional(),
        connector: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/commands/:id/variables',
    describeRoute({
      description: "Get a charge station's config variables",
      operationId: 'getVariables',
      responses: { '200': { description: 'Returns Cs configurations array' } },
      tags: ['Commands'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/commands/:id/variables',
    describeRoute({
      description: 'Update config variables for a chargestation',
      operationId: 'patchChargeStationVariable',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.object({}).exactOptional(),
                }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        value: z.string().exactOptional(),
        variable: z
          .enum([
            'MeterValueSampleInterval',
            'HeartbeatInterval',
            'ConnectionTimeOut',
            'WebSocketPingInterval',
            'TransactionMessageRetryInterval',
            'TransactionMessageAttempts',
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations',
    describeRoute({
      description: 'Get Configurations data',
      operationId: 'getConfigurations',
      responses: { '200': { description: 'Success' } },
      tags: ['Configurations'],
    }),
    validator(
      'query',
      z.object({
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.stringbool().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/configurations',
    describeRoute({
      description: 'Create connector with parameters',
      operationId: 'postConfigurations',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.object({}).exactOptional(),
                }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Configurations'],
    }),
    validator(
      'json',
      z.object({ key: z.string().exactOptional(), value: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/configurations/:id',
    describeRoute({
      description: 'Get one Configuration data',
      operationId: 'getConfiguration',
      responses: { '200': { description: 'Success' } },
      tags: ['Configurations'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors',
    describeRoute({
      description: 'List connectors',
      operationId: 'getConnectors',
      responses: { '200': { description: 'Returns an array of connector objects' } },
      tags: ['Connectors'],
    }),
    validator(
      'query',
      z.object({
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.stringbool().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_evse: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
        include_rate: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/connectors',
    describeRoute({
      description: 'Create a new connector',
      operationId: 'postConnectors',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.object({}).exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns the new connector object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Connectors'],
    }),
    validator(
      'json',
      z.object({
        chargestation: z.string().exactOptional(),
        format: z.string().exactOptional(),
        power: z.int().exactOptional(),
        power_type: z.string().exactOptional(),
        rate: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/connectors/:id',
    describeRoute({
      description: 'Get a connector',
      operationId: 'getConnector',
      responses: { '200': { description: 'Returns a connector object' } },
      tags: ['Connectors'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        include_evse: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
        include_rate: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/connectors/:id',
    describeRoute({
      description: 'Delete a connector',
      operationId: 'deleteConnector',
      responses: { '200': { description: 'Returns the deleted connector object' } },
      tags: ['Connectors'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/connectors/:id',
    describeRoute({
      description: "Update a connector's data",
      operationId: 'patchConnector',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.object({}).exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns the updated connector object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Connectors'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        chargestation: z.string().exactOptional(),
        format: z.string().exactOptional(),
        power: z.int().exactOptional(),
        power_type: z.string().exactOptional(),
        rate: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/drivers',
    describeRoute({
      description: 'List all drivers',
      operationId: 'getDrivers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.array(z.any()).exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns a list of driver objects',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Drivers'],
    }),
    validator(
      'query',
      z.object({
        active: z.stringbool().exactOptional(),
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.stringbool().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_tokens: z.stringbool().exactOptional(),
        include_group: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/drivers',
    describeRoute({
      description: 'Create a new driver',
      operationId: 'postDrivers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.object({}).exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns the newly created driver object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Drivers'],
    }),
    validator(
      'json',
      z.object({
        active: z.boolean().default(true).exactOptional(),
        address: z
          .object({
            city: z.string().exactOptional(),
            country: z.string().exactOptional(),
            postalCode: z.string().exactOptional(),
            streetAndNumber: z.string().exactOptional(),
          })
          .exactOptional(),
        email: z.string().exactOptional(),
        firstname: z.string(),
        lastname: z.string(),
        phone: z
          .object({
            home: z.string().exactOptional(),
            mobile: z.string().exactOptional(),
            work: z.string().exactOptional(),
          })
          .exactOptional(),
        source: z.enum(['physical', 'slack', 'telegram', 'sms']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/drivers/:id',
    describeRoute({
      description: "Get a driver's data",
      operationId: 'getDriver',
      responses: { '200': { description: 'Returns a driver object' } },
      tags: ['Drivers'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        include_tokens: z.stringbool().exactOptional(),
        include_group: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/drivers/:id',
    describeRoute({
      description: 'Delete a driver',
      operationId: 'deleteDriver',
      responses: { '200': { description: 'Returns the deleted driver object' } },
      tags: ['Drivers'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/drivers/:id',
    describeRoute({
      description: "Update a driver's data",
      operationId: 'patchDriver',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.array(z.any()).exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns the updated driver object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Drivers'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        active: z.boolean().exactOptional(),
        address: z
          .object({
            city: z.string().exactOptional(),
            country: z.string().exactOptional(),
            postalCode: z.string().exactOptional(),
            streetAndNumber: z.string().exactOptional(),
          })
          .exactOptional(),
        email: z.string().exactOptional(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        phone: z
          .object({
            home: z.string().exactOptional(),
            mobile: z.string().exactOptional(),
            work: z.string().exactOptional(),
          })
          .exactOptional(),
        source: z.string().exactOptional(),
        tokens: z.array(z.any()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/location/:id',
    describeRoute({
      description: "Get a location's data",
      operationId: 'getLocation',
      responses: { '200': { description: 'Returns a location object' } },
      tags: ['Locations'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        include_chargestations: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/location/:id',
    describeRoute({
      description: 'Delete a location',
      operationId: 'deleteLocation',
      responses: { '200': { description: 'Returns the deleted location object' } },
      tags: ['Locations'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/location/:id',
    describeRoute({
      description: "Update a location's data",
      operationId: 'patchLocation',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.array(z.any()).exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns the updated location object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Locations'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        active: z.boolean().default(true).exactOptional(),
        address: z
          .object({
            city: z.string().exactOptional(),
            country: z.string().exactOptional(),
            postalCode: z.string().exactOptional(),
            state: z.string().exactOptional(),
            streetAndNumber: z.string().exactOptional(),
          })
          .exactOptional(),
        chargestations: z.array(z.any()).exactOptional(),
        coordinates: z
          .object({ latitude: z.number().exactOptional(), longitude: z.number().exactOptional() })
          .exactOptional(),
        openingHours: z
          .object({
            '0': z
              .array(
                z.object({
                  endTime: z.string().exactOptional(),
                  startTime: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            '1': z
              .array(
                z.object({
                  endTime: z.string().exactOptional(),
                  startTime: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            '2': z
              .array(
                z.object({
                  endTime: z.string().exactOptional(),
                  startTime: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            '3': z
              .array(
                z.object({
                  endTime: z.string().exactOptional(),
                  startTime: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            '4': z
              .array(
                z.object({
                  endTime: z.string().exactOptional(),
                  startTime: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            '5': z
              .array(
                z.object({
                  endTime: z.string().exactOptional(),
                  startTime: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            '6': z
              .array(
                z.object({
                  endTime: z.string().exactOptional(),
                  startTime: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        operatorName: z.string().exactOptional(),
        timezone: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/locations',
    describeRoute({
      description: 'Get Locations data',
      operationId: 'getLocations',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'A failure response' },
      },
      tags: ['Locations'],
    }),
    validator(
      'query',
      z.object({
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.stringbool().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/locations',
    describeRoute({
      description: 'Create a new location',
      operationId: 'postLocations',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.object({}).exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns the newly created location object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Locations'],
    }),
    validator(
      'json',
      z.object({
        active: z.boolean().default(true).exactOptional(),
        address: z.object({
          city: z.string().exactOptional(),
          country: z.string().exactOptional(),
          postalCode: z.string().exactOptional(),
          streetAndNumber: z.string().exactOptional(),
        }),
        chargestations: z.array(z.any()).exactOptional(),
        coordinates: z.object({
          latitude: z.number().exactOptional(),
          longitude: z.number().exactOptional(),
        }),
        operatorName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations',
    describeRoute({
      description: 'Get an array of all Organizations',
      operationId: 'getOrganizations',
      responses: { '200': { description: 'Returns an array of Organization Objects' } },
      tags: ['Organizations'],
    }),
    validator(
      'query',
      z.object({
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.stringbool().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_locations: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/organizations/:id',
    describeRoute({
      description: "Get one organization's data by id",
      operationId: 'getOrganization',
      responses: { '200': { description: 'Returns an Organization Object' } },
      tags: ['Organizations'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ include_locations: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/organizations/:id',
    describeRoute({
      description: "Update an organization's data",
      operationId: 'patchOrganization',
      responses: {
        '201': { description: 'Returns the modified Organization Object' },
        '400': { description: 'A failure response' },
      },
      tags: ['Organizations'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        active: z.boolean().exactOptional(),
        address: z
          .object({
            city: z.string().exactOptional(),
            country: z.string().exactOptional(),
            postalCode: z.string().exactOptional(),
            streetAndNumber: z.string().exactOptional(),
          })
          .exactOptional(),
        channels: z
          .object({ slack: z.object({}).exactOptional(), telegram: z.object({}).exactOptional() })
          .exactOptional(),
        configurations: z
          .object({
            basicAuthEnabled: z.boolean().exactOptional(),
            basicAuthPassword: z.boolean().exactOptional(),
          })
          .exactOptional(),
        links: z
          .object({
            about: z.string().exactOptional(),
            contact: z.string().exactOptional(),
            privacy: z.string().exactOptional(),
            support: z.string().exactOptional(),
          })
          .exactOptional(),
        locations: z.array(z.any()).exactOptional(),
        logo: z.string().exactOptional(),
        name: z.string().exactOptional(),
        otp: z.string().exactOptional(),
        stripe_connected_account_id: z.string().exactOptional(),
        stripe_country: z.string().exactOptional(),
        stripe_currency: z.string().exactOptional(),
        stripe_reserve_amount: z.int().exactOptional(),
        support: z
          .object({
            business_hours: z.string().exactOptional(),
            chat: z
              .object({ type: z.string().exactOptional(), value: z.string().exactOptional() })
              .exactOptional(),
            contact_number: z.string().exactOptional(),
            email: z.string().exactOptional(),
          })
          .exactOptional(),
        supportChat: z
          .object({ id: z.string().exactOptional(), name: z.string().exactOptional() })
          .exactOptional(),
        theme: z
          .object({
            colors: z
              .object({
                primary: z.string().exactOptional(),
                secondary: z.string().exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/realtime',
    describeRoute({
      description: 'Use to request a Websockets handshake',
      operationId: 'getRealtime',
      responses: { '101': { description: 'Upgrade connection' } },
      tags: ['Realtime'],
    }),
    validator('header', z.object({ 'sec-websocket-protocol': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reservations',
    describeRoute({
      description: 'Get Reservations data',
      operationId: 'getReservations',
      responses: { '200': { description: 'Success' } },
      tags: ['Reservations'],
    }),
    validator(
      'query',
      z.object({
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.stringbool().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_chargestation: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/reservations/:id',
    describeRoute({
      description: 'Get one reservation data',
      operationId: 'getReservation',
      responses: { '200': { description: 'Success' } },
      tags: ['Reservations'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        include_chargestation: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/reservations/:id',
    describeRoute({
      description:
        'Use to request a update an existing reservation. The request will wait for the charge station to process the command. It will timeout after 60 seconds.',
      operationId: 'updatereservation',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.object({}).exactOptional(),
                }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Reservations'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        connector: z.int().min(1).exactOptional(),
        driver: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        evse: z.int().min(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens',
    describeRoute({
      description: 'List tokens',
      operationId: 'getTokens',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.array(z.any()).exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns an array of token objects',
        },
        '401': { description: 'A failure response' },
      },
      tags: ['Tokens'],
    }),
    validator(
      'query',
      z.object({
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.stringbool().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_driver: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tokens',
    describeRoute({
      description: 'Create a new token',
      operationId: 'postTokens',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.array(z.any()).exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns a newly created token object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Tokens'],
    }),
    validator(
      'json',
      z.object({
        active: z.boolean().default(true),
        channel: z.enum(['physical', 'slack', 'telegram', 'sms']),
        driver: z.string(),
        physicalId: z.string(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tokens/:id',
    describeRoute({
      description: "Get a single token's data",
      operationId: 'getToken',
      responses: { '200': { description: 'Returns a token object' } },
      tags: ['Tokens'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        include_driver: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tokens/:id',
    describeRoute({
      description: 'Use to delete a token',
      operationId: 'deleteToken',
      responses: { '200': { description: 'Returns the deleted token object' } },
      tags: ['Tokens'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1/tokens/:id',
    describeRoute({
      description: 'Update a token',
      operationId: 'patchToken',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.array(z.any()).exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns the updated token',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Tokens'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'json',
      z.object({
        active: z.boolean().default(true).exactOptional(),
        channel: z.enum(['physical', 'slack', 'telegram', 'sms']).exactOptional(),
        driver: z.string().exactOptional(),
        physicalId: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transactions',
    describeRoute({
      description: 'Get a list of transactions',
      operationId: 'getTransactions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  hasNext: z.boolean().exactOptional(),
                  hasPrevious: z.boolean().exactOptional(),
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.array(z.any()).exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns an array of transaction objects',
        },
        '400': { description: 'Not Found' },
      },
      tags: ['Transactions'],
    }),
    validator(
      'query',
      z.object({
        status: z.enum(['Started', 'Ended']).exactOptional(),
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.stringbool().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_chargestation: z.stringbool().exactOptional(),
        include_evse: z.stringbool().exactOptional(),
        include_connector: z.stringbool().exactOptional(),
        include_driver: z.stringbool().exactOptional(),
        include_token: z.stringbool().exactOptional(),
        include_reservation: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
        include_rate: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transactions/:id',
    describeRoute({
      description: 'Get a specific transaction',
      operationId: 'getTransaction',
      responses: {
        '200': { description: 'Returns a transaction object' },
        '401': { description: 'Not Found' },
      },
      tags: ['Transactions'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        include_chargestation: z.stringbool().exactOptional(),
        include_evse: z.stringbool().exactOptional(),
        include_connector: z.stringbool().exactOptional(),
        include_driver: z.stringbool().exactOptional(),
        include_token: z.stringbool().exactOptional(),
        include_reservation: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
        include_rate: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/transactions/:id/cost',
    describeRoute({
      description: "Get a specific transaction's cost",
      operationId: 'getTransactionCost',
      responses: {
        '200': { description: "Returns a transaction's cost object" },
        '401': { description: 'Not Found' },
      },
      tags: ['Transactions'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vehicles',
    describeRoute({
      description: 'List all vehicles',
      operationId: 'getVehicles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.array(z.any()).exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns a list of vehicle objects',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Vehicles'],
    }),
    validator(
      'query',
      z.object({
        active: z.stringbool().exactOptional(),
        paginate_limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(20)
          .exactOptional(),
        paginate_page: z.string().exactOptional(),
        paginate_enabled: z.stringbool().default(true).exactOptional(),
        sort_by: z.string().default('createdAt').exactOptional(),
        sort_order: z.enum(['desc', 'asc']).default('desc').exactOptional(),
        'createdAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'createdAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$gte]': z.iso.datetime({ offset: true }).exactOptional(),
        'updatedAt[$lte]': z.iso.datetime({ offset: true }).exactOptional(),
        include_driver: z.stringbool().exactOptional(),
        include_token: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vehicles/:id',
    describeRoute({
      description: "Get a vehicle's data",
      operationId: 'getVehicle',
      responses: { '200': { description: 'Returns a vehicle object' } },
      tags: ['Vehicles'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        include_driver: z.stringbool().exactOptional(),
        include_token: z.stringbool().exactOptional(),
        include_organization: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vehicles/:id/battery',
    describeRoute({
      description: "Get a vehicle's battery",
      operationId: 'getVehicleBattery',
      responses: { '200': { description: 'Returns a vehicle object' } },
      tags: ['Vehicles'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vehicles/:id/charge',
    describeRoute({
      description: "Get a vehicle's charge",
      operationId: 'getVehicleCharge',
      responses: { '200': { description: 'Returns a vehicle object' } },
      tags: ['Vehicles'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/vehicles/:id/charge',
    describeRoute({
      description: 'Change charge',
      operationId: 'postCharge',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  message: z.string().exactOptional(),
                  ok: z.boolean().exactOptional(),
                  result: z.object({}).exactOptional(),
                }),
              ),
            },
          },
          description: 'Returns the status of the command',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Vehicles'],
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', z.object({ action: z.enum(['START', 'STOP']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vehicles/:id/location',
    describeRoute({
      description: "Get a vehicle's location",
      operationId: 'getVehicleLocation',
      responses: { '200': { description: 'Returns a vehicle object' } },
      tags: ['Vehicles'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/vehicles/:id/odometer',
    describeRoute({
      description: "Get a vehicle's odometer",
      operationId: 'getVehicleOdometer',
      responses: { '200': { description: 'Returns a vehicle object' } },
      tags: ['Vehicles'],
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
