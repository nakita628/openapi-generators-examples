import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                      type({
                        'carrier?': type('string').describe(
                          'The (former) mobile carrier the number got issued to on initial number release.',
                        ),
                        'code?': '100 | 202 | 500 | 600',
                        'country_code?': type('string').describe(
                          'The area code of the number belonging country. This value is numeric.',
                        ),
                        'country_code_iso3?': 'string',
                        'country_iso?': type('string').describe(
                          'The two digit ISO 3166-1 alpha-2 country code.',
                        ),
                        'country_name?': type('string').describe(
                          'The full english name if the number belonging country.',
                        ),
                        'country_prefix?': 'string',
                        'current_carrier?': 'unknown',
                        'international?': type('string').describe(
                          'The number formatted accordingly to the E.164 standard.',
                        ),
                        'international_format_number?': 'string',
                        'international_formatted?': type('string').describe(
                          'The number formatted accordingly to the E.164 standard in a human readable format.',
                        ),
                        'lookup_outcome?': 'string',
                        'lookup_outcome_message?': 'string',
                        'name?': type('string').describe('The carrier name'),
                        'national?': type('string').describe(
                          'The number in a domestic number format.',
                        ),
                        'national_format_number?': 'string',
                        'number?': type('string').describe(
                          'The number formatted accordingly to the E.164 standard in a human readable format.',
                        ),
                        'original_carrier?': 'unknown',
                        'ported?':
                          "'unknown' | 'ported' | 'not_ported' | 'assumed_not_ported' | 'assumed_ported'",
                        'reachable?':
                          "'unknown' | 'reachable' | 'undeliverable' | 'absent' | 'bad_number' | 'blacklisted'",
                        'roaming?': 'unknown',
                        'status?': 'string',
                        'success?': type('boolean').describe(
                          'Determines if the request was successful.,',
                        ),
                        'valid_number?': 'string',
                      }),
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
      type({
        type: 'string',
        number: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'json?': 'string',
      }),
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
                      type({
                        'code?': type('100').describe('The API status code'),
                        'name?': type('string').describe('The country for given phone number'),
                        'number?': type('string').describe('The phone number that was looked up'),
                        'success?': type('true | false').describe(
                          'Whether the request was successful or not',
                        ),
                      }),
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
      type({
        number: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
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
                      type({
                        'carrier?': type('string').describe(
                          'Network operator to whom the call number was originally assigned.',
                        ),
                        'country_code?': type('string').describe(
                          'Country code of the queried number – international without leading “00”.',
                        ),
                        'country_iso?': type('string').describe(
                          'Country code of the phone number in the format ISO 3166-1 alpha-2 (two letters).',
                        ),
                        'country_name?': type('string').describe(
                          'The full name of the country of the queried phone number in English.',
                        ),
                        'international?': type('string').describe(
                          'International E.164 format of the queried phone number.',
                        ),
                        'international_formatted?': type('string').describe(
                          'The international number.',
                        ),
                        'national?': type('string').describe(
                          'National format of the queried phone number.',
                        ),
                        'network_type?': type('string').describe(
                          'The type of network for the requested number.',
                        ),
                        'success?': type('boolean').describe(
                          'Whether the request was successful or not.',
                        ),
                      }),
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
      type({
        number: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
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
                      type({
                        'country_code?': type('string').describe(
                          'The area code of the number belonging country. This value is numeric.',
                        ),
                        'country_code_iso3?': 'string',
                        'country_name?': type('string').describe(
                          'The full english name if the number belonging country.',
                        ),
                        'country_prefix?': 'string',
                        'current_carrier?': 'unknown',
                        'gsm_code?': 'string',
                        'gsm_message?': 'string',
                        'international_format_number?': 'string',
                        'international_formatted?': type('string').describe(
                          'The number formatted accordingly to the E.164 standard in a human readable format.',
                        ),
                        'lookup_outcome?': 'string',
                        'lookup_outcome_message?': 'string',
                        'national_format_number?': 'string',
                        'original_carrier?': 'unknown',
                        'ported?':
                          "'unknown' | 'ported' | 'not_ported' | 'assumed_not_ported' | 'assumed_ported'",
                        'reachable?':
                          "'unknown' | 'reachable' | 'undeliverable' | 'absent' | 'bad_number' | 'blacklisted'",
                        'roaming?': 'unknown',
                        'status?': 'boolean',
                        'status_message?': 'string',
                        'valid_number?': 'string',
                      }),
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
      type({
        number: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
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
                      type({
                        'code?': '100 | 202 | 500 | 600',
                        'mnp?': 'unknown',
                        'price?': 'unknown',
                        'success?': type('boolean').describe(
                          'Determines if the request was successful.,',
                        ),
                      }),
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
      type({
        number: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'json?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
