import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CollectionSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const collectionsDuplicateRouter = t.router({
  postCollectionsDuplicate: t.procedure
    .input(
      type({
        id: type('string.uuid').describe('Unique identifier for the collection to duplicate.'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
          .describe(
            "An optional name for the new collection. If omitted, the original collection's name is reused.",
          ),
      }),
    )
    .output(type({ 'data?': CollectionSchema, 'policies?': type(PolicySchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
