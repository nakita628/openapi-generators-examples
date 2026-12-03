import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

const t = initTRPC.create()

export const discriminatorWithMappingRouter = t.router({
  patchDiscriminatorWithMapping: t.procedure
    .input(
      type(type(OptionOneNoDiscSchema).and({ discrim: "'Option One'" })).or(
        type(OptionTwoNoDiscSchema).and({ discrim: "'Option Two'" }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
