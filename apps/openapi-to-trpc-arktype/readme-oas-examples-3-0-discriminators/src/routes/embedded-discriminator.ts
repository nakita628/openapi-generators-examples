import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CatSchema, DogSchema } from '../components'

const t = initTRPC.create()

export const embeddedDiscriminatorRouter = t.router({
  patchEmbeddedDiscriminator: t.procedure.input(type(CatSchema).or(DogSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
