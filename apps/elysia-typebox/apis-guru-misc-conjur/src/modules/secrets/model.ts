import { t, type UnwrapSchema } from 'elysia'

export const SecretsModel = {
  getSecretsQuery: t.Object({
    variable_ids: t.String({
      example: 'myorg:variable:secret1,myorg:variable:secret1',
      description:
        'Comma-delimited, URL-encoded resource identifiers.\n\n##### Resources IDs encoding:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    }),
  }),
  getSecretsHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
    'accept-encoding': t.Optional(t.Literal('base64')),
  }),
  getSecretsResponse200: t.Object(
    {},
    {
      example: {
        'myorg:variable:secret1': 'secret1Value',
        'myorg:variable:secret2': 'secret2Value',
      },
    },
  ),
  getSecretsResponse406: t.Object({}),
  getSecretParams: t.Object({
    account: t.String({ minLength: 1, example: 'default', description: 'Conjur account name' }),
    kind: t.String({ minLength: 1, example: 'variable' }),
    identifier: t.String({
      minLength: 1,
      example: 'prod%2Faws%2Fdb-password',
      description:
        'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    }),
  }),
  getSecretQuery: t.Object({
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'Version of the resource (Conjur keeps the last 20 versions of a secret)',
      }),
    ),
  }),
  getSecretHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
  }),
  createSecretParams: t.Object({
    account: t.String({ minLength: 1, example: 'default', description: 'Conjur account name' }),
    kind: t.String({ minLength: 1, example: 'variable' }),
    identifier: t.String({
      minLength: 1,
      example: 'prod%2Faws%2Fdb-password',
      description:
        'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    }),
  }),
  createSecretQuery: t.Object({ expirations: t.Optional(t.String()) }),
  createSecretHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
  }),
  createSecretBody: t.String(),
} as const

export type SecretsModel = {
  [k in keyof typeof SecretsModel]: UnwrapSchema<(typeof SecretsModel)[k]>
}
