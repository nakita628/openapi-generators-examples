import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  get_searchParams: t.Object({ domain: t.String({ example: 'doubleclick.net', default: '' }) }),
  get_searchQuery: t.Object({
    partial: t.Optional(t.Boolean({ example: false, default: false })),
    N: t.Optional(t.Integer({ maximum: 9007199254740991, example: 20, default: 20 })),
    debug: t.Optional(t.Boolean({ example: false, default: false })),
  }),
  get_searchResponse200: t.Intersect([
    t.Object({
      search: t.Optional(
        t.Object({
          domains: t.Optional(
            t.Array(
              t.Object({
                domain: t.Optional(t.String({ example: 'blockeddomain.com' })),
                comment: t.Optional(
                  t.Union([
                    t.String({
                      example: 'I needed to block this because of XYZ',
                      description: 'Optional comment',
                    }),
                    t.Null(),
                  ]),
                ),
                enabled: t.Optional(
                  t.Boolean({ example: true, description: 'Whether this entry is enabled' }),
                ),
                type: t.Optional(
                  t.UnionEnum(['allow', 'deny'], {
                    example: 'allow',
                    description: 'String specifying domain type',
                    default: undefined,
                  }),
                ),
                kind: t.Optional(
                  t.UnionEnum(['exact', 'regex'], {
                    example: 'exact',
                    description: 'String specifying domain kind',
                    default: undefined,
                  }),
                ),
                id: t.Optional(
                  t.Integer({ maximum: 9007199254740991, example: 7, description: 'Database ID' }),
                ),
                date_added: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 1664624500,
                    description: 'Unix timestamp of addition',
                  }),
                ),
                date_modified: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 1664624500,
                    description: 'Unix timestamp of last modification',
                  }),
                ),
                groups: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    example: [0, 1, 2],
                    description: 'Array of IDs corresponding to associated groups',
                  }),
                ),
              }),
            ),
          ),
          gravity: t.Optional(
            t.Array(
              t.Object({
                domain: t.Optional(t.String({ example: 'doubleclick.net' })),
                address: t.Optional(
                  t.String({
                    example: 'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts',
                    description: 'Address of the list this domain was found on',
                  }),
                ),
                comment: t.Optional(
                  t.Union([
                    t.String({
                      example: 'I needed to block this because of XYZ',
                      description: 'Optional comment of the list',
                    }),
                    t.Null(),
                  ]),
                ),
                enabled: t.Optional(
                  t.Boolean({ example: true, description: 'Whether this list is enabled' }),
                ),
                id: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Database ID of the associated list',
                  }),
                ),
                type: t.Optional(
                  t.UnionEnum(['allow', 'block'], {
                    description: 'String specifying list type',
                    default: undefined,
                  }),
                ),
                date_added: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 1664624500,
                    description: 'Unix timestamp of list addition',
                  }),
                ),
                date_modified: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 1664624500,
                    description: 'Unix timestamp of last list modification',
                  }),
                ),
                date_updated: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 1664624500,
                    description: 'Unix timestamp of last local update of this list',
                  }),
                ),
                number: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 7,
                    description: 'Number of entries in the list',
                  }),
                ),
                invalid_domains: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of invalid domains in the list',
                  }),
                ),
                abp_entries: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'Number of ABP entries in the list',
                  }),
                ),
                status: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    example: 1,
                    description: 'Status of the list',
                  }),
                ),
                groups: t.Optional(
                  t.Array(t.Integer({ maximum: 9007199254740991 }), {
                    example: [0, 1, 2],
                    description: 'Array of IDs corresponding to associated groups',
                  }),
                ),
              }),
            ),
          ),
          parameters: t.Optional(
            t.Object({
              partial: t.Optional(
                t.Boolean({
                  example: false,
                  description:
                    'Whether partial matching was requested. Note that partial matching may not find complex regex entries.',
                }),
              ),
              N: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 20,
                  description: 'Maximum number of results to be returned (per type)',
                }),
              ),
              domain: t.Optional(
                t.String({
                  example: 'doubleclick.net',
                  description: '(Part of) domain to be searched for',
                }),
              ),
              debug: t.Optional(
                t.Boolean({
                  example: false,
                  description: 'Whether debug information was requested',
                }),
              ),
            }),
          ),
          results: t.Optional(
            t.Object({
              domains: t.Optional(
                t.Object({
                  exact: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 1,
                      description: 'Number of exactly matching domains',
                    }),
                  ),
                  regex: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 2,
                      description: 'Number of regex matching domains',
                    }),
                  ),
                }),
              ),
              gravity: t.Optional(
                t.Object({
                  allow: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 0,
                      description: 'Number of allow matches (antigravity)',
                    }),
                  ),
                  block: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 1,
                      description: 'Number of block matches (gravity)',
                    }),
                  ),
                }),
              ),
              total: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 4,
                  description: 'Total number of matches',
                }),
              ),
            }),
          ),
        }),
      ),
    }),
    t.Unknown(),
  ]),
  get_searchResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
