import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PlatformParentSingleSchema, PlatformSchema, PlatformSingleSchema } from '../components'

const t = initTRPC.create()

export const platformsRouter = t.router({
  getPlatforms: t.procedure
    .input(
      type({ 'ordering?': 'string', 'page?': 'number.integer', 'page_size?': 'number.integer' }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PlatformSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformsListsParents: t.procedure
    .input(
      type({ 'ordering?': 'string', 'page?': 'number.integer', 'page_size?': 'number.integer' }),
    )
    .output(
      type({
        count: 'number.integer',
        'next?': 'string.url | null',
        'previous?': 'string.url | null',
        results: type(PlatformParentSingleSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlatformsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(PlatformSingleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
