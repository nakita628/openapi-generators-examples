import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ColorsSchema } from '../components'

const t = initTRPC.create()

export const colorsRouter = t.router({
  getColors: t.procedure
    .input(
      type({
        'alt?': "'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
      }),
    )
    .output(ColorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
