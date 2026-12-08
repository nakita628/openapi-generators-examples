import { t, type UnwrapSchema } from 'elysia'

export const PublicKeysModel = {
  showPublicKeysParams: t.Object({
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
    kind: t.UnionEnum(
      ['variable', 'policy', 'user', 'role', 'host', 'host_factory', 'group', 'layer'],
      { example: 'user', default: undefined },
    ),
    identifier: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'admin',
      description:
        'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    }),
  }),
  showPublicKeysHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
} as const

export type PublicKeysModel = {
  [k in keyof typeof PublicKeysModel]: UnwrapSchema<(typeof PublicKeysModel)[k]>
}
