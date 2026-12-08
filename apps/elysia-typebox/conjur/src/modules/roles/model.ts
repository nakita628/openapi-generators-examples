import { t, type UnwrapSchema } from 'elysia'

export const RolesModel = {
  showRoleParams: t.Object({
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
  showRoleQuery: t.Object({
    all: t.Optional(t.String()),
    memberships: t.Optional(t.String()),
    members: t.Optional(t.String()),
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
    search: t.Optional(t.String({ minLength: 1, example: 'user' })),
    graph: t.Optional(t.String({ example: '' })),
  }),
  showRoleHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  showRoleResponse200: t.Object(
    {},
    {
      example: { created_at: '2020-12-31:12:34:56.789+00:00', id: 'myorg:user:admin', members: [] },
    },
  ),
  addMemberToRoleParams: t.Object({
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
  addMemberToRoleQuery: t.Object({
    members: t.String(),
    member: t.String({
      pattern: '^[^ ]+$',
      minLength: 1,
      description:
        '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    }),
  }),
  addMemberToRoleHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  removeMemberFromRoleParams: t.Object({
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
  removeMemberFromRoleQuery: t.Object({
    members: t.String(),
    member: t.String({
      pattern: '^[^ ]+$',
      minLength: 1,
      description:
        '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    }),
  }),
  removeMemberFromRoleHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
} as const

export type RolesModel = { [k in keyof typeof RolesModel]: UnwrapSchema<(typeof RolesModel)[k]> }
