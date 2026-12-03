import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosGetExifRouter = t.router({
  getRestMethodFlickrPhotosGetExif: t.procedure
    .input(
      type({ api_key: 'string', photo_id: type('string').and(/^[0-9]+$/), 'secret?': 'string' }),
    )
    .output(
      type({
        'photo?': type({
          'camera?': 'string',
          'exif?': type(
            type({
              'label?': 'string',
              'raw?': type({ '_content?': 'string' }),
              'tag?': 'string',
              'tagspace?': 'string',
              'tagspaceid?': 'string',
            }),
          ).array(),
          'farm?': 'string',
          'id?': 'string',
          'secret?': 'string',
          'server?': 'string',
        }),
        'stat?': StatSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
