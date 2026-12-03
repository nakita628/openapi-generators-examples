import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PolicySchema, StarSchema } from '../components'

const t = initTRPC.create()

export const starsCreateRouter = t.router({
  postStarsCreate: t.procedure
    .input(
      type({
        'documentId?': type('string').describe(
          'Identifier for the document to star. Either the UUID or the urlId is acceptable.',
        ),
        'collectionId?': 'string.uuid',
        'index?': 'string',
      }),
    )
    .output(type({ 'data?': StarSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
