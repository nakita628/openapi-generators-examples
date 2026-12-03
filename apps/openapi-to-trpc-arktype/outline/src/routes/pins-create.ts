import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PinSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const pinsCreateRouter = t.router({
  postPinsCreate: t.procedure
    .input(
      type({
        documentId: type('string').describe(
          'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
        ),
        'collectionId?': type('string.uuid | null').describe(
          'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
        ),
        'index?': type('string').describe(
          'An optional fractional index to control the position of the pin.',
        ),
      }),
    )
    .output(type({ 'data?': PinSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
