import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PublisherSchema, PublisherSingleSchema } from '../components'

const t = initTRPC.create()

export const publishersRouter = t.router({
  getPublishers: t.procedure
    .input(type({ 'page?': 'number.integer', 'page_size?': 'number.integer' }))
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PublisherSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublishersId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PublisherSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
