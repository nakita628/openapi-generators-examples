import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PetsSchema } from '../components'

const t = initTRPC.create()

export const petsRouter = t.router({
  getPets: t.procedure
    .input(type({ 'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647' }))
    .output(PetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPets: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPetsPetId: t.procedure
    .input(type({ petId: 'string' }))
    .output(PetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
