import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CatSchema, DogSchema } from '../components'

const t = initTRPC.create()

export const petsRouter = t.router({
  patchPets: t.procedure
    .input(
      type(type(CatSchema).and({ pet_type: "'Cat'" })).or(
        type(DogSchema).and({ pet_type: "'Dog'" }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
