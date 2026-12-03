import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type(
                type({
                  'search?': type({
                    'domains?': type(
                      type({
                        'domain?': 'string',
                        'comment?': type('string | null').describe('Optional comment'),
                        'enabled?': type('boolean').describe('Whether this entry is enabled'),
                        'type?': type("'allow' | 'deny'").describe('String specifying domain type'),
                        'kind?': type("'exact' | 'regex'").describe(
                          'String specifying domain kind',
                        ),
                        'id?': type('number.integer').describe('Database ID'),
                        'date_added?': type('number.integer').describe(
                          'Unix timestamp of addition',
                        ),
                        'date_modified?': type('number.integer').describe(
                          'Unix timestamp of last modification',
                        ),
                        'groups?': type('number.integer[]').describe(
                          'Array of IDs corresponding to associated groups',
                        ),
                      }),
                    ).array(),
                    'gravity?': type(
                      type({
                        'domain?': 'string',
                        'address?': type('string').describe(
                          'Address of the list this domain was found on',
                        ),
                        'comment?': type('string | null').describe('Optional comment of the list'),
                        'enabled?': type('boolean').describe('Whether this list is enabled'),
                        'id?': type('number.integer').describe(
                          'Database ID of the associated list',
                        ),
                        'type?': type("'allow' | 'block'").describe('String specifying list type'),
                        'date_added?': type('number.integer').describe(
                          'Unix timestamp of list addition',
                        ),
                        'date_modified?': type('number.integer').describe(
                          'Unix timestamp of last list modification',
                        ),
                        'date_updated?': type('number.integer').describe(
                          'Unix timestamp of last local update of this list',
                        ),
                        'number?': type('number.integer').describe('Number of entries in the list'),
                        'invalid_domains?': type('number.integer').describe(
                          'Number of invalid domains in the list',
                        ),
                        'abp_entries?': type('number.integer').describe(
                          'Number of ABP entries in the list',
                        ),
                        'status?': type('number.integer').describe('Status of the list'),
                        'groups?': type('number.integer[]').describe(
                          'Array of IDs corresponding to associated groups',
                        ),
                      }),
                    ).array(),
                    'parameters?': type({
                      'partial?': type('boolean').describe(
                        'Whether partial matching was requested. Note that partial matching may not find complex regex entries.',
                      ),
                      'N?': type('number.integer').describe(
                        'Maximum number of results to be returned (per type)',
                      ),
                      'domain?': type('string').describe('(Part of) domain to be searched for'),
                      'debug?': type('boolean').describe('Whether debug information was requested'),
                    }),
                    'results?': type({
                      'domains?': type({
                        'exact?': type('number.integer').describe(
                          'Number of exactly matching domains',
                        ),
                        'regex?': type('number.integer').describe(
                          'Number of regex matching domains',
                        ),
                      }),
                      'gravity?': type({
                        'allow?': type('number.integer').describe(
                          'Number of allow matches (antigravity)',
                        ),
                        'block?': type('number.integer').describe(
                          'Number of block matches (gravity)',
                        ),
                      }),
                      'total?': type('number.integer').describe('Total number of matches'),
                    }),
                  }),
                }),
              ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
            ),
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(
              type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ),
            ),
          },
        },
      },
    },
  }),
  validator('param', type({ domain: 'string' })),
  validator(
    'query',
    type({
      'partial?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'N?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
