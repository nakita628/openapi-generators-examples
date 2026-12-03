import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IndicesUpdateAliasesActionSchema,
  IndicesUpdateAliasesIndicesUpdateAliasesResponseBodySchema,
  TypesDurationSchema,
} from '../components'

const t = initTRPC.create()

export const aliasesRouter = t.router({
  postAliases: t.procedure
    .input(
      type({
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'actions?': type(IndicesUpdateAliasesActionSchema).array().describe('Actions to perform.'),
      }),
    )
    .output(IndicesUpdateAliasesIndicesUpdateAliasesResponseBodySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
