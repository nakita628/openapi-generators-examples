import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DocReqsRequirementTypeListSchema,
  DocReqsRequirementTypeSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const requirementTypesRouter = t.router({
  getRequirementTypes: t.procedure
    .input(
      type({
        'filter[name][contains]?': 'string',
        'sort[]?': "'created_at' | 'name' | 'updated_at'",
      }),
    )
    .output(type({ 'data?': DocReqsRequirementTypeListSchema, 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequirementTypesId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': DocReqsRequirementTypeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
