import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PermissionsChangeSchema, PermissionsListSchema, SecurableTypeSchema } from '../components'

const t = initTRPC.create()

export const permissionsRouter = t.router({
  getPermissionsSecurableTypeFullName: t.procedure
    .input(
      type({ securable_type: SecurableTypeSchema, full_name: 'string', 'principal?': 'string' }),
    )
    .output(PermissionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPermissionsSecurableTypeFullName: t.procedure
    .input(
      type({
        securable_type: SecurableTypeSchema,
        full_name: 'string',
        changes: type(PermissionsChangeSchema)
          .array()
          .describe('Array of permissions change objects.'),
      }),
    )
    .output(PermissionsListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
