import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    '1.8.0': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Reading as provided as input in Wh',
                      }),
                    ),
                    '1.8.1': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
                      }),
                    ),
                    '1.8.2': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
                      }),
                    ),
                    _processingTime: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Time this reading got imported into consensus (e.q. signed timestamp).',
                      }),
                    ),
                    account: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Stromkonto/Metering address allocated (this is not the MELOID!)',
                      }),
                    ),
                    co2_g_oekostrom: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
                      }),
                    ),
                    co2_g_standard: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'CO2 Emission of metered energy in a standard mix',
                      }),
                    ),
                    credits: Schema.optionalKey(
                      Schema.Unknown.annotate({
                        description:
                          'Update credits this meter has. Gets refilled automtically to prevent too frequent updates',
                      }),
                    ),
                    timeStamp: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'API Consensus time this reading was fully received',
                      }),
                    ),
                    ttl: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Time to Live for this reader. If no update is provided it gets decommissioned.',
                      }),
                    ),
                  }),
                ),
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
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    '1.8.0': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Reading as provided as input in Wh',
                      }),
                    ),
                    '1.8.1': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
                      }),
                    ),
                    '1.8.2': Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
                      }),
                    ),
                    _processingTime: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Time this reading got imported into consensus (e.q. signed timestamp).',
                      }),
                    ),
                    account: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Stromkonto/Metering address allocated (this is not the MELOID!)',
                      }),
                    ),
                    co2_g_oekostrom: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
                      }),
                    ),
                    co2_g_standard: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'CO2 Emission of metered energy in a standard mix',
                      }),
                    ),
                    timeStamp: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'API Consensus time this reading was fully received',
                      }),
                    ),
                  }),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '1.8.0': Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Meter Reading (prefered in Wh)',
            }),
          ),
          account: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Stromkonto account (address) associated with this metering.',
            }),
          ),
          energy: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Alias for 1.8.0' }),
          ),
          secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Alias for 1.8.0' }),
          ),
          zip: Schema.optionalKey(
            Schema.String.annotate({ description: 'Zipcode (Postleitzahl) of metered location' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
