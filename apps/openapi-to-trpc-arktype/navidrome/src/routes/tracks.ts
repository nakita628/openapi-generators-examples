import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TrackListSchema, TrackResponseSchema } from '../components'

const t = initTRPC.create()

export const tracksRouter = t.router({
  getTracks: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 2000',
        'sort?': type('string').narrow(
          (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
        ),
        'seed?': type('string').and(/^[A-Za-z0-9_-]{1,64}$/),
        'ids?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
            ),
          ).array(),
        ).and(type('unknown[] <= 200')),
        'include?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
            ),
          ).array(),
        ).and(type('unknown[] <= 32')),
      }),
    )
    .output(TrackListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTracksId: t.procedure
    .input(
      type({
        id: type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'include?': type(
          type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
            ),
          ).array(),
        ).and(type('unknown[] <= 32')),
      }),
    )
    .output(TrackResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
