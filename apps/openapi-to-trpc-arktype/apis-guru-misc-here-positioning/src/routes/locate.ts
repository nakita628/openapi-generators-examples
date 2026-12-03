import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CdmaSchema,
  ClientInfoSchema,
  GsmSchema,
  LteSchema,
  PositionLocateSchema,
  TdscdmaSchema,
  WcdmaSchema,
  WlanLocateSchema,
} from '../components'

const t = initTRPC.create()

export const locateRouter = t.router({
  postLocate: t.procedure
    .input(
      type({
        'confidence?': 'number.integer >= 50 & number.integer <= 99',
        'fallback?': type("'any' | 'area' | 'singleWifi'").array(),
        'desired?': "'altitude'[]",
        'required?': "'altitude'[]",
        'cdma?': type(type(CdmaSchema).array())
          .and(type('1 <= unknown[] <= 16'))
          .describe('CDMA cells (CDMA2000)'),
        'client?': ClientInfoSchema,
        'gsm?': type(type(GsmSchema).array())
          .and(type('1 <= unknown[] <= 16'))
          .describe('GSM cells (GERAN)'),
        'lte?': type(type(LteSchema).array())
          .and(type('1 <= unknown[] <= 16'))
          .describe('LTE cells (E-UTRA, 4G)'),
        'tdscdma?': type(type(TdscdmaSchema).array())
          .and(type('1 <= unknown[] <= 16'))
          .describe('TD-SCDMA cells (UTRA-TDD, 3G UMTS TDD)'),
        'wcdma?': type(type(WcdmaSchema).array())
          .and(type('1 <= unknown[] <= 16'))
          .describe('WCDMA cells (UTRA-FDD, 3G UMTS)'),
        'wlan?': type(type(WlanLocateSchema).array())
          .and(type('1 <= unknown[] <= 256'))
          .describe(
            'WLAN access positions. For privacy reasons positioning based on a single WLAN AP is not possible; there has to be at least one other matching wlan or cell. Alternatively, you can allow fallbacks to less accurate single WLAN AP location estimates by using the setting `fallback=singleWifi`.\n',
          ),
      }),
    )
    .output(
      type({ location: PositionLocateSchema }).describe(
        'Object wrapper for the response to a location request.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
