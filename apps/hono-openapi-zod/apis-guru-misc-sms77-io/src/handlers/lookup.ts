import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                      z.object({
                        carrier: z
                          .string()
                          .meta({
                            description:
                              'The (former) mobile carrier the number got issued to on initial number release.',
                          })
                          .exactOptional(),
                        code: z
                          .union([z.literal(100), z.literal(202), z.literal(500), z.literal(600)])
                          .exactOptional(),
                        country_code: z
                          .string()
                          .meta({
                            description:
                              'The area code of the number belonging country. This value is numeric.',
                          })
                          .exactOptional(),
                        country_code_iso3: z.string().exactOptional(),
                        country_iso: z
                          .string()
                          .meta({ description: 'The two digit ISO 3166-1 alpha-2 country code.' })
                          .exactOptional(),
                        country_name: z
                          .string()
                          .meta({
                            description: 'The full english name if the number belonging country.',
                          })
                          .exactOptional(),
                        country_prefix: z.string().exactOptional(),
                        current_carrier: z.any().exactOptional(),
                        international: z
                          .string()
                          .meta({
                            description: 'The number formatted accordingly to the E.164 standard.',
                          })
                          .exactOptional(),
                        international_format_number: z.string().exactOptional(),
                        international_formatted: z
                          .string()
                          .meta({
                            description:
                              'The number formatted accordingly to the E.164 standard in a human readable format.',
                          })
                          .exactOptional(),
                        lookup_outcome: z.string().exactOptional(),
                        lookup_outcome_message: z.string().exactOptional(),
                        name: z.string().meta({ description: 'The carrier name' }).exactOptional(),
                        national: z
                          .string()
                          .meta({ description: 'The number in a domestic number format.' })
                          .exactOptional(),
                        national_format_number: z.string().exactOptional(),
                        number: z
                          .string()
                          .meta({
                            description:
                              'The number formatted accordingly to the E.164 standard in a human readable format.',
                          })
                          .exactOptional(),
                        original_carrier: z.any().exactOptional(),
                        ported: z
                          .enum([
                            'unknown',
                            'ported',
                            'not_ported',
                            'assumed_not_ported',
                            'assumed_ported',
                          ])
                          .exactOptional(),
                        reachable: z
                          .enum([
                            'unknown',
                            'reachable',
                            'undeliverable',
                            'absent',
                            'bad_number',
                            'blacklisted',
                          ])
                          .exactOptional(),
                        roaming: z.any().exactOptional(),
                        status: z.string().exactOptional(),
                        success: z
                          .boolean()
                          .meta({ description: 'Determines if the request was successful.,' })
                          .exactOptional(),
                        valid_number: z.string().exactOptional(),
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
      z.object({
        type: z.string(),
        number: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        json: z.string().exactOptional(),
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
                      z.object({
                        code: z
                          .literal(100)
                          .meta({ description: 'The API status code' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'The country for given phone number' })
                          .exactOptional(),
                        number: z
                          .string()
                          .meta({ description: 'The phone number that was looked up' })
                          .exactOptional(),
                        success: z
                          .union([z.literal(true), z.literal(false)])
                          .meta({ description: 'Whether the request was successful or not' })
                          .exactOptional(),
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
      z.object({
        number: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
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
                      z.object({
                        carrier: z
                          .string()
                          .meta({
                            description:
                              'Network operator to whom the call number was originally assigned.',
                          })
                          .exactOptional(),
                        country_code: z
                          .string()
                          .meta({
                            description:
                              'Country code of the queried number – international without leading “00”.',
                          })
                          .exactOptional(),
                        country_iso: z
                          .string()
                          .meta({
                            description:
                              'Country code of the phone number in the format ISO 3166-1 alpha-2 (two letters).',
                          })
                          .exactOptional(),
                        country_name: z
                          .string()
                          .meta({
                            description:
                              'The full name of the country of the queried phone number in English.',
                          })
                          .exactOptional(),
                        international: z
                          .string()
                          .meta({
                            description: 'International E.164 format of the queried phone number.',
                          })
                          .exactOptional(),
                        international_formatted: z
                          .string()
                          .meta({ description: 'The international number.' })
                          .exactOptional(),
                        national: z
                          .string()
                          .meta({ description: 'National format of the queried phone number.' })
                          .exactOptional(),
                        network_type: z
                          .string()
                          .meta({ description: 'The type of network for the requested number.' })
                          .exactOptional(),
                        success: z
                          .boolean()
                          .meta({ description: 'Whether the request was successful or not.' })
                          .exactOptional(),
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
      z.object({
        number: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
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
                      z.object({
                        country_code: z
                          .string()
                          .meta({
                            description:
                              'The area code of the number belonging country. This value is numeric.',
                          })
                          .exactOptional(),
                        country_code_iso3: z.string().exactOptional(),
                        country_name: z
                          .string()
                          .meta({
                            description: 'The full english name if the number belonging country.',
                          })
                          .exactOptional(),
                        country_prefix: z.string().exactOptional(),
                        current_carrier: z.any().exactOptional(),
                        gsm_code: z.string().exactOptional(),
                        gsm_message: z.string().exactOptional(),
                        international_format_number: z.string().exactOptional(),
                        international_formatted: z
                          .string()
                          .meta({
                            description:
                              'The number formatted accordingly to the E.164 standard in a human readable format.',
                          })
                          .exactOptional(),
                        lookup_outcome: z.string().exactOptional(),
                        lookup_outcome_message: z.string().exactOptional(),
                        national_format_number: z.string().exactOptional(),
                        original_carrier: z.any().exactOptional(),
                        ported: z
                          .enum([
                            'unknown',
                            'ported',
                            'not_ported',
                            'assumed_not_ported',
                            'assumed_ported',
                          ])
                          .exactOptional(),
                        reachable: z
                          .enum([
                            'unknown',
                            'reachable',
                            'undeliverable',
                            'absent',
                            'bad_number',
                            'blacklisted',
                          ])
                          .exactOptional(),
                        roaming: z.any().exactOptional(),
                        status: z.boolean().exactOptional(),
                        status_message: z.string().exactOptional(),
                        valid_number: z.string().exactOptional(),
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
      z.object({
        number: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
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
                      z.object({
                        code: z
                          .union([z.literal(100), z.literal(202), z.literal(500), z.literal(600)])
                          .exactOptional(),
                        mnp: z.any().exactOptional(),
                        price: z.any().exactOptional(),
                        success: z
                          .boolean()
                          .meta({ description: 'Determines if the request was successful.,' })
                          .exactOptional(),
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
      z.object({
        number: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        json: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
