import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionResponsePublicOwnerForwardPagingSchema, PublicOwnerSchema } from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmOwners202609: t.procedure
    .input(
      type({
        'after?': 'string',
        'archived?': 'boolean',
        'email?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CollectionResponsePublicOwnerForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmOwners202609OwnerId: t.procedure
    .input(
      type({
        ownerId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'archived?': 'boolean',
        'idProperty?': "'id' | 'userId'",
      }),
    )
    .output(PublicOwnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
