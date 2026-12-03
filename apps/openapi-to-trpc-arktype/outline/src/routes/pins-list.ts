import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationSchema, PinSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const pinsListRouter = t.router({
  postPinsList: t.procedure
    .input(
      type(PaginationSchema).and(
        type({
          'collectionId?': type('string.uuid | null').describe(
            'The collection to list pins for. Omit to list home screen pins.',
          ),
        }),
      ),
    )
    .output(
      type({
        'data?': type(PinSchema).array(),
        'pagination?': PaginationSchema,
        'policies?': type(PolicySchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
