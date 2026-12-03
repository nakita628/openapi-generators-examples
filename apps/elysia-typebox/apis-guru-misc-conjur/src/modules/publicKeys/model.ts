import { t, type UnwrapSchema } from 'elysia'

export const PublicKeysModel = {
  showPublicKeysParams: t.Object({
    account: t.String({ minLength: 1, example: 'default', description: 'Conjur account name' }),
    kind: t.String({ minLength: 1, example: 'variable' }),
    identifier: t.String({
      minLength: 1,
      example: 'prod%2Faws%2Fdb-password',
      description:
        'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    }),
  }),
  showPublicKeysHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
  }),
} as const

export type PublicKeysModel = {
  [k in keyof typeof PublicKeysModel]: UnwrapSchema<(typeof PublicKeysModel)[k]>
}
