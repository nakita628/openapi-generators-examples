import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CollectionMetaLinkSchema,
  CollectionMetaSchema,
  DictionariesSchema,
  FlightOfferSchema,
  GetFlightOffersQuerySchema,
  IssueSchema,
} from '../components'

const t = initTRPC.create()

export const shoppingRouter = t.router({
  getShoppingFlightOffers: t.procedure
    .input(
      type({
        originLocationCode: type('string').and(/[A-Z]{3}/),
        destinationLocationCode: type('string').and(/[A-Z]{3}/),
        departureDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'returnDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        adults: 'number.integer >= 1 & number.integer <= 9',
        'children?': 'number.integer >= 0 & number.integer <= 9',
        'infants?': 'number.integer >= 0 & number.integer <= 9',
        'travelClass?': "'ECONOMY' | 'PREMIUM_ECONOMY' | 'BUSINESS' | 'FIRST'",
        'includedAirlineCodes?': type('string').and(/[0-9A-Z]{2}/),
        'excludedAirlineCodes?': type('string').and(/[0-9A-Z]{2}/),
        'nonStop?': 'boolean',
        'currencyCode?': type('string').and(/[A-Z]{3}/),
        'maxPrice?': 'number.integer >= 1',
        'max?': 'number.integer >= 1',
      }),
    )
    .output(
      type({
        data: type(FlightOfferSchema).array(),
        'dictionaries?': DictionariesSchema,
        'meta?': CollectionMetaLinkSchema,
        'warnings?': type(IssueSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShoppingFlightOffers: t.procedure
    .input(GetFlightOffersQuerySchema)
    .output(
      type({
        data: type(FlightOfferSchema).array(),
        'dictionaries?': DictionariesSchema,
        'meta?': CollectionMetaSchema,
        'warnings?': type(IssueSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
