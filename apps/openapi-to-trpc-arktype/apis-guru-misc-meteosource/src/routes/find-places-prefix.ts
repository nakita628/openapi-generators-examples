import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FindPlacesModelSchema, LanguageSchema } from '../components'

const t = initTRPC.create()

export const findPlacesPrefixRouter = t.router({
  getFindPlacesPrefix: t.procedure
    .input(
      type({
        text: type('string').describe('Place name or ZIP code'),
        'language?': LanguageSchema.describe(
          'The language of text summaries and place names (variable names are never translated). Available languages are:\n\n   * ``en``: English\n   * ``es``: Spanish\n   * ``fr``: French\n   * ``de``: German\n   * ``pl``: Polish\n   * ``pt``: Portuguese\n   * ``cs``: Czech\n',
        ),
        'key?': type('string').describe(
          'Your unique API key. You can either specify it in this parameter, or set it in `X-API-Key` header.',
        ),
      }),
    )
    .output(type(FindPlacesModelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
