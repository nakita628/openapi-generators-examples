import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const searchHandler = new Hono().get(
  '/search/:domain',
  describeRoute({
    summary: "Search domains in Pi-hole's lists",
    tags: ['List management'],
    operationId: 'get_search',
    description:
      "Search for domains in Pi-hole's list. The specified domain is automatically converted to lowercase.\nThe optional parameters `N` and `partial` limit the maximum number of returned records and whether partial matches should be returned, respectively.\nThere is a hard upper limit of `N` defined in FTL (currently set to 10,000) to ensure that the response is not too large.\nABP-style entries (`||domain^`) are matched against every parent domain of the search term, for partial and exact searches alike.\nInternational domains names (IDNs) are internally converted to punycode before matching.\n",
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                z.object({
                  search: z
                    .object({
                      domains: z
                        .array(
                          z.object({
                            domain: z
                              .string()
                              .meta({ examples: ['blockeddomain.com'] })
                              .exactOptional(),
                            comment: z
                              .string()
                              .nullable()
                              .meta({
                                description: 'Optional comment',
                                examples: ['I needed to block this because of XYZ'],
                              })
                              .exactOptional(),
                            enabled: z
                              .boolean()
                              .meta({
                                description: 'Whether this entry is enabled',
                                examples: [true],
                              })
                              .exactOptional(),
                            type: z
                              .enum(['allow', 'deny'])
                              .meta({
                                description: 'String specifying domain type',
                                examples: ['allow'],
                              })
                              .exactOptional(),
                            kind: z
                              .enum(['exact', 'regex'])
                              .meta({
                                description: 'String specifying domain kind',
                                examples: ['exact'],
                              })
                              .exactOptional(),
                            id: z
                              .int()
                              .meta({ description: 'Database ID', examples: [7] })
                              .exactOptional(),
                            date_added: z
                              .int()
                              .meta({
                                description: 'Unix timestamp of addition',
                                examples: [1664624500],
                              })
                              .exactOptional(),
                            date_modified: z
                              .int()
                              .meta({
                                description: 'Unix timestamp of last modification',
                                examples: [1664624500],
                              })
                              .exactOptional(),
                            groups: z
                              .array(z.int())
                              .meta({
                                description: 'Array of IDs corresponding to associated groups',
                                examples: [[0, 1, 2]],
                              })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      gravity: z
                        .array(
                          z.object({
                            domain: z
                              .string()
                              .meta({ examples: ['doubleclick.net'] })
                              .exactOptional(),
                            address: z
                              .string()
                              .meta({
                                description: 'Address of the list this domain was found on',
                                examples: [
                                  'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts',
                                ],
                              })
                              .exactOptional(),
                            comment: z
                              .string()
                              .nullable()
                              .meta({
                                description: 'Optional comment of the list',
                                examples: ['I needed to block this because of XYZ'],
                              })
                              .exactOptional(),
                            enabled: z
                              .boolean()
                              .meta({
                                description: 'Whether this list is enabled',
                                examples: [true],
                              })
                              .exactOptional(),
                            id: z
                              .int()
                              .meta({
                                description: 'Database ID of the associated list',
                                examples: [0],
                              })
                              .exactOptional(),
                            type: z
                              .enum(['allow', 'block'])
                              .meta({ description: 'String specifying list type' })
                              .exactOptional(),
                            date_added: z
                              .int()
                              .meta({
                                description: 'Unix timestamp of list addition',
                                examples: [1664624500],
                              })
                              .exactOptional(),
                            date_modified: z
                              .int()
                              .meta({
                                description: 'Unix timestamp of last list modification',
                                examples: [1664624500],
                              })
                              .exactOptional(),
                            date_updated: z
                              .int()
                              .meta({
                                description: 'Unix timestamp of last local update of this list',
                                examples: [1664624500],
                              })
                              .exactOptional(),
                            number: z
                              .int()
                              .meta({ description: 'Number of entries in the list', examples: [7] })
                              .exactOptional(),
                            invalid_domains: z
                              .int()
                              .meta({
                                description: 'Number of invalid domains in the list',
                                examples: [0],
                              })
                              .exactOptional(),
                            abp_entries: z
                              .int()
                              .meta({
                                description: 'Number of ABP entries in the list',
                                examples: [0],
                              })
                              .exactOptional(),
                            status: z
                              .int()
                              .meta({ description: 'Status of the list', examples: [1] })
                              .exactOptional(),
                            groups: z
                              .array(z.int())
                              .meta({
                                description: 'Array of IDs corresponding to associated groups',
                                examples: [[0, 1, 2]],
                              })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      parameters: z
                        .object({
                          partial: z
                            .boolean()
                            .meta({
                              description:
                                'Whether partial matching was requested. Note that partial matching may not find complex regex entries.',
                              examples: [false],
                            })
                            .exactOptional(),
                          N: z
                            .int()
                            .meta({
                              description: 'Maximum number of results to be returned (per type)',
                              examples: [20],
                            })
                            .exactOptional(),
                          domain: z
                            .string()
                            .meta({
                              description: '(Part of) domain to be searched for',
                              examples: ['doubleclick.net'],
                            })
                            .exactOptional(),
                          debug: z
                            .boolean()
                            .meta({
                              description: 'Whether debug information was requested',
                              examples: [false],
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      results: z
                        .object({
                          domains: z
                            .object({
                              exact: z
                                .int()
                                .meta({
                                  description: 'Number of exactly matching domains',
                                  examples: [1],
                                })
                                .exactOptional(),
                              regex: z
                                .int()
                                .meta({
                                  description: 'Number of regex matching domains',
                                  examples: [2],
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          gravity: z
                            .object({
                              allow: z
                                .int()
                                .meta({
                                  description: 'Number of allow matches (antigravity)',
                                  examples: [0],
                                })
                                .exactOptional(),
                              block: z
                                .int()
                                .meta({
                                  description: 'Number of block matches (gravity)',
                                  examples: [1],
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          total: z
                            .int()
                            .meta({ description: 'Total number of matches', examples: [4] })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ),
            ),
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(
              z.intersection(
                z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'param',
    z.object({
      domain: z
        .string()
        .default('')
        .meta({ examples: ['doubleclick.net'] }),
    }),
  ),
  validator(
    'query',
    z.object({
      partial: z
        .stringbool()
        .default(false)
        .meta({ examples: [false] })
        .exactOptional(),
      N: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(20)
        .meta({ examples: [20] })
        .exactOptional(),
      debug: z
        .stringbool()
        .default(false)
        .meta({ examples: [false] })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
