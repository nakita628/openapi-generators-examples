import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateRelationshipBodySchema,
  RelationshipPatchSchema,
  RelationshipSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  putAdminRelationTuples: t.procedure
    .input(CreateRelationshipBodySchema)
    .output(RelationshipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminRelationTuples: t.procedure
    .input(
      type({
        'namespace?': 'string',
        'object?': 'string',
        'relation?': 'string',
        'subject_id?': 'string',
        'subject_set.namespace?': 'string',
        'subject_set.object?': 'string',
        'subject_set.relation?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAdminRelationTuples: t.procedure
    .input(type(RelationshipPatchSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
