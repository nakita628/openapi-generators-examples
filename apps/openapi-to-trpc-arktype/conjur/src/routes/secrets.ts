import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountNameSchema,
  KindSchema,
  ResourceIDSchema,
  ResourceVersionSchema,
} from '../components'

const t = initTRPC.create()

export const secretsRouter = t.router({
  getSecretsAccountKindIdentifier: t.procedure
    .input(
      type({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        'version?': ResourceVersionSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSecretsAccountKindIdentifier: t.procedure
    .input(
      type({
        account: AccountNameSchema,
        kind: KindSchema,
        identifier: ResourceIDSchema,
        'expirations?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSecrets: t.procedure
    .input(
      type({
        variable_ids: type('string').describe(
          'Comma-delimited, URL-encoded resource identifiers.\n\n##### Resources IDs encoding:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
        ),
      }),
    )
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
