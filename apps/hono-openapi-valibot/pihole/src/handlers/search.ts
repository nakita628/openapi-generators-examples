import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.intersect([
                v.partial(
                  v.object({
                    search: v.partial(
                      v.object({
                        domains: v.array(
                          v.partial(
                            v.object({
                              domain: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['blockeddomain.com'] }),
                              ),
                              comment: v.pipe(
                                v.nullable(v.string()),
                                v.description('Optional comment'),
                                v.metadata({ examples: ['I needed to block this because of XYZ'] }),
                              ),
                              enabled: v.pipe(
                                v.boolean(),
                                v.description('Whether this entry is enabled'),
                                v.metadata({ examples: [true] }),
                              ),
                              type: v.pipe(
                                v.picklist(['allow', 'deny']),
                                v.description('String specifying domain type'),
                                v.metadata({ examples: ['allow'] }),
                              ),
                              kind: v.pipe(
                                v.picklist(['exact', 'regex']),
                                v.description('String specifying domain kind'),
                                v.metadata({ examples: ['exact'] }),
                              ),
                              id: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Database ID'),
                                v.metadata({ examples: [7] }),
                              ),
                              date_added: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Unix timestamp of addition'),
                                v.metadata({ examples: [1664624500] }),
                              ),
                              date_modified: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Unix timestamp of last modification'),
                                v.metadata({ examples: [1664624500] }),
                              ),
                              groups: v.pipe(
                                v.array(v.pipe(v.number(), v.integer())),
                                v.description('Array of IDs corresponding to associated groups'),
                                v.metadata({ examples: [[0, 1, 2]] }),
                              ),
                            }),
                          ),
                        ),
                        gravity: v.array(
                          v.partial(
                            v.object({
                              domain: v.pipe(
                                v.string(),
                                v.metadata({ examples: ['doubleclick.net'] }),
                              ),
                              address: v.pipe(
                                v.string(),
                                v.description('Address of the list this domain was found on'),
                                v.metadata({
                                  examples: [
                                    'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts',
                                  ],
                                }),
                              ),
                              comment: v.pipe(
                                v.nullable(v.string()),
                                v.description('Optional comment of the list'),
                                v.metadata({ examples: ['I needed to block this because of XYZ'] }),
                              ),
                              enabled: v.pipe(
                                v.boolean(),
                                v.description('Whether this list is enabled'),
                                v.metadata({ examples: [true] }),
                              ),
                              id: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Database ID of the associated list'),
                                v.metadata({ examples: [0] }),
                              ),
                              type: v.pipe(
                                v.picklist(['allow', 'block']),
                                v.description('String specifying list type'),
                              ),
                              date_added: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Unix timestamp of list addition'),
                                v.metadata({ examples: [1664624500] }),
                              ),
                              date_modified: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Unix timestamp of last list modification'),
                                v.metadata({ examples: [1664624500] }),
                              ),
                              date_updated: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Unix timestamp of last local update of this list'),
                                v.metadata({ examples: [1664624500] }),
                              ),
                              number: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Number of entries in the list'),
                                v.metadata({ examples: [7] }),
                              ),
                              invalid_domains: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Number of invalid domains in the list'),
                                v.metadata({ examples: [0] }),
                              ),
                              abp_entries: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Number of ABP entries in the list'),
                                v.metadata({ examples: [0] }),
                              ),
                              status: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Status of the list'),
                                v.metadata({ examples: [1] }),
                              ),
                              groups: v.pipe(
                                v.array(v.pipe(v.number(), v.integer())),
                                v.description('Array of IDs corresponding to associated groups'),
                                v.metadata({ examples: [[0, 1, 2]] }),
                              ),
                            }),
                          ),
                        ),
                        parameters: v.partial(
                          v.object({
                            partial: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether partial matching was requested. Note that partial matching may not find complex regex entries.',
                              ),
                              v.metadata({ examples: [false] }),
                            ),
                            N: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Maximum number of results to be returned (per type)'),
                              v.metadata({ examples: [20] }),
                            ),
                            domain: v.pipe(
                              v.string(),
                              v.description('(Part of) domain to be searched for'),
                              v.metadata({ examples: ['doubleclick.net'] }),
                            ),
                            debug: v.pipe(
                              v.boolean(),
                              v.description('Whether debug information was requested'),
                              v.metadata({ examples: [false] }),
                            ),
                          }),
                        ),
                        results: v.partial(
                          v.object({
                            domains: v.partial(
                              v.object({
                                exact: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of exactly matching domains'),
                                  v.metadata({ examples: [1] }),
                                ),
                                regex: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of regex matching domains'),
                                  v.metadata({ examples: [2] }),
                                ),
                              }),
                            ),
                            gravity: v.partial(
                              v.object({
                                allow: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of allow matches (antigravity)'),
                                  v.metadata({ examples: [0] }),
                                ),
                                block: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('Number of block matches (gravity)'),
                                  v.metadata({ examples: [1] }),
                                ),
                              }),
                            ),
                            total: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Total number of matches'),
                              v.metadata({ examples: [4] }),
                            ),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ]),
            ),
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([
                v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ]),
            ),
          },
        },
      },
    },
  }),
  validator(
    'param',
    v.object({
      domain: v.pipe(v.optional(v.string(), ''), v.metadata({ examples: ['doubleclick.net'] })),
    }),
  ),
  validator(
    'query',
    v.object({
      partial: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.metadata({ examples: [false] }),
      ),
      N: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '20',
        ),
        v.metadata({ examples: [20], default: 20 }),
      ),
      debug: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
