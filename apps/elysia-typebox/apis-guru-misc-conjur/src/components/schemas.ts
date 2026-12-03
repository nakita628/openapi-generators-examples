import { t } from 'elysia'

export const AccountNameSchema = t.String({
  minLength: 1,
  example: 'default',
  description: 'Conjur account name',
})

export const CountSchema = t.Boolean({
  example: true,
  description: 'Return only the count of results',
})

export const KindSchema = t.String({ minLength: 1, example: 'variable' })

export const LimitSchema = t.Integer({
  maximum: 9007199254740991,
  example: 10,
  description: 'Return no more than this number of results',
})

export const OffsetSchema = t.Integer({
  maximum: 9007199254740991,
  example: 20,
  description: 'Skips this many items before returning the rest',
})

export const ResourceIDSchema = t.String({
  minLength: 1,
  example: 'prod%2Faws%2Fdb-password',
  description:
    'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
})

export const ResourceVersionSchema = t.Integer({
  maximum: 9007199254740991,
  example: 1,
  description: 'Version of the resource (Conjur keeps the last 20 versions of a secret)',
})

export const RoleTypeSchema = t.String({
  minLength: 1,
  description:
    '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
})
