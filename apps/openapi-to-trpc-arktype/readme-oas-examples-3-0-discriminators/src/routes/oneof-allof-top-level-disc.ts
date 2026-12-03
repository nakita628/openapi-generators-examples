import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CatNoDiscSchema, DogNoDiscSchema } from '../components'

const t = initTRPC.create()

export const oneofAllofTopLevelDiscRouter = t.router({
  patchOneofAllofTopLevelDisc: t.procedure
    .input(
      type(type(CatNoDiscSchema).and({ pet_type: "'CatNoDisc'" })).or(
        type(DogNoDiscSchema).and({ pet_type: "'DogNoDisc'" }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
