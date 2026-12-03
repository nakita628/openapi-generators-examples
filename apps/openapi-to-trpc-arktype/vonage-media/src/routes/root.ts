import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MediaSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .input(
      type({
        'order?': "'ascending' | 'descending'",
        'page_index?': 'number.integer',
        'page_size?': 'number.integer',
        'start_time?': 'string',
        'end_time?': 'string',
      }),
    )
    .output(
      type({
        '_embedded?': type({ 'media?': type(MediaSchema).array() }).describe(
          'A collection of media items. See [retrieve a media item](#retrieve-a-media-item) for a description of the returned fields',
        ),
        '_links?': type({
          'first?': type({ 'href?': 'string' }),
          'last?': type({ 'href?': 'string' }),
          'self?': type({ 'href?': 'string' }),
        }),
        'count?': type('number.integer').describe(
          'The total number of records returned by your request.',
        ),
        'page_index?': type('number.integer').describe('The `page_index` used in your request.'),
        'page_size?': type('number.integer').describe(
          'The amount of records returned in this response.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
