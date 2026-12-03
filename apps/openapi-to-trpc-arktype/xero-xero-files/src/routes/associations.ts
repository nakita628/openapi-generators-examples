import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AssociationSchema } from '../components'

const t = initTRPC.create()

export const AssociationsRouter = t.router({
  getAssociationsObjectId: t.procedure
    .input(
      type({
        ObjectId: 'string.uuid',
        'pagesize?': 'number.integer <= 100',
        'page?': 'number.integer >= 1',
        'sort?': "'Name' | 'Size' | 'CreatedDateUtc' | 'AssociationDateUtc'",
        'direction?': "'ASC' | 'DESC'",
      }),
    )
    .output(type(AssociationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssociationsCount: t.procedure
    .input(type({ ObjectIds: 'string.uuid[]' }))
    .output(type({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
