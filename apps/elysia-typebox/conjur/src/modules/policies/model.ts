import { t, type UnwrapSchema } from 'elysia'

export const PoliciesModel = {
  replacePolicyParams: t.Object({
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
    identifier: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'prod%2Faws%2Fdb-password',
      description:
        'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    }),
  }),
  replacePolicyHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  replacePolicyResponse201: t.Object(
    { created_roles: t.Optional(t.Object({})), version: t.Optional(t.Number()) },
    {
      example: {
        created_roles: {
          'myorg:host:database/db-host': {
            id: 'myorg:host:database/db-host',
            api_key: '309yzpa1n5kp932waxw6d37x4hew2x8ve8w11m8xn92acfy672m929en',
          },
        },
        version: 1,
      },
    },
  ),
  loadPolicyParams: t.Object({
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
    identifier: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'prod%2Faws%2Fdb-password',
      description:
        'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    }),
  }),
  loadPolicyHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  updatePolicyParams: t.Object({
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
    identifier: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'prod%2Faws%2Fdb-password',
      description:
        'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    }),
  }),
  updatePolicyHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
} as const

export type PoliciesModel = {
  [k in keyof typeof PoliciesModel]: UnwrapSchema<(typeof PoliciesModel)[k]>
}
