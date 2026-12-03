import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.array(Paths1chargers1ChargerIdGetResponses200ContentApplication1jsonSchema),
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
      z.object({
        'field[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['chargeState', 'location'])),
          )
          .exactOptional(),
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
                z.object({
                  chargeState: z
                    .object({
                      chargeRate: z
                        .number()
                        .min(0)
                        .meta({
                          description:
                            'The current charge rate in kW.\n\nThis property is only available when the charger is actively charging a vehicle, and is `null` any other time.',
                          examples: [40.1],
                        })
                        .exactOptional(),
                      isCharging: z
                        .boolean()
                        .meta({ description: 'Current charging status', examples: [false] })
                        .exactOptional(),
                      isPluggedIn: z
                        .boolean()
                        .meta({
                          description:
                            'Indicates whether the charger has a vehicle plugged into it (regardless of whether that vehicle is actually charging)',
                          examples: [true],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  id: z.string().meta({ description: 'Charger ID' }).exactOptional(),
                  information: z
                    .object({
                      brand: z
                        .string()
                        .meta({ description: 'Charger brand', examples: ['Easee'] })
                        .exactOptional(),
                      id: z
                        .string()
                        .meta({
                          description: 'Charger ID',
                          examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
                        })
                        .exactOptional(),
                      model: z
                        .string()
                        .meta({ description: 'Charger model', examples: ['Home'] })
                        .exactOptional(),
                      year: z
                        .int()
                        .meta({ description: 'Charger production year', examples: [2020] })
                        .exactOptional(),
                    })
                    .meta({ description: 'Descriptive information about the Charger' })
                    .exactOptional(),
                  isReachable: z
                    .boolean()
                    .meta({ description: 'Is the charger currently reachable?' })
                    .exactOptional(),
                  lastSeen: z.iso
                    .date()
                    .meta({
                      description: 'The last time the charger was successfully communicated with',
                    })
                    .exactOptional(),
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
    validator('param', z.object({ chargerId: z.string().min(1) })),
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
    validator('param', z.object({ chargerId: z.string().min(1) })),
    validator(
      'json',
      z.object({
        action: z
          .enum(['START', 'STOP'])
          .meta({ description: 'Charging action to perform', examples: ['START'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
