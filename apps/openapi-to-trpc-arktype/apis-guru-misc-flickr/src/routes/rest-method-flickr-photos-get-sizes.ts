import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SizeSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosGetSizesRouter = t.router({
  getRestMethodFlickrPhotosGetSizes: t.procedure
    .input(type({ api_key: 'string', photo_id: type('string').and(/^[0-9]+$/) }))
    .output(
      type({
        'sizes?': type({
          'canblog?': 'number',
          'candownload?': 'number',
          'canprint?': 'number',
          'sizes?': type(SizeSchema).array(),
        }),
        'stat?': StatSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
