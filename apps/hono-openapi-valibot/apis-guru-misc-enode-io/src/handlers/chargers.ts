import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.array(Paths1chargers1ChargerIdGetResponses200ContentApplication1jsonSchema),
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
      v.partial(
        v.object({
          'field[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['chargeState', 'location'])),
          ),
        }),
      ),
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
                v.partial(
                  v.object({
                    chargeState: v.partial(
                      v.object({
                        chargeRate: v.pipe(
                          v.pipe(v.number(), v.minValue(0)),
                          v.description(
                            'The current charge rate in kW.\n\nThis property is only available when the charger is actively charging a vehicle, and is `null` any other time.',
                          ),
                          v.metadata({ examples: [40.1] }),
                        ),
                        isCharging: v.pipe(
                          v.boolean(),
                          v.description('Current charging status'),
                          v.metadata({ examples: [false] }),
                        ),
                        isPluggedIn: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether the charger has a vehicle plugged into it (regardless of whether that vehicle is actually charging)',
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                      }),
                    ),
                    id: v.pipe(v.string(), v.description('Charger ID')),
                    information: v.pipe(
                      v.partial(
                        v.object({
                          brand: v.pipe(
                            v.string(),
                            v.description('Charger brand'),
                            v.metadata({ examples: ['Easee'] }),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description('Charger ID'),
                            v.metadata({ examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'] }),
                          ),
                          model: v.pipe(
                            v.string(),
                            v.description('Charger model'),
                            v.metadata({ examples: ['Home'] }),
                          ),
                          year: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Charger production year'),
                            v.metadata({ examples: [2020] }),
                          ),
                        }),
                      ),
                      v.description('Descriptive information about the Charger'),
                    ),
                    isReachable: v.pipe(
                      v.boolean(),
                      v.description('Is the charger currently reachable?'),
                    ),
                    lastSeen: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      ),
                      v.description('The last time the charger was successfully communicated with'),
                    ),
                  }),
                ),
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
    validator('param', v.object({ chargerId: v.pipe(v.string(), v.minCodePoints(1)) })),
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
    validator('param', v.object({ chargerId: v.pipe(v.string(), v.minCodePoints(1)) })),
    validator(
      'json',
      v.object({
        action: v.pipe(
          v.picklist(['START', 'STOP']),
          v.description('Charging action to perform'),
          v.metadata({ examples: ['START'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
