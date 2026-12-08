import { t, type UnwrapSchema } from 'elysia'

export const ResourcesModel = {
  showResourcesForAllAccountsQuery: t.Object({
    account: t.Optional(
      t.String({
        pattern: '^[^ :]+$',
        minLength: 1,
        example: 'default',
        description: 'Conjur account name',
      }),
    ),
    kind: t.Optional(
      t.UnionEnum(
        ['variable', 'policy', 'user', 'role', 'host', 'host_factory', 'group', 'layer'],
        { example: 'variable', default: undefined },
      ),
    ),
    search: t.Optional(
      t.String({
        minLength: 1,
        example: 'password',
        description: 'Only returns results that contain this string value',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 20,
        description: 'Skips this many items before returning the rest',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 10,
        description: 'Return no more than this number of results',
      }),
    ),
    count: t.Optional(
      t.Boolean({ example: true, description: 'Return only the count of results' }),
    ),
    role: t.Optional(
      t.String({
        pattern: '^[^ ]+$',
        minLength: 1,
        description:
          '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
      }),
    ),
    acting_as: t.Optional(
      t.String({
        pattern: '^[^ ]+$',
        minLength: 1,
        description:
          '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
      }),
    ),
  }),
  showResourcesForAllAccountsHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  showResourcesForAllAccountsResponse200: t.Union([
    t.Array(t.Unknown(), {
      example: [
        {
          annotations: [],
          created_at: '2021-03-23T16:37:14.455+00:00',
          id: 'dev:policy:conjur/authn-ldap/test',
          owner: 'dev:user:admin',
          permissions: [],
          policy: 'dev:policy:root',
          policy_versions: [],
        },
      ],
    }),
    t.Object({}, { example: { count: 10 } }),
  ]),
  showResourcesForAccountParams: t.Object({
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
  }),
  showResourcesForAccountQuery: t.Object({
    kind: t.Optional(
      t.UnionEnum(
        ['variable', 'policy', 'user', 'role', 'host', 'host_factory', 'group', 'layer'],
        { example: 'variable', default: undefined },
      ),
    ),
    search: t.Optional(t.Unknown()),
    offset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 20,
        description: 'Skips this many items before returning the rest',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 10,
        description: 'Return no more than this number of results',
      }),
    ),
    count: t.Optional(
      t.Boolean({ example: true, description: 'Return only the count of results' }),
    ),
    role: t.Optional(
      t.String({
        pattern: '^[^ ]+$',
        minLength: 1,
        description:
          '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
      }),
    ),
    acting_as: t.Optional(
      t.String({
        pattern: '^[^ ]+$',
        minLength: 1,
        description:
          '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
      }),
    ),
  }),
  showResourcesForAccountHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  showResourcesForKindParams: t.Object({
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
    kind: t.UnionEnum(
      ['variable', 'policy', 'user', 'role', 'host', 'host_factory', 'group', 'layer'],
      { example: 'variable', default: undefined },
    ),
  }),
  showResourcesForKindQuery: t.Object({
    search: t.Optional(t.Unknown()),
    offset: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 20,
        description: 'Skips this many items before returning the rest',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        example: 10,
        description: 'Return no more than this number of results',
      }),
    ),
    count: t.Optional(
      t.Boolean({ example: true, description: 'Return only the count of results' }),
    ),
    role: t.Optional(
      t.String({
        pattern: '^[^ ]+$',
        minLength: 1,
        description:
          '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
      }),
    ),
    acting_as: t.Optional(
      t.String({
        pattern: '^[^ ]+$',
        minLength: 1,
        description:
          '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
      }),
    ),
  }),
  showResourcesForKindHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  showResourceParams: t.Object({
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
    kind: t.UnionEnum(
      ['variable', 'policy', 'user', 'role', 'host', 'host_factory', 'group', 'layer'],
      { example: 'variable', default: undefined },
    ),
    identifier: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'prod%2Faws%2Fdb-password',
      description:
        'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    }),
  }),
  showResourceQuery: t.Object({
    permitted_roles: t.Optional(t.Boolean({ example: true })),
    privilege: t.Optional(
      t.String({
        minLength: 1,
        example: 'execute',
        description: 'Denotes a type of permission allowed on a resource',
      }),
    ),
    check: t.Optional(
      t.Boolean({
        example: true,
        description: 'Checks whether a role has a privilege on a resource.',
      }),
    ),
    role: t.Optional(
      t.String({
        pattern: '^[^ ]+$',
        minLength: 1,
        description:
          '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
      }),
    ),
  }),
  showResourceHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  showResourceResponse200: t.Object(
    {
      created_at: t.Optional(t.String()),
      id: t.Optional(t.String()),
      owner: t.Optional(t.String()),
      permissions: t.Optional(
        t.Array(
          t.Object({
            privilege: t.Optional(t.String()),
            role: t.Optional(t.String()),
            policy: t.Optional(t.String()),
          }),
        ),
      ),
      policy: t.Optional(t.String()),
      annotations: t.Optional(
        t.Array(
          t.Object(
            {
              name: t.Optional(t.String()),
              value: t.Optional(t.String()),
              policy: t.Optional(t.String()),
            },
            {
              example: {
                name: 'purpose',
                value: 'demonstrate storing & fetching secrets using Conjur',
                policy: 'myConjurAccount:policy:root',
              },
            },
          ),
        ),
      ),
      secrets: t.Optional(
        t.Array(t.Object({ version: t.Optional(t.Number()), expires_at: t.Optional(t.String()) })),
      ),
      restricted_to: t.Optional(t.Array(t.String())),
      policy_versions: t.Optional(
        t.Array(
          t.Object(
            {
              version: t.Optional(t.Number()),
              created_at: t.Optional(t.String()),
              policy_text: t.Optional(t.String()),
              policy_sha256: t.Optional(t.String()),
              finished_at: t.Optional(t.String()),
              client_ip: t.Optional(t.Union([t.String(), t.Null()])),
              id: t.Optional(t.String()),
              role: t.Optional(t.String()),
            },
            {
              example: {
                client_ip: '172.19.0.6',
                created_at: '2021-03-23T16:37:09.250+00:00',
                finished_at: '2021-03-23T16:37:09.435+00:00',
                id: 'dev:policy:root',
                policy_sha256: '73d7b43ab17d69d163dedfaac88ec02a9c18ed8675abe4fe5643cd33470baf86',
                policy_text: '- !variable one/password\n- !variable testSecret\n',
                role: 'dev:user:admin',
                version: 15,
              },
            },
          ),
        ),
      ),
    },
    {
      example: {
        annotations: [],
        created_at: '2021-03-23T16:37:14.455+00:00',
        id: 'dev:policy:conjur/authn-ldap/test',
        owner: 'dev:user:admin',
        permissions: [],
        policy: 'dev:policy:root',
        policy_versions: [],
      },
    },
  ),
} as const

export type ResourcesModel = {
  [k in keyof typeof ResourcesModel]: UnwrapSchema<(typeof ResourcesModel)[k]>
}
