import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PinSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const pinsUpdateRouter = t.router({
  postPinsUpdate: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Unique identifier for the pin.'),
        index: type('string').describe('The fractional index to move the pin to.'),
      }),
    )
    .output(type({ 'data?': PinSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
