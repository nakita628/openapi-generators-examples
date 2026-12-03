import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetBuiltinIntentResponseSchema,
  GetBuiltinIntentsResponseSchema,
  GetBuiltinSlotTypesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const builtinsRouter = t.router({
  getBuiltinsIntentsSignature: t.procedure
    .input(type({ signature: 'string' }))
    .output(GetBuiltinIntentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuiltinsIntents: t.procedure
    .input(
      type({
        'locale?':
          "'de-DE' | 'en-AU' | 'en-GB' | 'en-IN' | 'en-US' | 'es-419' | 'es-ES' | 'es-US' | 'fr-FR' | 'fr-CA' | 'it-IT' | 'ja-JP' | 'ko-KR'",
        'signatureContains?': 'string',
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
      }),
    )
    .output(GetBuiltinIntentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuiltinsSlottypes: t.procedure
    .input(
      type({
        'locale?':
          "'de-DE' | 'en-AU' | 'en-GB' | 'en-IN' | 'en-US' | 'es-419' | 'es-ES' | 'es-US' | 'fr-FR' | 'fr-CA' | 'it-IT' | 'ja-JP' | 'ko-KR'",
        'signatureContains?': 'string',
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
      }),
    )
    .output(GetBuiltinSlotTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
