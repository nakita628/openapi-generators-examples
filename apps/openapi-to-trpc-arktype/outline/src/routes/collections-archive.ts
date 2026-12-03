import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const collectionsArchiveRouter = t.router({
  postCollectionsArchive: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Unique identifier for the collection.'),
        'reason?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
          ),
        )
          .or('null')
          .describe(
            'An optional reason for archiving the collection. This is stored and returned as `deprecatedReason`.',
          ),
      }),
    )
    .output(type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
