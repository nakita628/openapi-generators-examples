import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const meteringHandler = new Hono()
  .get(
    '/metering/reading',
    describeRoute({
      description: 'Retrieves a metered reading using account (Stromkonto).\n',
      operationId: 'meteringGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  '1.8.0': z
                    .int()
                    .meta({ description: 'Reading as provided as input in Wh' })
                    .exactOptional(),
                  '1.8.1': z
                    .int()
                    .meta({
                      description:
                        'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
                    })
                    .exactOptional(),
                  '1.8.2': z
                    .int()
                    .meta({
                      description:
                        'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
                    })
                    .exactOptional(),
                  _processingTime: z
                    .int()
                    .meta({
                      description:
                        'Time this reading got imported into consensus (e.q. signed timestamp).',
                    })
                    .exactOptional(),
                  account: z
                    .string()
                    .meta({
                      description:
                        'Stromkonto/Metering address allocated (this is not the MELOID!)',
                    })
                    .exactOptional(),
                  co2_g_oekostrom: z
                    .int()
                    .meta({
                      description:
                        'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
                    })
                    .exactOptional(),
                  co2_g_standard: z
                    .int()
                    .meta({ description: 'CO2 Emission of metered energy in a standard mix' })
                    .exactOptional(),
                  credits: z
                    .any()
                    .meta({
                      description:
                        'Update credits this meter has. Gets refilled automtically to prevent too frequent updates',
                    })
                    .exactOptional(),
                  timeStamp: z
                    .int()
                    .meta({ description: 'API Consensus time this reading was fully received' })
                    .exactOptional(),
                  ttl: z
                    .int()
                    .meta({
                      description:
                        'Time to Live for this reader. If no update is provided it gets decommissioned.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Meter Reading',
      tags: ['Metering (Decorator)'],
    }),
    validator('query', z.object({ account: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metering/reading',
    describeRoute({
      description:
        'Post meter reading and get it decorated. Best practice is to first create a new Stromkonto with the register method and choose a nice secret to protect updates. Now regularly send updates to get readings (consumption) split into green power (1.8.1) and grey power (1.8.2).\n',
      operationId: 'meteringPost',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  '1.8.0': z
                    .int()
                    .meta({ description: 'Reading as provided as input in Wh' })
                    .exactOptional(),
                  '1.8.1': z
                    .int()
                    .meta({
                      description:
                        'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
                    })
                    .exactOptional(),
                  '1.8.2': z
                    .int()
                    .meta({
                      description:
                        'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
                    })
                    .exactOptional(),
                  _processingTime: z
                    .int()
                    .meta({
                      description:
                        'Time this reading got imported into consensus (e.q. signed timestamp).',
                    })
                    .exactOptional(),
                  account: z
                    .string()
                    .meta({
                      description:
                        'Stromkonto/Metering address allocated (this is not the MELOID!)',
                    })
                    .exactOptional(),
                  co2_g_oekostrom: z
                    .int()
                    .meta({
                      description:
                        'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
                    })
                    .exactOptional(),
                  co2_g_standard: z
                    .int()
                    .meta({ description: 'CO2 Emission of metered energy in a standard mix' })
                    .exactOptional(),
                  timeStamp: z
                    .int()
                    .meta({ description: 'API Consensus time this reading was fully received' })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Meter Reading',
      tags: ['Metering (Decorator)'],
    }),
    validator(
      'json',
      z.object({
        '1.8.0': z.int().meta({ description: 'Meter Reading (prefered in Wh)' }).exactOptional(),
        account: z
          .string()
          .meta({ description: 'Stromkonto account (address) associated with this metering.' })
          .exactOptional(),
        energy: z.int().meta({ description: 'Alias for 1.8.0' }).exactOptional(),
        secret: z
          .string()
          .meta({
            description:
              'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
          })
          .exactOptional(),
        value: z.int().meta({ description: 'Alias for 1.8.0' }).exactOptional(),
        zip: z
          .string()
          .meta({ description: 'Zipcode (Postleitzahl) of metered location' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
