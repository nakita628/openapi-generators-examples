import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  '1.8.0?': type('number.integer').describe('Reading as provided as input in Wh'),
                  '1.8.1?': type('number.integer').describe(
                    'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
                  ),
                  '1.8.2?': type('number.integer').describe(
                    'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
                  ),
                  '_processingTime?': type('number.integer').describe(
                    'Time this reading got imported into consensus (e.q. signed timestamp).',
                  ),
                  'account?': type('string').describe(
                    'Stromkonto/Metering address allocated (this is not the MELOID!)',
                  ),
                  'co2_g_oekostrom?': type('number.integer').describe(
                    'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
                  ),
                  'co2_g_standard?': type('number.integer').describe(
                    'CO2 Emission of metered energy in a standard mix',
                  ),
                  'credits?': type('unknown').describe(
                    'Update credits this meter has. Gets refilled automtically to prevent too frequent updates',
                  ),
                  'timeStamp?': type('number.integer').describe(
                    'API Consensus time this reading was fully received',
                  ),
                  'ttl?': type('number.integer').describe(
                    'Time to Live for this reader. If no update is provided it gets decommissioned.',
                  ),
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
    validator('query', type({ 'account?': 'string' })),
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
                type({
                  '1.8.0?': type('number.integer').describe('Reading as provided as input in Wh'),
                  '1.8.1?': type('number.integer').describe(
                    'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
                  ),
                  '1.8.2?': type('number.integer').describe(
                    'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
                  ),
                  '_processingTime?': type('number.integer').describe(
                    'Time this reading got imported into consensus (e.q. signed timestamp).',
                  ),
                  'account?': type('string').describe(
                    'Stromkonto/Metering address allocated (this is not the MELOID!)',
                  ),
                  'co2_g_oekostrom?': type('number.integer').describe(
                    'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
                  ),
                  'co2_g_standard?': type('number.integer').describe(
                    'CO2 Emission of metered energy in a standard mix',
                  ),
                  'timeStamp?': type('number.integer').describe(
                    'API Consensus time this reading was fully received',
                  ),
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
      type({
        '1.8.0?': type('number.integer').describe('Meter Reading (prefered in Wh)'),
        'account?': type('string').describe(
          'Stromkonto account (address) associated with this metering.',
        ),
        'energy?': type('number.integer').describe('Alias for 1.8.0'),
        'secret?': type('string').describe(
          'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
        ),
        'value?': type('number.integer').describe('Alias for 1.8.0'),
        'zip?': type('string').describe('Zipcode (Postleitzahl) of metered location'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
