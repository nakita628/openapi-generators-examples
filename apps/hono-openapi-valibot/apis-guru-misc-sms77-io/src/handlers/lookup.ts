import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                      v.partial(
                        v.object({
                          carrier: v.pipe(
                            v.string(),
                            v.description(
                              'The (former) mobile carrier the number got issued to on initial number release.',
                            ),
                          ),
                          code: v.union([
                            v.literal(100),
                            v.literal(202),
                            v.literal(500),
                            v.literal(600),
                          ]),
                          country_code: v.pipe(
                            v.string(),
                            v.description(
                              'The area code of the number belonging country. This value is numeric.',
                            ),
                          ),
                          country_code_iso3: v.string(),
                          country_iso: v.pipe(
                            v.string(),
                            v.description('The two digit ISO 3166-1 alpha-2 country code.'),
                          ),
                          country_name: v.pipe(
                            v.string(),
                            v.description('The full english name if the number belonging country.'),
                          ),
                          country_prefix: v.string(),
                          current_carrier: v.any(),
                          international: v.pipe(
                            v.string(),
                            v.description(
                              'The number formatted accordingly to the E.164 standard.',
                            ),
                          ),
                          international_format_number: v.string(),
                          international_formatted: v.pipe(
                            v.string(),
                            v.description(
                              'The number formatted accordingly to the E.164 standard in a human readable format.',
                            ),
                          ),
                          lookup_outcome: v.string(),
                          lookup_outcome_message: v.string(),
                          name: v.pipe(v.string(), v.description('The carrier name')),
                          national: v.pipe(
                            v.string(),
                            v.description('The number in a domestic number format.'),
                          ),
                          national_format_number: v.string(),
                          number: v.pipe(
                            v.string(),
                            v.description(
                              'The number formatted accordingly to the E.164 standard in a human readable format.',
                            ),
                          ),
                          original_carrier: v.any(),
                          ported: v.picklist([
                            'unknown',
                            'ported',
                            'not_ported',
                            'assumed_not_ported',
                            'assumed_ported',
                          ]),
                          reachable: v.picklist([
                            'unknown',
                            'reachable',
                            'undeliverable',
                            'absent',
                            'bad_number',
                            'blacklisted',
                          ]),
                          roaming: v.any(),
                          status: v.string(),
                          success: v.pipe(
                            v.boolean(),
                            v.description('Determines if the request was successful.,'),
                          ),
                          valid_number: v.string(),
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
      v.object({
        type: v.string(),
        number: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        json: v.optional(v.string()),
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
                      v.partial(
                        v.object({
                          code: v.pipe(v.literal(100), v.description('The API status code')),
                          name: v.pipe(
                            v.string(),
                            v.description('The country for given phone number'),
                          ),
                          number: v.pipe(
                            v.string(),
                            v.description('The phone number that was looked up'),
                          ),
                          success: v.pipe(
                            v.union([v.literal(true), v.literal(false)]),
                            v.description('Whether the request was successful or not'),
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
      v.object({
        number: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
                      v.partial(
                        v.object({
                          carrier: v.pipe(
                            v.string(),
                            v.description(
                              'Network operator to whom the call number was originally assigned.',
                            ),
                          ),
                          country_code: v.pipe(
                            v.string(),
                            v.description(
                              'Country code of the queried number – international without leading “00”.',
                            ),
                          ),
                          country_iso: v.pipe(
                            v.string(),
                            v.description(
                              'Country code of the phone number in the format ISO 3166-1 alpha-2 (two letters).',
                            ),
                          ),
                          country_name: v.pipe(
                            v.string(),
                            v.description(
                              'The full name of the country of the queried phone number in English.',
                            ),
                          ),
                          international: v.pipe(
                            v.string(),
                            v.description(
                              'International E.164 format of the queried phone number.',
                            ),
                          ),
                          international_formatted: v.pipe(
                            v.string(),
                            v.description('The international number.'),
                          ),
                          national: v.pipe(
                            v.string(),
                            v.description('National format of the queried phone number.'),
                          ),
                          network_type: v.pipe(
                            v.string(),
                            v.description('The type of network for the requested number.'),
                          ),
                          success: v.pipe(
                            v.boolean(),
                            v.description('Whether the request was successful or not.'),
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
      v.object({
        number: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
                      v.partial(
                        v.object({
                          country_code: v.pipe(
                            v.string(),
                            v.description(
                              'The area code of the number belonging country. This value is numeric.',
                            ),
                          ),
                          country_code_iso3: v.string(),
                          country_name: v.pipe(
                            v.string(),
                            v.description('The full english name if the number belonging country.'),
                          ),
                          country_prefix: v.string(),
                          current_carrier: v.any(),
                          gsm_code: v.string(),
                          gsm_message: v.string(),
                          international_format_number: v.string(),
                          international_formatted: v.pipe(
                            v.string(),
                            v.description(
                              'The number formatted accordingly to the E.164 standard in a human readable format.',
                            ),
                          ),
                          lookup_outcome: v.string(),
                          lookup_outcome_message: v.string(),
                          national_format_number: v.string(),
                          original_carrier: v.any(),
                          ported: v.picklist([
                            'unknown',
                            'ported',
                            'not_ported',
                            'assumed_not_ported',
                            'assumed_ported',
                          ]),
                          reachable: v.picklist([
                            'unknown',
                            'reachable',
                            'undeliverable',
                            'absent',
                            'bad_number',
                            'blacklisted',
                          ]),
                          roaming: v.any(),
                          status: v.boolean(),
                          status_message: v.string(),
                          valid_number: v.string(),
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
      v.object({
        number: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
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
                      v.partial(
                        v.object({
                          code: v.union([
                            v.literal(100),
                            v.literal(202),
                            v.literal(500),
                            v.literal(600),
                          ]),
                          mnp: v.any(),
                          price: v.any(),
                          success: v.pipe(
                            v.boolean(),
                            v.description('Determines if the request was successful.,'),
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
      v.object({
        number: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        json: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
