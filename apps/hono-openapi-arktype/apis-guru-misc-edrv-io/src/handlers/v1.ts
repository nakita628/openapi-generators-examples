import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'organization?': 'string',
        'location?': 'string',
        'online?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': 'string',
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': "'desc' | 'asc'",
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_location?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_evses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
                type({ 'chargestation?': type({}), 'message?': 'string', 'ok?': 'boolean' }),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'include_location?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_evses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    validator('param', type({ id: 'string' })),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) }),
              ),
            },
          },
          description: 'Returns the updated chargestion object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Charge Stations'],
    }),
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'include_evse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': 'string',
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': "'desc' | 'asc'",
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_chargestation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_driver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_transaction?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator('json', type({ 'reservation?': 'string' })),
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
                type({ 'command?': type({}), 'message?': 'string', 'ok?': 'boolean' }),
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
      type({
        'connector?': 'string',
        'schedule?': type(
          type({
            'endDate?': 'string',
            'limit?': 'number',
            'startDate?': 'string',
            'unit?': 'string',
          }),
        ).array(),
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
                type({ 'command?': type({}), 'message?': 'string', 'ok?': 'boolean' }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'Schedule not found' },
      },
      tags: ['Smart Charging'],
    }),
    validator('json', type({ 'id?': 'string' })),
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
                type({ 'command?': type({}), 'message?': 'string', 'ok?': 'boolean' }),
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
      type({
        'chargestation?': 'string',
        'connector?': 'string',
        'driver?': 'string',
        'token?': 'string',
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
      type({ 'chargestation?': 'string', 'driver?': 'string', 'transaction?': 'string' }),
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
                type({ 'command?': type({}), 'message?': 'string', 'ok?': 'boolean' }),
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
      type({
        'chargestation?': 'string',
        'connector?': 'string',
        'driver?': 'string',
        'endDate?': 'string',
        'token?': 'string',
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator('json', type({ 'chargestation?': 'string', 'type?': 'string' })),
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
                type({ 'command?': type({}), 'message?': 'string', 'ok?': 'boolean' }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator('json', type({ 'chargestation?': 'string', 'connector?': 'string' })),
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
    validator('param', type({ id: 'string' })),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Commands'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'value?': 'string',
        'variable?':
          "'MeterValueSampleInterval' | 'HeartbeatInterval' | 'ConnectionTimeOut' | 'WebSocketPingInterval' | 'TransactionMessageRetryInterval' | 'TransactionMessageAttempts'",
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
      type({
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': 'string',
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': "'desc' | 'asc'",
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Configurations'],
    }),
    validator('json', type({ 'key?': 'string', 'value?': 'string' })),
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
    validator('param', type({ id: 'string' })),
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
      type({
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': 'string',
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': "'desc' | 'asc'",
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_evse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_rate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) }),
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
      type({
        'chargestation?': 'string',
        'format?': 'string',
        'power?': 'number.integer',
        'power_type?': 'string',
        'rate?': 'string',
        'type?': 'string',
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'include_evse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_rate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ id: 'string' })),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) }),
              ),
            },
          },
          description: 'Returns the updated connector object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Connectors'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'chargestation?': 'string',
        'format?': 'string',
        'power?': 'number.integer',
        'power_type?': 'string',
        'rate?': 'string',
        'type?': 'string',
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': 'unknown[]' }),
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
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': 'string',
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': "'desc' | 'asc'",
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_tokens?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_group?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) }),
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
      type({
        'active?': 'boolean',
        'address?': type({
          'city?': 'string',
          'country?': 'string',
          'postalCode?': 'string',
          'streetAndNumber?': 'string',
        }),
        'email?': 'string',
        firstname: 'string',
        lastname: 'string',
        'phone?': type({ 'home?': 'string', 'mobile?': 'string', 'work?': 'string' }),
        source: "'physical' | 'slack' | 'telegram' | 'sms'",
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'include_tokens?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_group?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    validator('param', type({ id: 'string' })),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': 'unknown[]' }),
              ),
            },
          },
          description: 'Returns the updated driver object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Drivers'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'active?': 'boolean',
        'address?': type({
          'city?': 'string',
          'country?': 'string',
          'postalCode?': 'string',
          'streetAndNumber?': 'string',
        }),
        'email?': 'string',
        'firstname?': 'string',
        'lastname?': 'string',
        'phone?': type({ 'home?': 'string', 'mobile?': 'string', 'work?': 'string' }),
        'source?': 'string',
        'tokens?': 'unknown[]',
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'include_chargestations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    validator('param', type({ id: 'string' })),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': 'unknown[]' }),
              ),
            },
          },
          description: 'Returns the updated location object',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Locations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'active?': 'boolean',
        'address?': type({
          'city?': 'string',
          'country?': 'string',
          'postalCode?': 'string',
          'state?': 'string',
          'streetAndNumber?': 'string',
        }),
        'chargestations?': 'unknown[]',
        'coordinates?': type({ 'latitude?': 'number', 'longitude?': 'number' }),
        'openingHours?': type({
          '0?': type(type({ 'endTime?': 'string', 'startTime?': 'string' })).array(),
          '1?': type(type({ 'endTime?': 'string', 'startTime?': 'string' })).array(),
          '2?': type(type({ 'endTime?': 'string', 'startTime?': 'string' })).array(),
          '3?': type(type({ 'endTime?': 'string', 'startTime?': 'string' })).array(),
          '4?': type(type({ 'endTime?': 'string', 'startTime?': 'string' })).array(),
          '5?': type(type({ 'endTime?': 'string', 'startTime?': 'string' })).array(),
          '6?': type(type({ 'endTime?': 'string', 'startTime?': 'string' })).array(),
        }),
        'operatorName?': 'string',
        'timezone?': 'string',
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
      type({
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': 'string',
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': "'desc' | 'asc'",
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) }),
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
      type({
        'active?': 'boolean',
        address: type({
          'city?': 'string',
          'country?': 'string',
          'postalCode?': 'string',
          'streetAndNumber?': 'string',
        }),
        'chargestations?': 'unknown[]',
        coordinates: type({ 'latitude?': 'number', 'longitude?': 'number' }),
        operatorName: 'string',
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
      type({
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': 'string',
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': "'desc' | 'asc'",
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_locations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'include_locations?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'active?': 'boolean',
        'address?': type({
          'city?': 'string',
          'country?': 'string',
          'postalCode?': 'string',
          'streetAndNumber?': 'string',
        }),
        'channels?': type({ 'slack?': type({}), 'telegram?': type({}) }),
        'configurations?': type({
          'basicAuthEnabled?': 'boolean',
          'basicAuthPassword?': 'boolean',
        }),
        'links?': type({
          'about?': 'string',
          'contact?': 'string',
          'privacy?': 'string',
          'support?': 'string',
        }),
        'locations?': 'unknown[]',
        'logo?': 'string',
        'name?': 'string',
        'otp?': 'string',
        'stripe_connected_account_id?': 'string',
        'stripe_country?': 'string',
        'stripe_currency?': 'string',
        'stripe_reserve_amount?': 'number.integer',
        'support?': type({
          'business_hours?': 'string',
          'chat?': type({ 'type?': 'string', 'value?': 'string' }),
          'contact_number?': 'string',
          'email?': 'string',
        }),
        'supportChat?': type({ 'id?': 'string', 'name?': 'string' }),
        'theme?': type({ 'colors?': type({ 'primary?': 'string', 'secondary?': 'string' }) }),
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
    validator('header', type({ 'sec-websocket-protocol': 'string' })),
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
      type({
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': 'string',
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': "'desc' | 'asc'",
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_chargestation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'include_chargestation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) }),
              ),
            },
          },
          description: 'A successful response',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Reservations'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'connector?': 'number.integer >= 1',
        'driver?': 'string',
        'endDate?': 'string',
        'evse?': 'number.integer >= 1',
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': 'unknown[]' }),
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
      type({
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': 'string',
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': "'desc' | 'asc'",
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_driver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': 'unknown[]' }),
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
      type({
        active: 'boolean',
        channel: "'physical' | 'slack' | 'telegram' | 'sms'",
        driver: 'string',
        physicalId: 'string',
        'type?': 'string',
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'include_driver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    validator('param', type({ id: 'string' })),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': 'unknown[]' }),
              ),
            },
          },
          description: 'Returns the updated token',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Tokens'],
    }),
    validator('param', type({ id: 'string' })),
    validator(
      'json',
      type({
        'active?': 'boolean',
        'channel?': "'physical' | 'slack' | 'telegram' | 'sms'",
        'driver?': 'string',
        'physicalId?': 'string',
        'type?': 'string',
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
                type({
                  'hasNext?': 'boolean',
                  'hasPrevious?': 'boolean',
                  'message?': 'string',
                  'ok?': 'boolean',
                  'result?': 'unknown[]',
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
      type({
        'status?': "'Started' | 'Ended'",
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': 'string',
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': "'desc' | 'asc'",
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_chargestation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_evse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_connector?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_driver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_token?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_reservation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_rate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'include_chargestation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_evse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_connector?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_driver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_token?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_reservation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_rate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
    validator('param', type({ id: 'string' })),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': 'unknown[]' }),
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
      type({
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'paginate_limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'paginate_page?': 'string',
        'paginate_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': 'string',
        'sort_order?': "'desc' | 'asc'",
        'createdAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$gte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updatedAt[$lte]?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'include_driver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_token?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'include_driver?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_token?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_organization?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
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
                type({ 'message?': 'string', 'ok?': 'boolean', 'result?': type({}) }),
              ),
            },
          },
          description: 'Returns the status of the command',
        },
        '400': { description: 'A failure response' },
      },
      tags: ['Vehicles'],
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ action: "'START' | 'STOP'" })),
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
    validator('param', type({ id: 'string' })),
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
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
