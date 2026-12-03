import { t, type UnwrapSchema } from 'elysia'

export const DomainsModel = {
  get_domainParams: t.Object({ domain: t.String() }),
  replace_domainParams: t.Object({ domain: t.String() }),
  replace_domainBody: t.Intersect([
    t.Intersect([
      t.Object({
        type: t.Optional(
          t.UnionEnum(['allow', 'deny'], {
            example: 'allow',
            description: 'String specifying domain type',
            default: undefined,
          }),
        ),
      }),
      t.Object({
        kind: t.Optional(
          t.UnionEnum(['exact', 'regex'], {
            example: 'exact',
            description: 'String specifying domain kind',
            default: undefined,
          }),
        ),
      }),
      t.Unknown(),
      t.Unknown(),
      t.Unknown(),
    ]),
    t.Unknown(),
  ]),
  replace_domainResponse200: t.Intersect([t.Unknown(), t.Unknown(), t.Unknown()]),
  replace_domainResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  replace_domainResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_domainParams: t.Object({ domain: t.String() }),
  delete_domainResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_domainResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_domainResponse404: t.Unknown(),
  get_type_kind_domainsParams: t.Object({
    kind: t.UnionEnum(['exact', 'regex'], { default: undefined }),
  }),
  add_domainParams: t.Object({ kind: t.UnionEnum(['exact', 'regex'], { default: undefined }) }),
  add_domainBody: t.Intersect([
    t.Object({
      domain: t.Optional(
        t.Union([
          t.String({ example: 'testdomain.com', description: 'Domain' }),
          t.Array(t.String(), {
            example: ['testdomain.com', 'otherdomain.de'],
            description: 'array of domains',
          }),
        ]),
      ),
    }),
    t.Object({
      comment: t.Optional(
        t.Union([
          t.String({
            example: 'Some comment describing this domain',
            description: 'User-provided free-text comment for this domain',
            default: null,
          }),
          t.Null(),
        ]),
      ),
    }),
    t.Object({
      groups: t.Optional(
        t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'Array of group IDs' }),
      ),
    }),
    t.Object({
      enabled: t.Optional(t.Boolean({ description: 'Status of domain', default: true })),
    }),
  ]),
  add_domainResponse201: t.Intersect([
    t.Object({
      domains: t.Optional(
        t.Array(
          t.Intersect([
            t.Object({ domain: t.Optional(t.Unknown()) }),
            t.Object({
              unicode: t.Optional(
                t.String({
                  example: 'äbc.com',
                  description:
                    'Unicode domain (may be different from `domain` if punycode-encoding is used)',
                }),
              ),
            }),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Unknown(),
            t.Object({
              id: t.ReadonlyOptional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Database ID',
                  readOnly: true,
                }),
              ),
              date_added: t.ReadonlyOptional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Unix timestamp of domain addition',
                  readOnly: true,
                }),
              ),
              date_modified: t.ReadonlyOptional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Unix timestamp of last domain modification',
                  readOnly: true,
                }),
              ),
            }),
          ]),
          { description: 'Array of domains' },
        ),
      ),
    }),
    t.Object({
      processed: t.Optional(
        t.Union([
          t.Object(
            {
              success: t.Optional(
                t.Array(
                  t.Object({
                    item: t.Optional(
                      t.String({ description: 'Domain that was added to the database' }),
                    ),
                  }),
                  {
                    description: 'Array of domains that were successfully added to the database.\n',
                  },
                ),
              ),
              errors: t.Optional(
                t.Array(
                  t.Object({
                    item: t.Optional(
                      t.String({ description: 'Domain that could not be added to the database' }),
                    ),
                    error: t.Optional(t.String({ description: 'Error message' })),
                  }),
                  { description: 'Array of errors that occurred during processing.\n' },
                ),
              ),
            },
            {
              example: {
                success: [{ item: 'example.com' }, { item: 'example3.com' }],
                errors: [{ item: 'example2.com', error: 'The item is already present' }],
              },
              description:
                'Object containing the number of domains that were successfully\nadded to the database and the number of domains that could not be\nadded to the database.\n',
            },
          ),
          t.Null(),
        ]),
      ),
    }),
    t.Unknown(),
  ]),
  add_domainResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  add_domainResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_type_domainsParams: t.Object({
    type: t.UnionEnum(['allow', 'deny'], { default: undefined }),
  }),
} as const

export type DomainsModel = {
  [k in keyof typeof DomainsModel]: UnwrapSchema<(typeof DomainsModel)[k]>
}
