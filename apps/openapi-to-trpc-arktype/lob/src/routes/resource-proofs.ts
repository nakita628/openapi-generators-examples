import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResPrfIdSchema, ResourceProofEditableSchema } from '../components'

const t = initTRPC.create()

export const resourceProofsRouter = t.router({
  getResourceProofsResPrfId: t.procedure.input(type({ res_prf_id: ResPrfIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchResourceProofsResPrfId: t.procedure
    .input(
      type({
        res_prf_id: ResPrfIdSchema,
        'template_id?': type('string | null').describe(
          'The template ID to associate with the resource proof.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourceProofs: t.procedure.input(ResourceProofEditableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
