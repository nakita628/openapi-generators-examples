import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PinSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const pinsInfoRouter = t.router({
  postPinsInfo: t.procedure
    .input(
      type({
        documentId: type('string.uuid').describe('Identifier for the pinned document.'),
        'collectionId?': type('string.uuid | null').describe(
          'Identifier for the collection. Omit to retrieve the home screen pin.',
        ),
      }),
    )
    .output(type({ 'data?': PinSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
