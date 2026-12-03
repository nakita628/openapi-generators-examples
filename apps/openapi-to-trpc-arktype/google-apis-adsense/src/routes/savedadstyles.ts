import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SavedAdStyleSchema, SavedAdStylesSchema } from '../components'

const t = initTRPC.create()

export const savedadstylesRouter = t.router({
  getSavedadstyles: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        'maxResults?': 'number.integer >= 0 & number.integer <= 10000',
        'pageToken?': 'string',
      }),
    )
    .output(SavedAdStylesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSavedadstylesSavedAdStyleId: t.procedure
    .input(
      type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'userIp?': 'string',
        savedAdStyleId: 'string',
      }),
    )
    .output(SavedAdStyleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
