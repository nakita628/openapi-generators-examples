import { type } from 'arktype'

export const AccountNameSchema = type('string')
  .and(/^[^ :]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('Conjur account name')

export type AccountNameSchema = typeof AccountNameSchema.infer

export const CountSchema = type('boolean').describe('Return only the count of results')

export type CountSchema = typeof CountSchema.infer

export const KindSchema = type(
  "'variable' | 'policy' | 'user' | 'role' | 'host' | 'host_factory' | 'group' | 'layer'",
)

export type KindSchema = typeof KindSchema.infer

export const LimitSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
).describe('Return no more than this number of results')

export type LimitSchema = typeof LimitSchema.infer

export const OffsetSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
).describe('Skips this many items before returning the rest')

export type OffsetSchema = typeof OffsetSchema.infer

export const ResourceIDSchema = type('string')
  .and(/^[^ :]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe(
    'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  )

export type ResourceIDSchema = typeof ResourceIDSchema.infer

export const ResourceVersionSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 | null',
).describe('Version of the resource (Conjur keeps the last 20 versions of a secret)')

export type ResourceVersionSchema = typeof ResourceVersionSchema.infer

export const RoleTypeSchema = type('string')
  .and(/^[^ ]+$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe(
    '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  )

export type RoleTypeSchema = typeof RoleTypeSchema.infer
