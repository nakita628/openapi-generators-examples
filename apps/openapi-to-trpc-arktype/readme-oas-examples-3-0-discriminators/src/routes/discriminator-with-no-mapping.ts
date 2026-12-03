import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

const t = initTRPC.create()

export const discriminatorWithNoMappingRouter = t.router({
  patchDiscriminatorWithNoMapping: t.procedure
    .input(
      type(type(OptionOneNoDiscSchema).and({ discrim: "'OptionOneNoDisc'" })).or(
        type(OptionTwoNoDiscSchema).and({ discrim: "'OptionTwoNoDisc'" }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
