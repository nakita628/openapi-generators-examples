import { t, type UnwrapSchema } from 'elysia'

export const DiscoveryModel = {
  findQuery: t.Object({
    sort: t.Optional(
      t.String({ pattern: '^(name|relevance),(asc|desc)$', default: 'relevance,desc' }),
    ),
    classificationName: t.Optional(t.Array(t.Unknown(), { default: '' })),
    classificationId: t.Optional(t.Array(t.Unknown(), { default: '' })),
    keyword: t.Optional(t.String({ default: '' })),
    id: t.Optional(t.String({ default: '' })),
    source: t.Optional(
      t.UnionEnum(['ticketmaster', ' universe', ' frontgate', ' tmr'], { default: '' }),
    ),
    includeTest: t.Optional(t.UnionEnum(['yes', ' no', ' only'], { default: 'no' })),
    page: t.Optional(t.String({ default: '0' })),
    size: t.Optional(t.String({ default: '20' })),
    locale: t.Optional(t.String({ default: 'en' })),
    includeLicensedContent: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
    includeSpellcheck: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
  }),
  getParams: t.Object({ id: t.String() }),
  getQuery: t.Object({
    locale: t.Optional(t.String({ default: 'en' })),
    includeLicensedContent: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
  }),
  getDiscoveryV2ClassificationsQuery: t.Object({
    sort: t.Optional(t.String({ pattern: '^name,asc|name,desc$', default: 'name,asc' })),
    keyword: t.Optional(t.String({ default: '' })),
    id: t.Optional(t.String({ default: '' })),
    source: t.Optional(
      t.UnionEnum(['ticketmaster', ' universe', ' frontgate', ' tmr'], { default: '' }),
    ),
    includeTest: t.Optional(t.UnionEnum(['yes', ' no', ' only'], { default: 'no' })),
    page: t.Optional(t.String({ default: '0' })),
    size: t.Optional(t.String({ default: '20' })),
    locale: t.Optional(t.String({ default: 'en' })),
    includeLicensedContent: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
    includeSpellcheck: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
  }),
  getGenreParams: t.Object({ id: t.String() }),
  getGenreQuery: t.Object({
    locale: t.Optional(t.String({ default: 'en' })),
    includeLicensedContent: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
  }),
  getSegmentParams: t.Object({ id: t.String() }),
  getSegmentQuery: t.Object({
    locale: t.Optional(t.String({ default: 'en' })),
    includeLicensedContent: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
  }),
  getSubgenreParams: t.Object({ id: t.String() }),
  getSubgenreQuery: t.Object({
    locale: t.Optional(t.String({ default: 'en' })),
    includeLicensedContent: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
  }),
  getDiscoveryV2ClassificationsByIdParams: t.Object({ id: t.String() }),
  getDiscoveryV2ClassificationsByIdQuery: t.Object({
    locale: t.Optional(t.String({ default: 'en' })),
    includeLicensedContent: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
  }),
  getDiscoveryV2EventsQuery: t.Object({
    sort: t.Optional(
      t.String({
        pattern:
          '^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$',
        default: 'relevance,desc',
      }),
    ),
    startDateTime: t.Optional(t.String({ default: '' })),
    endDateTime: t.Optional(t.String({ default: '' })),
    onsaleStartDateTime: t.Optional(t.String({ default: '' })),
    onsaleOnStartDate: t.Optional(t.String({ default: '' })),
    onsaleOnAfterStartDate: t.Optional(t.String({ default: '' })),
    onsaleEndDateTime: t.Optional(t.String({ default: '' })),
    city: t.Optional(t.String({ default: '' })),
    countryCode: t.Optional(t.String({ default: '' })),
    stateCode: t.Optional(t.String({ default: '' })),
    postalCode: t.Optional(t.String({ default: '' })),
    venueId: t.Optional(t.String({ default: '' })),
    attractionId: t.Optional(t.String({ default: '' })),
    segmentId: t.Optional(t.String({ default: '' })),
    segmentName: t.Optional(t.String({ default: '' })),
    classificationName: t.Optional(t.Array(t.Unknown(), { default: '' })),
    classificationId: t.Optional(t.Array(t.Unknown(), { default: '' })),
    marketId: t.Optional(t.String({ pattern: '^\\s*$|^(\\d+(,\\d+)*)?$', default: '' })),
    promoterId: t.Optional(t.String({ pattern: '^\\s*$|^(\\d+(,\\d+)*)?$', default: '' })),
    dmaId: t.Optional(t.String({ pattern: '^\\s*$|^(\\d+(,\\d+)*)?$', default: '' })),
    includeTBA: t.Optional(
      t.UnionEnum(['yes', ' no', ' only'], { default: 'no if date parameter sent, yes otherwise' }),
    ),
    includeTBD: t.Optional(
      t.UnionEnum(['yes', ' no', ' only'], { default: 'no if date parameter sent, yes otherwise' }),
    ),
    clientVisibility: t.Optional(t.String({ default: '' })),
    latlong: t.Optional(
      t.String({
        pattern:
          '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$',
        default: '',
      }),
    ),
    radius: t.Optional(t.String({ pattern: '^\\s*$|^0*1?\\d{1,4}$', default: '50' })),
    unit: t.Optional(t.UnionEnum(['miles', 'km'], { default: 'miles' })),
    geoPoint: t.Optional(
      t.String({
        pattern:
          '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$|^[a-zA-Z0-9]{1,9}$',
        default: '',
      }),
    ),
    keyword: t.Optional(t.String({ default: '' })),
    id: t.Optional(t.String({ default: '' })),
    source: t.Optional(
      t.UnionEnum(['ticketmaster', ' universe', ' frontgate', ' tmr'], { default: '' }),
    ),
    includeTest: t.Optional(t.UnionEnum(['yes', ' no', ' only'], { default: 'no' })),
    page: t.Optional(t.String({ default: '0' })),
    size: t.Optional(t.String({ default: '20' })),
    locale: t.Optional(t.String({ default: 'en' })),
    includeLicensedContent: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
    includeSpellcheck: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
  }),
  getDiscoveryV2EventsByIdParams: t.Object({ id: t.String() }),
  getDiscoveryV2EventsByIdQuery: t.Object({
    locale: t.Optional(t.String({ default: 'en' })),
    includeLicensedContent: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
  }),
  getImagesParams: t.Object({ id: t.String() }),
  getImagesQuery: t.Object({
    locale: t.Optional(t.String({ default: 'en' })),
    includeLicensedContent: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
  }),
  getDiscoveryV2SuggestQuery: t.Object({
    keyword: t.Optional(t.String({ default: '' })),
    source: t.Optional(
      t.UnionEnum(['ticketmaster', ' universe', ' frontgate', ' tmr'], { default: '' }),
    ),
    latlong: t.Optional(
      t.String({
        pattern:
          '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$',
        default: '',
      }),
    ),
    radius: t.Optional(t.String({ pattern: '^\\s*$|^0*1?\\d{1,4}$', default: '100' })),
    unit: t.Optional(t.UnionEnum(['miles', 'km'], { default: 'miles' })),
    size: t.Optional(t.String({ default: '5' })),
    includeFuzzy: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
    clientVisibility: t.Optional(t.String({ default: '' })),
    countryCode: t.Optional(t.String({ default: '' })),
    includeTBA: t.Optional(
      t.UnionEnum(['yes', ' no', ' only'], { default: 'no if date parameter sent, yes otherwise' }),
    ),
    includeTBD: t.Optional(
      t.UnionEnum(['yes', ' no', ' only'], { default: 'no if date parameter sent, yes otherwise' }),
    ),
    segmentId: t.Optional(t.String({ default: '' })),
    geoPoint: t.Optional(
      t.String({
        pattern:
          '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$|^[a-zA-Z0-9]{1,9}$',
        default: '',
      }),
    ),
    locale: t.Optional(t.String({ default: 'en' })),
    includeLicensedContent: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
    includeSpellcheck: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
  }),
  getDiscoveryV2VenuesQuery: t.Object({
    sort: t.Optional(
      t.String({ pattern: '^(name|relevance|distance),(asc|desc)$', default: 'relevance,desc' }),
    ),
    stateCode: t.Optional(t.String({ default: '' })),
    countryCode: t.Optional(t.String({ default: '' })),
    latlong: t.Optional(
      t.String({
        pattern:
          '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$',
        default: '',
      }),
    ),
    radius: t.Optional(t.String({ pattern: '^\\s*$|^0*1?\\d{1,4}$', default: '50' })),
    unit: t.Optional(t.UnionEnum(['miles', 'km'], { default: 'miles' })),
    geoPoint: t.Optional(
      t.String({
        pattern:
          '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$|^[a-zA-Z0-9]{1,9}$',
        default: '',
      }),
    ),
    keyword: t.Optional(t.String({ default: '' })),
    id: t.Optional(t.String({ default: '' })),
    source: t.Optional(
      t.UnionEnum(['ticketmaster', ' universe', ' frontgate', ' tmr'], { default: '' }),
    ),
    includeTest: t.Optional(t.UnionEnum(['yes', ' no', ' only'], { default: 'no' })),
    page: t.Optional(t.String({ default: '0' })),
    size: t.Optional(t.String({ default: '20' })),
    locale: t.Optional(t.String({ default: 'en' })),
    includeLicensedContent: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
    includeSpellcheck: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
  }),
  getDiscoveryV2VenuesByIdParams: t.Object({ id: t.String() }),
  getDiscoveryV2VenuesByIdQuery: t.Object({
    locale: t.Optional(t.String({ default: 'en' })),
    includeLicensedContent: t.Optional(t.UnionEnum(['yes', ' no'], { default: 'no' })),
  }),
} as const

export type DiscoveryModel = {
  [k in keyof typeof DiscoveryModel]: UnwrapSchema<(typeof DiscoveryModel)[k]>
}
