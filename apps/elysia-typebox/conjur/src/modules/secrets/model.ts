import { t, type UnwrapSchema } from 'elysia'

export const SecretsModel = {
  getSecretParams: t.Object({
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
  getSecretQuery: t.Object({
    version: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: 1,
                maximum: 2147483647,
                example: 1,
                description:
                  'Version of the resource (Conjur keeps the last 20 versions of a secret)',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  getSecretHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  createSecretParams: t.Object({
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
  createSecretQuery: t.Object({ expirations: t.Optional(t.String()) }),
  createSecretHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  createSecretBody: t.String(),
  getSecretsQuery: t.Object({
    variable_ids: t.String({
      example: 'myorg:variable:secret1,myorg:variable:secret1',
      description:
        'Comma-delimited, URL-encoded resource identifiers.\n\n##### Resources IDs encoding:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    }),
  }),
  getSecretsHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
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
} as const

export type SecretsModel = {
  [k in keyof typeof SecretsModel]: UnwrapSchema<(typeof SecretsModel)[k]>
}
