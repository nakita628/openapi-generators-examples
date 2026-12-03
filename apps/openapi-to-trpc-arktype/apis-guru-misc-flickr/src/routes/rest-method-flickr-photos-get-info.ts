import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PhotoSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosGetInfoRouter = t.router({
  getRestMethodFlickrPhotosGetInfo: t.procedure
    .input(type({ api_key: 'string', photo_id: type('string').and(/^[0-9]+$/) }))
    .output(type({ 'photo?': PhotoSchema, 'stat?': StatSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
