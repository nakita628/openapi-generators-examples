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
                toStandardSchemaV1(
                  Type.Object({
                    '1.8.0': Type.Optional(
                      Type.Integer({ description: 'Reading as provided as input in Wh' }),
                    ),
                    '1.8.1': Type.Optional(
                      Type.Integer({
                        description:
                          'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
                      }),
                    ),
                    '1.8.2': Type.Optional(
                      Type.Integer({
                        description:
                          'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
                      }),
                    ),
                    _processingTime: Type.Optional(
                      Type.Integer({
                        description:
                          'Time this reading got imported into consensus (e.q. signed timestamp).',
                      }),
                    ),
                    account: Type.Optional(
                      Type.String({
                        description:
                          'Stromkonto/Metering address allocated (this is not the MELOID!)',
                      }),
                    ),
                    co2_g_oekostrom: Type.Optional(
                      Type.Integer({
                        description:
                          'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
                      }),
                    ),
                    co2_g_standard: Type.Optional(
                      Type.Integer({
                        description: 'CO2 Emission of metered energy in a standard mix',
                      }),
                    ),
                    credits: Type.Optional(
                      Type.Any({
                        description:
                          'Update credits this meter has. Gets refilled automtically to prevent too frequent updates',
                      }),
                    ),
                    timeStamp: Type.Optional(
                      Type.Integer({
                        description: 'API Consensus time this reading was fully received',
                      }),
                    ),
                    ttl: Type.Optional(
                      Type.Integer({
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
    validator('query', toStandardSchemaV1(Type.Object({ account: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    '1.8.0': Type.Optional(
                      Type.Integer({ description: 'Reading as provided as input in Wh' }),
                    ),
                    '1.8.1': Type.Optional(
                      Type.Integer({
                        description:
                          'Green energy calculated using Green Power Index (GrünstromIndex) in Wh',
                      }),
                    ),
                    '1.8.2': Type.Optional(
                      Type.Integer({
                        description:
                          'Grey energy calculated using Green Power Index (GrünstromIndex) in Wh',
                      }),
                    ),
                    _processingTime: Type.Optional(
                      Type.Integer({
                        description:
                          'Time this reading got imported into consensus (e.q. signed timestamp).',
                      }),
                    ),
                    account: Type.Optional(
                      Type.String({
                        description:
                          'Stromkonto/Metering address allocated (this is not the MELOID!)',
                      }),
                    ),
                    co2_g_oekostrom: Type.Optional(
                      Type.Integer({
                        description:
                          'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
                      }),
                    ),
                    co2_g_standard: Type.Optional(
                      Type.Integer({
                        description: 'CO2 Emission of metered energy in a standard mix',
                      }),
                    ),
                    timeStamp: Type.Optional(
                      Type.Integer({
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
      toStandardSchemaV1(
        Type.Object({
          '1.8.0': Type.Optional(Type.Integer({ description: 'Meter Reading (prefered in Wh)' })),
          account: Type.Optional(
            Type.String({
              description: 'Stromkonto account (address) associated with this metering.',
            }),
          ),
          energy: Type.Optional(Type.Integer({ description: 'Alias for 1.8.0' })),
          secret: Type.Optional(
            Type.String({
              description:
                'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
            }),
          ),
          value: Type.Optional(Type.Integer({ description: 'Alias for 1.8.0' })),
          zip: Type.Optional(
            Type.String({ description: 'Zipcode (Postleitzahl) of metered location' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
