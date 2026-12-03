import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const chargersHandler = new Hono()
  .get(
    '/chargers',
    describeRoute({
      operationId: 'getChargers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1chargers1ChargerIdGetResponses200ContentApplication1jsonSchema).array(),
              ),
            },
          },
          description: 'Successful',
        },
      },
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['charger:charge_state'] },
        { UserAccessToken: ['charger:information'] },
      ],
      summary: 'List Chargers',
      tags: ['Chargers'],
    }),
    validator(
      'query',
      type({
        'field[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'chargeState' | 'location'").array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/chargers/:chargerId',
    describeRoute({
      operationId: 'getCharger',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'chargeState?': type({
                    'chargeRate?': type('number >= 0').describe(
                      'The current charge rate in kW.\n\nThis property is only available when the charger is actively charging a vehicle, and is `null` any other time.',
                    ),
                    'isCharging?': type('boolean').describe('Current charging status'),
                    'isPluggedIn?': type('boolean').describe(
                      'Indicates whether the charger has a vehicle plugged into it (regardless of whether that vehicle is actually charging)',
                    ),
                  }),
                  'id?': type('string').describe('Charger ID'),
                  'information?': type({
                    'brand?': type('string').describe('Charger brand'),
                    'id?': type('string').describe('Charger ID'),
                    'model?': type('string').describe('Charger model'),
                    'year?': type('number.integer').describe('Charger production year'),
                  }).describe('Descriptive information about the Charger'),
                  'isReachable?': type('boolean').describe('Is the charger currently reachable?'),
                  'lastSeen?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ).describe('The last time the charger was successfully communicated with'),
                }),
              ),
            },
          },
          description: 'Successful',
        },
      },
      security: [
        { UserAccessToken: ['all'] },
        { UserAccessToken: ['charger:charge_state'] },
        { UserAccessToken: ['charger:information'] },
      ],
      summary: 'Get Charger',
      tags: ['Chargers'],
    }),
    validator(
      'param',
      type({
        chargerId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/chargers/:chargerId/charging',
    describeRoute({
      description: 'Instruct the charger to start or stop charging',
      operationId: 'controlChargerCharging',
      responses: { '204': { content: {}, description: 'No Content' } },
      security: [{ UserAccessToken: ['all'] }, { UserAccessToken: ['control:charger:charging'] }],
      summary: 'Control Charging',
      tags: ['Chargers'],
    }),
    validator(
      'param',
      type({
        chargerId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    validator(
      'json',
      type({ action: type("'START' | 'STOP'").describe('Charging action to perform') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
