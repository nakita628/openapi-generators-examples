import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosLicensesGetInfoRouter = t.router({
  getRestMethodFlickrPhotosLicensesGetInfo: t.procedure
    .input(type({ api_key: 'string' }))
    .output(
      type({
        'licenses?': type({
          'license?': type(
            type({ 'id?': 'number.integer', 'name?': 'string', 'url?': 'string' }),
          ).array(),
        }),
        'stat?': StatSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
