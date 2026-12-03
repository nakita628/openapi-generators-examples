import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CatSchema, DogSchema, Object1Schema, Object2Schema } from '../components'

const t = initTRPC.create()

export const nestedOneOfObjectWithNestedOneOfRouter = t.router({
  patchNestedOneOfObjectWithNestedOneOf: t.procedure
    .input(
      type({
        'config?': type(type(Object1Schema).or(Object2Schema)).or(type(CatSchema).or(DogSchema)),
        '+': 'reject',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
