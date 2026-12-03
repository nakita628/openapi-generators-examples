import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const discoveryRouter = t.router({
  getDiscoveryV2Attractions: t.procedure
    .input(
      type({
        'sort?': type('string').and(/^(name|relevance),(asc|desc)$/),
        'classificationName?': 'unknown[]',
        'classificationId?': 'unknown[]',
        'keyword?': 'string',
        'id?': 'string',
        'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
        'includeTest?': "'yes' | ' no' | ' only'",
        'page?': 'string',
        'size?': 'string',
        'locale?': 'string',
        'includeLicensedContent?': "'yes' | ' no'",
        'includeSpellcheck?': "'yes' | ' no'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2AttractionsId: t.procedure
    .input(type({ id: 'string', 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Classifications: t.procedure
    .input(
      type({
        'sort?': type('string').and(/^name,asc|name,desc$/),
        'keyword?': 'string',
        'id?': 'string',
        'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
        'includeTest?': "'yes' | ' no' | ' only'",
        'page?': 'string',
        'size?': 'string',
        'locale?': 'string',
        'includeLicensedContent?': "'yes' | ' no'",
        'includeSpellcheck?': "'yes' | ' no'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsGenresId: t.procedure
    .input(type({ id: 'string', 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsSegmentsId: t.procedure
    .input(type({ id: 'string', 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsSubgenresId: t.procedure
    .input(type({ id: 'string', 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsId: t.procedure
    .input(type({ id: 'string', 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Events: t.procedure
    .input(
      type({
        'sort?': type('string').and(
          /^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$/,
        ),
        'startDateTime?': 'string',
        'endDateTime?': 'string',
        'onsaleStartDateTime?': 'string',
        'onsaleOnStartDate?': 'string',
        'onsaleOnAfterStartDate?': 'string',
        'onsaleEndDateTime?': 'string',
        'city?': 'string',
        'countryCode?': 'string',
        'stateCode?': 'string',
        'postalCode?': 'string',
        'venueId?': 'string',
        'attractionId?': 'string',
        'segmentId?': 'string',
        'segmentName?': 'string',
        'classificationName?': 'unknown[]',
        'classificationId?': 'unknown[]',
        'marketId?': type('string').and(/^\s*$|^(\d+(,\d+)*)?$/),
        'promoterId?': type('string').and(/^\s*$|^(\d+(,\d+)*)?$/),
        'dmaId?': type('string').and(/^\s*$|^(\d+(,\d+)*)?$/),
        'includeTBA?': "'yes' | ' no' | ' only'",
        'includeTBD?': "'yes' | ' no' | ' only'",
        'clientVisibility?': 'string',
        'latlong?': type('string').and(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
        ),
        'radius?': type('string').and(/^\s*$|^0*1?\d{1,4}$/),
        'unit?': "'miles' | 'km'",
        'geoPoint?': type('string').and(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
        ),
        'keyword?': 'string',
        'id?': 'string',
        'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
        'includeTest?': "'yes' | ' no' | ' only'",
        'page?': 'string',
        'size?': 'string',
        'locale?': 'string',
        'includeLicensedContent?': "'yes' | ' no'",
        'includeSpellcheck?': "'yes' | ' no'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2EventsId: t.procedure
    .input(type({ id: 'string', 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2EventsIdImages: t.procedure
    .input(type({ id: 'string', 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Suggest: t.procedure
    .input(
      type({
        'keyword?': 'string',
        'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
        'latlong?': type('string').and(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
        ),
        'radius?': type('string').and(/^\s*$|^0*1?\d{1,4}$/),
        'unit?': "'miles' | 'km'",
        'size?': 'string',
        'includeFuzzy?': "'yes' | ' no'",
        'clientVisibility?': 'string',
        'countryCode?': 'string',
        'includeTBA?': "'yes' | ' no' | ' only'",
        'includeTBD?': "'yes' | ' no' | ' only'",
        'segmentId?': 'string',
        'geoPoint?': type('string').and(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
        ),
        'locale?': 'string',
        'includeLicensedContent?': "'yes' | ' no'",
        'includeSpellcheck?': "'yes' | ' no'",
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Venues: t.procedure
    .input(
      type({
        'sort?': type('string').and(/^(name|relevance|distance),(asc|desc)$/),
        'stateCode?': 'string',
        'countryCode?': 'string',
        'latlong?': type('string').and(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
        ),
        'radius?': type('string').and(/^\s*$|^0*1?\d{1,4}$/),
        'unit?': "'miles' | 'km'",
        'geoPoint?': type('string').and(
          /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
        ),
        'keyword?': 'string',
        'id?': 'string',
        'source?': "'ticketmaster' | ' universe' | ' frontgate' | ' tmr'",
        'includeTest?': "'yes' | ' no' | ' only'",
        'page?': 'string',
        'size?': 'string',
        'locale?': 'string',
        'includeLicensedContent?': "'yes' | ' no'",
        'includeSpellcheck?': "'yes' | ' no'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2VenuesId: t.procedure
    .input(type({ id: 'string', 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
