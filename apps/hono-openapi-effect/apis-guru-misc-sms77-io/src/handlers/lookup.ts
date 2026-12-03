import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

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
                      Schema.toStandardSchemaV1(
                        Schema.Struct({
                          carrier: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The (former) mobile carrier the number got issued to on initial number release.',
                            }),
                          ),
                          code: Schema.optionalKey(Schema.Literals([100, 202, 500, 600])),
                          country_code: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The area code of the number belonging country. This value is numeric.',
                            }),
                          ),
                          country_code_iso3: Schema.optionalKey(Schema.String),
                          country_iso: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The two digit ISO 3166-1 alpha-2 country code.',
                            }),
                          ),
                          country_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The full english name if the number belonging country.',
                            }),
                          ),
                          country_prefix: Schema.optionalKey(Schema.String),
                          current_carrier: Schema.optionalKey(Schema.Unknown),
                          international: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The number formatted accordingly to the E.164 standard.',
                            }),
                          ),
                          international_format_number: Schema.optionalKey(Schema.String),
                          international_formatted: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The number formatted accordingly to the E.164 standard in a human readable format.',
                            }),
                          ),
                          lookup_outcome: Schema.optionalKey(Schema.String),
                          lookup_outcome_message: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'The carrier name' }),
                          ),
                          national: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The number in a domestic number format.',
                            }),
                          ),
                          national_format_number: Schema.optionalKey(Schema.String),
                          number: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The number formatted accordingly to the E.164 standard in a human readable format.',
                            }),
                          ),
                          original_carrier: Schema.optionalKey(Schema.Unknown),
                          ported: Schema.optionalKey(
                            Schema.Literals([
                              'unknown',
                              'ported',
                              'not_ported',
                              'assumed_not_ported',
                              'assumed_ported',
                            ]),
                          ),
                          reachable: Schema.optionalKey(
                            Schema.Literals([
                              'unknown',
                              'reachable',
                              'undeliverable',
                              'absent',
                              'bad_number',
                              'blacklisted',
                            ]),
                          ),
                          roaming: Schema.optionalKey(Schema.Unknown),
                          status: Schema.optionalKey(Schema.String),
                          success: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description: 'Determines if the request was successful.,',
                            }),
                          ),
                          valid_number: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String,
          number: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          json: Schema.optionalKey(Schema.String),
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
                      Schema.toStandardSchemaV1(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.Literal(100).annotate({ description: 'The API status code' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The country for given phone number',
                            }),
                          ),
                          number: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The phone number that was looked up',
                            }),
                          ),
                          success: Schema.optionalKey(
                            Schema.Literals([true, false]).annotate({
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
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
                      Schema.toStandardSchemaV1(
                        Schema.Struct({
                          carrier: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Network operator to whom the call number was originally assigned.',
                            }),
                          ),
                          country_code: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Country code of the queried number – international without leading “00”.',
                            }),
                          ),
                          country_iso: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Country code of the phone number in the format ISO 3166-1 alpha-2 (two letters).',
                            }),
                          ),
                          country_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The full name of the country of the queried phone number in English.',
                            }),
                          ),
                          international: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'International E.164 format of the queried phone number.',
                            }),
                          ),
                          international_formatted: Schema.optionalKey(
                            Schema.String.annotate({ description: 'The international number.' }),
                          ),
                          national: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'National format of the queried phone number.',
                            }),
                          ),
                          network_type: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The type of network for the requested number.',
                            }),
                          ),
                          success: Schema.optionalKey(
                            Schema.Boolean.annotate({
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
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
                      Schema.toStandardSchemaV1(
                        Schema.Struct({
                          country_code: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The area code of the number belonging country. This value is numeric.',
                            }),
                          ),
                          country_code_iso3: Schema.optionalKey(Schema.String),
                          country_name: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The full english name if the number belonging country.',
                            }),
                          ),
                          country_prefix: Schema.optionalKey(Schema.String),
                          current_carrier: Schema.optionalKey(Schema.Unknown),
                          gsm_code: Schema.optionalKey(Schema.String),
                          gsm_message: Schema.optionalKey(Schema.String),
                          international_format_number: Schema.optionalKey(Schema.String),
                          international_formatted: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The number formatted accordingly to the E.164 standard in a human readable format.',
                            }),
                          ),
                          lookup_outcome: Schema.optionalKey(Schema.String),
                          lookup_outcome_message: Schema.optionalKey(Schema.String),
                          national_format_number: Schema.optionalKey(Schema.String),
                          original_carrier: Schema.optionalKey(Schema.Unknown),
                          ported: Schema.optionalKey(
                            Schema.Literals([
                              'unknown',
                              'ported',
                              'not_ported',
                              'assumed_not_ported',
                              'assumed_ported',
                            ]),
                          ),
                          reachable: Schema.optionalKey(
                            Schema.Literals([
                              'unknown',
                              'reachable',
                              'undeliverable',
                              'absent',
                              'bad_number',
                              'blacklisted',
                            ]),
                          ),
                          roaming: Schema.optionalKey(Schema.Unknown),
                          status: Schema.optionalKey(Schema.Boolean),
                          status_message: Schema.optionalKey(Schema.String),
                          valid_number: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
        }),
      ),
    ),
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
                      Schema.toStandardSchemaV1(
                        Schema.Struct({
                          code: Schema.optionalKey(Schema.Literals([100, 202, 500, 600])),
                          mnp: Schema.optionalKey(Schema.Unknown),
                          price: Schema.optionalKey(Schema.Unknown),
                          success: Schema.optionalKey(
                            Schema.Boolean.annotate({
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          json: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
