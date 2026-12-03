import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object({
                    search: Type.Optional(
                      Type.Object({
                        domains: Type.Optional(
                          Type.Array(
                            Type.Object({
                              domain: Type.Optional(
                                Type.String({ examples: ['blockeddomain.com'] }),
                              ),
                              comment: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'Optional comment',
                                    examples: ['I needed to block this because of XYZ'],
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              enabled: Type.Optional(
                                Type.Boolean({
                                  description: 'Whether this entry is enabled',
                                  examples: [true],
                                }),
                              ),
                              type: Type.Optional(
                                Type.Union([Type.Literal('allow'), Type.Literal('deny')], {
                                  description: 'String specifying domain type',
                                  examples: ['allow'],
                                }),
                              ),
                              kind: Type.Optional(
                                Type.Union([Type.Literal('exact'), Type.Literal('regex')], {
                                  description: 'String specifying domain kind',
                                  examples: ['exact'],
                                }),
                              ),
                              id: Type.Optional(
                                Type.Integer({ description: 'Database ID', examples: [7] }),
                              ),
                              date_added: Type.Optional(
                                Type.Integer({
                                  description: 'Unix timestamp of addition',
                                  examples: [1664624500],
                                }),
                              ),
                              date_modified: Type.Optional(
                                Type.Integer({
                                  description: 'Unix timestamp of last modification',
                                  examples: [1664624500],
                                }),
                              ),
                              groups: Type.Optional(
                                Type.Array(Type.Integer(), {
                                  description: 'Array of IDs corresponding to associated groups',
                                  examples: [[0, 1, 2]],
                                }),
                              ),
                            }),
                          ),
                        ),
                        gravity: Type.Optional(
                          Type.Array(
                            Type.Object({
                              domain: Type.Optional(Type.String({ examples: ['doubleclick.net'] })),
                              address: Type.Optional(
                                Type.String({
                                  description: 'Address of the list this domain was found on',
                                  examples: [
                                    'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts',
                                  ],
                                }),
                              ),
                              comment: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    description: 'Optional comment of the list',
                                    examples: ['I needed to block this because of XYZ'],
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              enabled: Type.Optional(
                                Type.Boolean({
                                  description: 'Whether this list is enabled',
                                  examples: [true],
                                }),
                              ),
                              id: Type.Optional(
                                Type.Integer({
                                  description: 'Database ID of the associated list',
                                  examples: [0],
                                }),
                              ),
                              type: Type.Optional(
                                Type.Union([Type.Literal('allow'), Type.Literal('block')], {
                                  description: 'String specifying list type',
                                }),
                              ),
                              date_added: Type.Optional(
                                Type.Integer({
                                  description: 'Unix timestamp of list addition',
                                  examples: [1664624500],
                                }),
                              ),
                              date_modified: Type.Optional(
                                Type.Integer({
                                  description: 'Unix timestamp of last list modification',
                                  examples: [1664624500],
                                }),
                              ),
                              date_updated: Type.Optional(
                                Type.Integer({
                                  description: 'Unix timestamp of last local update of this list',
                                  examples: [1664624500],
                                }),
                              ),
                              number: Type.Optional(
                                Type.Integer({
                                  description: 'Number of entries in the list',
                                  examples: [7],
                                }),
                              ),
                              invalid_domains: Type.Optional(
                                Type.Integer({
                                  description: 'Number of invalid domains in the list',
                                  examples: [0],
                                }),
                              ),
                              abp_entries: Type.Optional(
                                Type.Integer({
                                  description: 'Number of ABP entries in the list',
                                  examples: [0],
                                }),
                              ),
                              status: Type.Optional(
                                Type.Integer({ description: 'Status of the list', examples: [1] }),
                              ),
                              groups: Type.Optional(
                                Type.Array(Type.Integer(), {
                                  description: 'Array of IDs corresponding to associated groups',
                                  examples: [[0, 1, 2]],
                                }),
                              ),
                            }),
                          ),
                        ),
                        parameters: Type.Optional(
                          Type.Object({
                            partial: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Whether partial matching was requested. Note that partial matching may not find complex regex entries.',
                                examples: [false],
                              }),
                            ),
                            N: Type.Optional(
                              Type.Integer({
                                description: 'Maximum number of results to be returned (per type)',
                                examples: [20],
                              }),
                            ),
                            domain: Type.Optional(
                              Type.String({
                                description: '(Part of) domain to be searched for',
                                examples: ['doubleclick.net'],
                              }),
                            ),
                            debug: Type.Optional(
                              Type.Boolean({
                                description: 'Whether debug information was requested',
                                examples: [false],
                              }),
                            ),
                          }),
                        ),
                        results: Type.Optional(
                          Type.Object({
                            domains: Type.Optional(
                              Type.Object({
                                exact: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of exactly matching domains',
                                    examples: [1],
                                  }),
                                ),
                                regex: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of regex matching domains',
                                    examples: [2],
                                  }),
                                ),
                              }),
                            ),
                            gravity: Type.Optional(
                              Type.Object({
                                allow: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of allow matches (antigravity)',
                                    examples: [0],
                                  }),
                                ),
                                block: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of block matches (gravity)',
                                    examples: [1],
                                  }),
                                ),
                              }),
                            ),
                            total: Type.Optional(
                              Type.Integer({
                                description: 'Total number of matches',
                                examples: [4],
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                  }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
              toStandardSchemaV1(
                Type.Intersect([
                  Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        domain: Type.Optional(Type.String({ examples: ['doubleclick.net'], default: '' })),
      }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        partial: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        N: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        debug: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
