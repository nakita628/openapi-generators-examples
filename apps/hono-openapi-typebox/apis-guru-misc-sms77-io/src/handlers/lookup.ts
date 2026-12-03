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

export const lookupHandler = new Hono()
  .post(
    '/lookup',
    describeRoute({
      operationId: 'Lookup',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    schema: resolver(
                      toStandardSchemaV1(
                        Type.Object({
                          carrier: Type.Optional(
                            Type.String({
                              description:
                                'The (former) mobile carrier the number got issued to on initial number release.',
                            }),
                          ),
                          code: Type.Optional(
                            Type.Union([
                              Type.Literal(100),
                              Type.Literal(202),
                              Type.Literal(500),
                              Type.Literal(600),
                            ]),
                          ),
                          country_code: Type.Optional(
                            Type.String({
                              description:
                                'The area code of the number belonging country. This value is numeric.',
                            }),
                          ),
                          country_code_iso3: Type.Optional(Type.String()),
                          country_iso: Type.Optional(
                            Type.String({
                              description: 'The two digit ISO 3166-1 alpha-2 country code.',
                            }),
                          ),
                          country_name: Type.Optional(
                            Type.String({
                              description: 'The full english name if the number belonging country.',
                            }),
                          ),
                          country_prefix: Type.Optional(Type.String()),
                          current_carrier: Type.Optional(Type.Any()),
                          international: Type.Optional(
                            Type.String({
                              description:
                                'The number formatted accordingly to the E.164 standard.',
                            }),
                          ),
                          international_format_number: Type.Optional(Type.String()),
                          international_formatted: Type.Optional(
                            Type.String({
                              description:
                                'The number formatted accordingly to the E.164 standard in a human readable format.',
                            }),
                          ),
                          lookup_outcome: Type.Optional(Type.String()),
                          lookup_outcome_message: Type.Optional(Type.String()),
                          name: Type.Optional(Type.String({ description: 'The carrier name' })),
                          national: Type.Optional(
                            Type.String({ description: 'The number in a domestic number format.' }),
                          ),
                          national_format_number: Type.Optional(Type.String()),
                          number: Type.Optional(
                            Type.String({
                              description:
                                'The number formatted accordingly to the E.164 standard in a human readable format.',
                            }),
                          ),
                          original_carrier: Type.Optional(Type.Any()),
                          ported: Type.Optional(
                            Type.Union([
                              Type.Literal('unknown'),
                              Type.Literal('ported'),
                              Type.Literal('not_ported'),
                              Type.Literal('assumed_not_ported'),
                              Type.Literal('assumed_ported'),
                            ]),
                          ),
                          reachable: Type.Optional(
                            Type.Union([
                              Type.Literal('unknown'),
                              Type.Literal('reachable'),
                              Type.Literal('undeliverable'),
                              Type.Literal('absent'),
                              Type.Literal('bad_number'),
                              Type.Literal('blacklisted'),
                            ]),
                          ),
                          roaming: Type.Optional(Type.Any()),
                          status: Type.Optional(Type.String()),
                          success: Type.Optional(
                            Type.Boolean({
                              description: 'Determines if the request was successful.,',
                            }),
                          ),
                          valid_number: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      tags: ['lookup'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.String(),
          number: Type.Array(Type.String()),
          json: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/cnam',
    describeRoute({
      operationId: 'LookupCnam',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    schema: resolver(
                      toStandardSchemaV1(
                        Type.Object({
                          code: Type.Optional(
                            Type.Literal(100, { description: 'The API status code' }),
                          ),
                          name: Type.Optional(
                            Type.String({ description: 'The country for given phone number' }),
                          ),
                          number: Type.Optional(
                            Type.String({ description: 'The phone number that was looked up' }),
                          ),
                          success: Type.Optional(
                            Type.Union([Type.Literal(true), Type.Literal(false)], {
                              description: 'Whether the request was successful or not',
                            }),
                          ),
                        }),
                      ),
                    ),
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      tags: ['lookup'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ number: Type.Array(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/format',
    describeRoute({
      operationId: 'LookupFormat',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    schema: resolver(
                      toStandardSchemaV1(
                        Type.Object({
                          carrier: Type.Optional(
                            Type.String({
                              description:
                                'Network operator to whom the call number was originally assigned.',
                            }),
                          ),
                          country_code: Type.Optional(
                            Type.String({
                              description:
                                'Country code of the queried number – international without leading “00”.',
                            }),
                          ),
                          country_iso: Type.Optional(
                            Type.String({
                              description:
                                'Country code of the phone number in the format ISO 3166-1 alpha-2 (two letters).',
                            }),
                          ),
                          country_name: Type.Optional(
                            Type.String({
                              description:
                                'The full name of the country of the queried phone number in English.',
                            }),
                          ),
                          international: Type.Optional(
                            Type.String({
                              description:
                                'International E.164 format of the queried phone number.',
                            }),
                          ),
                          international_formatted: Type.Optional(
                            Type.String({ description: 'The international number.' }),
                          ),
                          national: Type.Optional(
                            Type.String({
                              description: 'National format of the queried phone number.',
                            }),
                          ),
                          network_type: Type.Optional(
                            Type.String({
                              description: 'The type of network for the requested number.',
                            }),
                          ),
                          success: Type.Optional(
                            Type.Boolean({
                              description: 'Whether the request was successful or not.',
                            }),
                          ),
                        }),
                      ),
                    ),
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      tags: ['lookup'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ number: Type.Array(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/hlr',
    describeRoute({
      operationId: 'LookupHlr',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    schema: resolver(
                      toStandardSchemaV1(
                        Type.Object({
                          country_code: Type.Optional(
                            Type.String({
                              description:
                                'The area code of the number belonging country. This value is numeric.',
                            }),
                          ),
                          country_code_iso3: Type.Optional(Type.String()),
                          country_name: Type.Optional(
                            Type.String({
                              description: 'The full english name if the number belonging country.',
                            }),
                          ),
                          country_prefix: Type.Optional(Type.String()),
                          current_carrier: Type.Optional(Type.Any()),
                          gsm_code: Type.Optional(Type.String()),
                          gsm_message: Type.Optional(Type.String()),
                          international_format_number: Type.Optional(Type.String()),
                          international_formatted: Type.Optional(
                            Type.String({
                              description:
                                'The number formatted accordingly to the E.164 standard in a human readable format.',
                            }),
                          ),
                          lookup_outcome: Type.Optional(Type.String()),
                          lookup_outcome_message: Type.Optional(Type.String()),
                          national_format_number: Type.Optional(Type.String()),
                          original_carrier: Type.Optional(Type.Any()),
                          ported: Type.Optional(
                            Type.Union([
                              Type.Literal('unknown'),
                              Type.Literal('ported'),
                              Type.Literal('not_ported'),
                              Type.Literal('assumed_not_ported'),
                              Type.Literal('assumed_ported'),
                            ]),
                          ),
                          reachable: Type.Optional(
                            Type.Union([
                              Type.Literal('unknown'),
                              Type.Literal('reachable'),
                              Type.Literal('undeliverable'),
                              Type.Literal('absent'),
                              Type.Literal('bad_number'),
                              Type.Literal('blacklisted'),
                            ]),
                          ),
                          roaming: Type.Optional(Type.Any()),
                          status: Type.Optional(Type.Boolean()),
                          status_message: Type.Optional(Type.String()),
                          valid_number: Type.Optional(Type.String()),
                        }),
                      ),
                    ),
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      tags: ['lookup'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ number: Type.Array(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lookup/mnp',
    describeRoute({
      operationId: 'LookupMnp',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    schema: resolver(
                      toStandardSchemaV1(
                        Type.Object({
                          code: Type.Optional(
                            Type.Union([
                              Type.Literal(100),
                              Type.Literal(202),
                              Type.Literal(500),
                              Type.Literal(600),
                            ]),
                          ),
                          mnp: Type.Optional(Type.Any()),
                          price: Type.Optional(Type.Any()),
                          success: Type.Optional(
                            Type.Boolean({
                              description: 'Determines if the request was successful.,',
                            }),
                          ),
                        }),
                      ),
                    ),
                  },
                },
              },
            },
          },
          description: 'OK',
        },
      },
      tags: ['lookup'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ number: Type.Array(Type.String()), json: Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
