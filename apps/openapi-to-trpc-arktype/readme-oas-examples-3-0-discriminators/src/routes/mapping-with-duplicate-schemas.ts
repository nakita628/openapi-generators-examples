import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  OptionOneNoDiscSchema,
  OptionThreeNoDiscSchema,
  OptionTwoNoDiscSchema,
} from '../components'

const t = initTRPC.create()

export const mappingWithDuplicateSchemasRouter = t.router({
  patchMappingWithDuplicateSchemas: t.procedure
    .input(
      type(
        type(type(OptionOneNoDiscSchema).and({ discrimValue: "'oneA' | 'oneB' | 'oneC'" })).or(
          type(OptionTwoNoDiscSchema).and({ discrimValue: "'twoA' | 'twoB'" }),
        ),
      ).or(type(OptionThreeNoDiscSchema).and({ discrimValue: "'three'" })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
