import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const discoveryHandler = new Hono()
  .get(
    '/discovery/v2/attractions',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.String({ pattern: '^(name|relevance),(asc|desc)$', default: 'relevance,desc' }),
        ),
        classificationName: Type.Optional(Type.Array(Type.Any())),
        classificationId: Type.Optional(Type.Array(Type.Any())),
        keyword: Type.Optional(Type.String({ default: '' })),
        id: Type.Optional(Type.String({ default: '' })),
        source: Type.Optional(
          Type.Union([
            Type.Literal('ticketmaster'),
            Type.Literal(' universe'),
            Type.Literal(' frontgate'),
            Type.Literal(' tmr'),
          ]),
        ),
        includeTest: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
        ),
        page: Type.Optional(Type.String({ default: '0' })),
        size: Type.Optional(Type.String({ default: '20' })),
        locale: Type.Optional(Type.String({ default: 'en' })),
        includeLicensedContent: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
        ),
        includeSpellcheck: Type.Optional(Type.Union([Type.Literal('yes'), Type.Literal(' no')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/attractions/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        locale: Type.Optional(Type.String({ default: 'en' })),
        includeLicensedContent: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(Type.String({ pattern: '^name,asc|name,desc$', default: 'name,asc' })),
        keyword: Type.Optional(Type.String({ default: '' })),
        id: Type.Optional(Type.String({ default: '' })),
        source: Type.Optional(
          Type.Union([
            Type.Literal('ticketmaster'),
            Type.Literal(' universe'),
            Type.Literal(' frontgate'),
            Type.Literal(' tmr'),
          ]),
        ),
        includeTest: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
        ),
        page: Type.Optional(Type.String({ default: '0' })),
        size: Type.Optional(Type.String({ default: '20' })),
        locale: Type.Optional(Type.String({ default: 'en' })),
        includeLicensedContent: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
        ),
        includeSpellcheck: Type.Optional(Type.Union([Type.Literal('yes'), Type.Literal(' no')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications/genres/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        locale: Type.Optional(Type.String({ default: 'en' })),
        includeLicensedContent: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications/segments/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        locale: Type.Optional(Type.String({ default: 'en' })),
        includeLicensedContent: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications/subgenres/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        locale: Type.Optional(Type.String({ default: 'en' })),
        includeLicensedContent: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/classifications/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        locale: Type.Optional(Type.String({ default: 'en' })),
        includeLicensedContent: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/events',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.String({
            pattern:
              '^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$',
            default: 'relevance,desc',
          }),
        ),
        startDateTime: Type.Optional(Type.String({ default: '' })),
        endDateTime: Type.Optional(Type.String({ default: '' })),
        onsaleStartDateTime: Type.Optional(Type.String({ default: '' })),
        onsaleOnStartDate: Type.Optional(Type.String({ default: '' })),
        onsaleOnAfterStartDate: Type.Optional(Type.String({ default: '' })),
        onsaleEndDateTime: Type.Optional(Type.String({ default: '' })),
        city: Type.Optional(Type.String({ default: '' })),
        countryCode: Type.Optional(Type.String({ default: '' })),
        stateCode: Type.Optional(Type.String({ default: '' })),
        postalCode: Type.Optional(Type.String({ default: '' })),
        venueId: Type.Optional(Type.String({ default: '' })),
        attractionId: Type.Optional(Type.String({ default: '' })),
        segmentId: Type.Optional(Type.String({ default: '' })),
        segmentName: Type.Optional(Type.String({ default: '' })),
        classificationName: Type.Optional(Type.Array(Type.Any())),
        classificationId: Type.Optional(Type.Array(Type.Any())),
        marketId: Type.Optional(Type.String({ pattern: '^\\s*$|^(\\d+(,\\d+)*)?$', default: '' })),
        promoterId: Type.Optional(
          Type.String({ pattern: '^\\s*$|^(\\d+(,\\d+)*)?$', default: '' }),
        ),
        dmaId: Type.Optional(Type.String({ pattern: '^\\s*$|^(\\d+(,\\d+)*)?$', default: '' })),
        includeTBA: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
        ),
        includeTBD: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
        ),
        clientVisibility: Type.Optional(Type.String({ default: '' })),
        latlong: Type.Optional(
          Type.String({
            pattern:
              '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$',
            default: '',
          }),
        ),
        radius: Type.Optional(Type.String({ pattern: '^\\s*$|^0*1?\\d{1,4}$', default: '50' })),
        unit: Type.Optional(
          Type.Union([Type.Literal('miles'), Type.Literal('km')], { default: 'miles' }),
        ),
        geoPoint: Type.Optional(
          Type.String({
            pattern:
              '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$|^[a-zA-Z0-9]{1,9}$',
            default: '',
          }),
        ),
        keyword: Type.Optional(Type.String({ default: '' })),
        id: Type.Optional(Type.String({ default: '' })),
        source: Type.Optional(
          Type.Union([
            Type.Literal('ticketmaster'),
            Type.Literal(' universe'),
            Type.Literal(' frontgate'),
            Type.Literal(' tmr'),
          ]),
        ),
        includeTest: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
        ),
        page: Type.Optional(Type.String({ default: '0' })),
        size: Type.Optional(Type.String({ default: '20' })),
        locale: Type.Optional(Type.String({ default: 'en' })),
        includeLicensedContent: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
        ),
        includeSpellcheck: Type.Optional(Type.Union([Type.Literal('yes'), Type.Literal(' no')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/events/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        locale: Type.Optional(Type.String({ default: 'en' })),
        includeLicensedContent: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/events/:id/images',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        locale: Type.Optional(Type.String({ default: 'en' })),
        includeLicensedContent: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/suggest',
    tbValidator(
      'query',
      Type.Object({
        keyword: Type.Optional(Type.String({ default: '' })),
        source: Type.Optional(
          Type.Union([
            Type.Literal('ticketmaster'),
            Type.Literal(' universe'),
            Type.Literal(' frontgate'),
            Type.Literal(' tmr'),
          ]),
        ),
        latlong: Type.Optional(
          Type.String({
            pattern:
              '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$',
            default: '',
          }),
        ),
        radius: Type.Optional(Type.String({ pattern: '^\\s*$|^0*1?\\d{1,4}$', default: '100' })),
        unit: Type.Optional(
          Type.Union([Type.Literal('miles'), Type.Literal('km')], { default: 'miles' }),
        ),
        size: Type.Optional(Type.String({ default: '5' })),
        includeFuzzy: Type.Optional(Type.Union([Type.Literal('yes'), Type.Literal(' no')])),
        clientVisibility: Type.Optional(Type.String({ default: '' })),
        countryCode: Type.Optional(Type.String({ default: '' })),
        includeTBA: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
        ),
        includeTBD: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
        ),
        segmentId: Type.Optional(Type.String({ default: '' })),
        geoPoint: Type.Optional(
          Type.String({
            pattern:
              '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$|^[a-zA-Z0-9]{1,9}$',
            default: '',
          }),
        ),
        locale: Type.Optional(Type.String({ default: 'en' })),
        includeLicensedContent: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
        ),
        includeSpellcheck: Type.Optional(Type.Union([Type.Literal('yes'), Type.Literal(' no')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/venues',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.String({
            pattern: '^(name|relevance|distance),(asc|desc)$',
            default: 'relevance,desc',
          }),
        ),
        stateCode: Type.Optional(Type.String({ default: '' })),
        countryCode: Type.Optional(Type.String({ default: '' })),
        latlong: Type.Optional(
          Type.String({
            pattern:
              '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$',
            default: '',
          }),
        ),
        radius: Type.Optional(Type.String({ pattern: '^\\s*$|^0*1?\\d{1,4}$', default: '50' })),
        unit: Type.Optional(
          Type.Union([Type.Literal('miles'), Type.Literal('km')], { default: 'miles' }),
        ),
        geoPoint: Type.Optional(
          Type.String({
            pattern:
              '^\\s*$|^-?(90(\\.0+)?|[0-8]?[0-9](\\.\\d+)?),-?(180(\\.0+)?|(1[0-7][0-9]|\\d{1,2})(\\.\\d+)?)$|^[a-zA-Z0-9]{1,9}$',
            default: '',
          }),
        ),
        keyword: Type.Optional(Type.String({ default: '' })),
        id: Type.Optional(Type.String({ default: '' })),
        source: Type.Optional(
          Type.Union([
            Type.Literal('ticketmaster'),
            Type.Literal(' universe'),
            Type.Literal(' frontgate'),
            Type.Literal(' tmr'),
          ]),
        ),
        includeTest: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no'), Type.Literal(' only')]),
        ),
        page: Type.Optional(Type.String({ default: '0' })),
        size: Type.Optional(Type.String({ default: '20' })),
        locale: Type.Optional(Type.String({ default: 'en' })),
        includeLicensedContent: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
        ),
        includeSpellcheck: Type.Optional(Type.Union([Type.Literal('yes'), Type.Literal(' no')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/discovery/v2/venues/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        locale: Type.Optional(Type.String({ default: 'en' })),
        includeLicensedContent: Type.Optional(
          Type.Union([Type.Literal('yes'), Type.Literal(' no')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
