import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const discoveryHandler = new Hono()
  .get(
    '/discovery/v2/attractions',
    sValidator(
      'query',
      type({
        'sort?': type('string').and(/^(name|relevance),(asc|desc)$/),
        'classificationName?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'classificationId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/attractions/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications',
    sValidator(
      'query',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications/genres/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications/segments/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications/subgenres/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/events',
    sValidator(
      'query',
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
        'classificationName?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
        'classificationId?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('unknown[]'),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/events/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/events/:id/images',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/suggest',
    sValidator(
      'query',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/venues',
    sValidator(
      'query',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/venues/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'locale?': 'string', 'includeLicensedContent?': "'yes' | ' no'" })),
    (c) => { throw new Error('Not implemented') },
  )
